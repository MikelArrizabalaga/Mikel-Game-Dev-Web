(() => {
  // The public ID of the verified Formspree form.
  const contactFormId = 'mnpdyerw';

  function showStatus(container, state) {
    for (const message of container.querySelectorAll('.contact-status [data-state]')) {
      message.hidden = message.dataset.state !== state;
    }
  }

  const direct = document.querySelector('.contact-direct');
  if (direct) {
    const address = direct.querySelector('.contact-address');
    const copy = direct.querySelector('[data-copy-email]');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        showStatus(direct, 'copied');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        showStatus(direct, 'manual');
      }
    });
  }

  if (!/^[a-z0-9]+$/i.test(contactFormId)) return;
  const disclosure = document.querySelector('[data-contact-provider]');
  if (disclosure) disclosure.hidden = false;

  const form = document.querySelector('.contact-form');
  if (!form) return;
  const send = form.querySelector('[type="submit"]');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  const emailLink = direct.querySelector('a[href^="mailto:"]');
  form.elements.namedItem('subject').value = new URLSearchParams(emailLink.href.split('?')[1]).get('subject');
  form.action = 'https://formspree.io/f/' + contactFormId;
  emailLink.classList.replace('button-primary', 'button-outline');
  form.hidden = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    message.value = message.value.trim();
    if (!form.reportValidity()) return;

    send.disabled = email.readOnly = message.readOnly = true;
    showStatus(form, 'sending');
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: form.method,
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: request.signal,
      });
      if (!response.ok) {
        showStatus(form, 'error');
        return;
      }
      form.reset();
      showStatus(form, 'sent');
    } catch {
      showStatus(form, 'error');
    } finally {
      clearTimeout(timeout);
      send.disabled = email.readOnly = message.readOnly = false;
    }
  });
})();
