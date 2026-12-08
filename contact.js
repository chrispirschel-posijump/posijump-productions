// Contact form: submits to Netlify Forms in the background and shows an inline confirmation.
const form = document.getElementById('contact-form');

if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const sent = document.getElementById('contact-sent');
  const buttonLabel = button.innerHTML;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';
    delete status.dataset.state;

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);

      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    } catch {
      status.dataset.state = 'error';
      status.innerHTML = 'Your message didn\'t send. Try again, or email <a href="mailto:chris@posijump.com">chris@posijump.com</a>.';
      button.disabled = false;
      button.innerHTML = buttonLabel;
    }
  });
}
