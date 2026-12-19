// One animated line drawing per service. Motion is defined in styles/visuals.css.
const wrap = (id, body) => `<svg class="viz viz-${id}" viewBox="0 0 400 300" aria-hidden="true" focusable="false">${body}</svg>`;
const rect = (x, y, w, h, c = '', r = 6, style = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"${style ? ` style="${style}"` : ''}/>`;
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

export const visuals = {
  web: wrap('web', rect(40, 40, 320, 220, 'ln', 10) + '<path class="ln" d="M40 74H360"/>' +
    seq(3, (i) => `<circle class="dim" cx="${58 + i * 14}" cy="57" r="4"/>`) +
    rect(60, 94, 170, 22, 'solid b1') + rect(60, 126, 120, 8, 'dim b2') + rect(60, 150, 76, 22, 'blue b3', 11) +
    rect(250, 94, 90, 78, 'violet b4') + seq(3, (i) => rect(60 + i * 96, 192, 88, 50, 'ln b5', 6, `--i:${i}`))),
  design: wrap('design', seq(7, (i) => `<path class="faint" d="M${50 + i * 50} 30V270"/>`) +
    rect(100, 70, 200, 150, 'ln frame') +
    [[100, 70], [300, 70], [100, 220], [300, 220]].map(([x, y]) => rect(x - 5, y - 5, 10, 10, 'solid handle', 1)).join('') +
    rect(122, 94, 96, 14, 'solid') + rect(122, 120, 156, 7, 'dim') + rect(122, 136, 128, 7, 'dim') + rect(122, 170, 80, 26, 'blue', 13) +
    '<path class="pointer" d="M0 0l0 26 7-7 6 13 6-3-6-12h10z"/>'),
  software: wrap('software', '<path class="ln flow" d="M130 80H200V150H270M130 220H200V150"/>' +
    [[50, 55], [50, 195], [270, 125]].map(([x, y], i) => rect(x, y, 80, 50, 'ln node', 8, `--i:${i}`) + rect(x + 14, y + 16, 40, 6, 'solid') + rect(x + 14, y + 29, 26, 5, 'dim')).join('') +
    '<g class="db"><ellipse class="ln" cx="200" cy="132" rx="24" ry="8"/><path class="ln fillbg" d="M176 132v36c0 11 48 11 48 0v-36"/><ellipse class="ln" cx="200" cy="132" rx="24" ry="8"/></g>'),
  ai: wrap('ai', (() => {
    const cols = [[80, [90, 150, 210]], [200, [60, 120, 180, 240]], [320, [110, 190]]];
    let lines = '', dots = '';
    cols.forEach(([x, ys], c) => ys.forEach((y, i) => {
      const next = cols[c + 1];
      if (next) next[1].forEach((y2, j) => { lines += `<path class="synapse" style="--i:${(i + j + c) % 6}" d="M${x} ${y}L${next[0]} ${y2}"/>`; });
      dots += `<circle class="neuron" style="--i:${c * 2 + i}" cx="${x}" cy="${y}" r="9"/>`;
    }));
    return lines + dots;
  })()),
  mobile: wrap('mobile', rect(140, 24, 120, 252, 'ln', 20) + rect(178, 34, 44, 8, 'dim', 4) +
    seq(9, (i) => rect(156 + (i % 3) * 32, 66 + Math.floor(i / 3) * 34, 24, 24, i === 4 ? 'blue app' : 'dim app', 6, `--i:${i}`)) +
    rect(156, 182, 88, 40, 'violet', 8) + rect(178, 258, 44, 4, 'solid', 2) +
    '<circle class="ln ripple" cx="200" cy="112" r="20"/>'),
  brand: wrap('brand', '<g class="orbit"><circle class="ln dash" cx="200" cy="140" r="100"/></g>' +
    '<path class="mark" d="M160 180V100L240 180V100"/>' +
    ['#2F6BFF', '#8B6CFF', '#F2F3F7', '#23252E'].map((c, i) => `<circle class="swatch" style="--i:${i};fill:${c}" cx="${155 + i * 30}" cy="268" r="11"/>`).join('')),
};
