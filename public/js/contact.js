const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const pageLoadTime = Date.now();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const honeypotValue = document.getElementById('website').value;
  const timeElapsed = Date.now() - pageLoadTime;

  // If the honeypotValue is filled OR submitted in under 3000ms (3 seconds)
  if (honeypotValue !== '' || timeElapsed < 3000) {
    // 1. Copy/paste the same code you use to show your success message
    // 2. Reset the form (e.g., form.reset() or e.target.reset())
    // 3. Return early so fetch() never runs
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
