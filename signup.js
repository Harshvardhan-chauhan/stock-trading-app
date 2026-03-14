const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  let users = JSON.parse(localStorage.getItem('users')) || [];

  if(users.find(u => u.email === email)) {
    alert('Email already registered!');
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // Auto-login after signup
  localStorage.setItem('loggedIn', 'true');
  localStorage.setItem('currentUser', JSON.stringify(newUser));

  window.location.href = 'index.html';
});