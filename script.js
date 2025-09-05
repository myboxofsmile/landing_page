document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  fetch(form.action, { method: 'POST', body: data })
    .then(() => {
      alert('Thank you! Your message has been sent.');
      form.reset();
    })
    .catch(() => alert('There was an error. Please try again later.'));
});
