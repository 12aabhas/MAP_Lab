document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msgEl = document.getElementById('contactMsg');
  if (name && email.includes('@')) {
    msgEl.textContent = 'Thanks, ' + name + '! We will reply to ' + email;
    msgEl.style.color = 'green';
  } else {
    msgEl.textContent = 'Please enter a valid name and email.';
    msgEl.style.color = 'red';
  }
});

