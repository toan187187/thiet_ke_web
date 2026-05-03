document.addEventListener('DOMContentLoaded', setupFormHandlers);

function setupFormHandlers() {
  const loginForm = document.getElementById('loginForm');
  const togglePassword = document.getElementById('togglePassword');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  loginForm.addEventListener('submit', handleLogin);

  togglePassword.addEventListener('click', (e) => {
    e.preventDefault();
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    
    const icon = togglePassword.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
  });

  setupSocialLogin();
  loadRememberedEmail();

  emailInput.addEventListener('input', () => {
    emailInput.classList.remove('input-error');
  });
  passwordInput.addEventListener('input', () => {
    passwordInput.classList.remove('input-error');
  });
}

function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const rememberMe = document.getElementById('rememberMe');
  const signInBtn = document.querySelector('.btn-signin');

  email.classList.remove('input-error');
  password.classList.remove('input-error');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value || !emailRegex.test(email.value)) {
    email.classList.add('input-error');
    showError('Please enter a valid email address');
    return;
  }

  if (!password.value || password.value.length < 6) {
    password.classList.add('input-error');
    showError('Password must be at least 6 characters');
    return;
  }

  if (rememberMe.checked) {
    localStorage.setItem('rememberedEmail', email.value);
  } else {
    localStorage.removeItem('rememberedEmail');
  }

  const originalText = signInBtn.innerHTML;
  signInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
  signInBtn.disabled = true;

  setTimeout(() => {
    showSuccess('Login successful!');
    setTimeout(() => {
      loginForm.reset();
      signInBtn.innerHTML = originalText;
      signInBtn.disabled = false;
    }, 1500);
  }, 1500);
}

function setupSocialLogin() {
  const googleBtn = document.querySelector('.google-btn');
  const appleBtn = document.querySelector('.apple-btn');
  const microsoftBtn = document.querySelector('.microsoft-btn');

  googleBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    showInfo('Google login coming soon');
  });

  appleBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    showInfo('Apple login coming soon');
  });

  microsoftBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    showInfo('Microsoft login coming soon');
  });
}

function loadRememberedEmail() {
  const rememberedEmail = localStorage.getItem('rememberedEmail');
  if (rememberedEmail) {
    document.getElementById('email').value = rememberedEmail;
    document.getElementById('rememberMe').checked = true;
  }
}

function showError(message) {
  showNotification(message, 'error');
}

function showSuccess(message) {
  showNotification(message, 'success');
}

function showInfo(message) {
  showNotification(message, 'info');
}

function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;

  const iconClass = {
    error: 'fa-circle-xmark',
    success: 'fa-circle-check',
    info: 'fa-circle-info'
  }[type];

  notification.innerHTML = `
    <i class="fas ${iconClass}"></i>
    <span>${message}</span>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('exit');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}