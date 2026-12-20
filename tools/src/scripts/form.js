// Contact forms use Web3Forms; careers applications use Formspree.
const aliases = {
  'Website development': 'Business website', 'Software development': 'Management system',
  'Mobile app development': 'Mobile app', 'UI/UX design': 'UI/UX design',
};
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function initForm(form) {
  const status = form.querySelector('.status');
  const copy = form.querySelector('.copy');
  const submit = form.querySelector('[type=submit]');
  const phone = form.querySelector('[data-phone]');
  const el = (name) => form.elements.namedItem(name);
  const data = () => Object.fromEntries(new FormData(form));

  const syncPhone = () => { if (phone) phone.hidden = data().contactMethod === 'Email'; };
  form.addEventListener('change', syncPhone);
  syncPhone();

  // Links such as contact.html?type=Business%20website preselect the project type
  const type = el('projectType');
  const wanted = new URLSearchParams(location.search).get('type');
  if (type && wanted) {
    const want = aliases[wanted] || wanted;
    const option = [...type.options].find((o) => o.value === want || o.textContent === want);
    if (option) type.value = option.value;
  }

  const validate = (v) => {
    const errors = {};
    [...form.elements].forEach((f) => {
      if (!f.name || f.type === 'hidden' || f.closest('[hidden]')) return;
      const val = (f.value || '').trim();
      if (f.required && !val) errors[f.name] = f.tagName === 'SELECT' ? 'Choose an option.' : 'This field is required.';
      else if (f.type === 'email' && val && !emailRe.test(val)) errors[f.name] = 'Enter a valid email address.';
      else if (f.minLength > 0 && val && val.length < f.minLength) errors[f.name] = 'Add a little more detail.';
    });
    if (phone && !phone.hidden && !(v.phone || '').trim()) errors.phone = 'Add a number so we can reach you.';
    return errors;
  };

  const showErrors = (errors) => {
    form.querySelectorAll('.err').forEach((n) => n.remove());
    form.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
    Object.entries(errors).forEach(([name, message], i) => {
      const input = el(name);
      input.setAttribute('aria-invalid', 'true');
      const note = document.createElement('span');
      note.className = 'err'; note.textContent = message;
      input.closest('.field').append(note);
      if (i === 0) input.focus();
    });
  };

  const unsent = (message) => { status.textContent = message; if (copy) copy.hidden = false; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errors = validate(data());
    showErrors(errors);
    if (copy) copy.hidden = true;
    if (Object.keys(errors).length) { status.textContent = 'Check the highlighted fields, then send again.'; return; }
    if (location.protocol === 'file:') return unsent('This is a local preview, so nothing was sent. Sending works once the site is online.');
    submit.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
      const body = await res.json().catch(() => ({}));
      const web3forms = Boolean(el('access_key'));
      if (res.ok && (!web3forms || body.success === true)) { form.reset(); syncPhone(); status.textContent = 'Sent. Thank you, we will reply soon.'; }
      else {
        unsent(`Not sent. ${body.errors?.[0]?.message || body.message || 'The form service is unavailable.'} You can email ${form.dataset.email || 'us'} instead.`);
      }
    } catch {
      unsent('Not sent because the connection failed. Try again, or email us instead.');
    } finally { submit.disabled = false; }
  });

  copy?.addEventListener('click', async () => {
    const v = data();
    const text = `Project enquiry for Nublix Tech\nName: ${v.name}\nEmail: ${v.email}\nProject type: ${v.projectType}\nBudget: ${v.budget}\nPreferred contact: ${v.contactMethod}${v.phone ? `\nPhone: ${v.phone}` : ''}\n\n${v.message}`;
    try { await navigator.clipboard.writeText(text); status.textContent = 'Copied. Paste it into an email or WhatsApp message to us.'; }
    catch { status.textContent = 'Copying is blocked in this browser. Select your description and copy it manually.'; }
  });
}

export function initForms() { document.querySelectorAll('form.enquiry').forEach(initForm); }
