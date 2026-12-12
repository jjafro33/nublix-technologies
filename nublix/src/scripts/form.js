import { validate } from '../shared/validate.js';

export function initForm() {
  const form = document.querySelector('.enquiry');
  const status = form.querySelector('.status');
  const copy = form.querySelector('.copy');
  const submit = form.querySelector('[type=submit]');
  const phone = form.querySelector('[data-phone]');
  const el = (name) => form.elements.namedItem(name);
  const data = () => Object.fromEntries(new FormData(form));

  const syncPhone = () => { phone.hidden = data().contactMethod === 'Email'; };
  form.addEventListener('change', syncPhone);

  // Service, package and quotation links preselect the project type
  const aliases = { 'Website development': 'Business website', 'Software development': 'Management system', 'Mobile app development': 'Mobile app' };
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-type]');
    if (link) el('projectType').value = aliases[link.dataset.type] || link.dataset.type;
  });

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

  const unsent = (message) => { status.textContent = message; copy.hidden = false; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const values = data();
    const errors = validate(values);
    showErrors(errors);
    copy.hidden = true;
    if (Object.keys(errors).length) { status.textContent = 'Check the highlighted fields, then send again.'; return; }
    if (location.protocol === 'file:') return unsent('This is a local preview, so nothing was sent. Sending works once the site is deployed with email set up.');

    submit.disabled = true;
    status.textContent = 'Sending your enquiry…';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values), signal: AbortSignal.timeout(15000) });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) { form.reset(); syncPhone(); status.textContent = 'Enquiry sent. We will reply using your preferred contact method.'; }
      else unsent(`Your enquiry was not sent. ${body.error || 'The form service is unavailable.'} You can copy it and message us on Instagram or LinkedIn.`);
    } catch {
      unsent('Your enquiry was not sent because the connection failed. Try again, or copy it and message us on Instagram or LinkedIn.');
    } finally { submit.disabled = false; }
  });

  copy.addEventListener('click', async () => {
    const v = data();
    const text = `Project enquiry for Nublix Tech\nName: ${v.name}\nEmail: ${v.email}\nProject type: ${v.projectType}\nBudget: ${v.budget}\nPreferred contact: ${v.contactMethod}${v.phone ? `\nPhone: ${v.phone}` : ''}\n\n${v.description}`;
    try { await navigator.clipboard.writeText(text); status.textContent = 'Copied. Paste it into a message to us on Instagram or LinkedIn.'; }
    catch { status.textContent = 'Copying is blocked in this browser. Select your description above and copy it manually.'; }
  });
}
