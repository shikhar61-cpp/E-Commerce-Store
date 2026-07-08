// ===== AUTH PAGES (Login & Register) =====
document.addEventListener('DOMContentLoaded', () => {
  // Redirect if already logged in
  if (isLoggedIn()) {
    const redirect = new URLSearchParams(window.location.search).get('redirect');
    window.location.href = redirect ? `/${redirect}.html` : '/';
    return;
  }

  // Setup form listeners
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) loginForm.addEventListener('submit', handleLogin);
  if (registerForm) registerForm.addEventListener('submit', handleRegister);
});

async function handleLogin(e) {
  e.preventDefault();
  clearAlert();
  const btn = document.getElementById('login-btn');
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  btn.disabled = true;
  btn.textContent = '⏳ Logging in...';

  try {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    showToast(`Welcome back, ${result.user.name}! 👋`, 'success');

    const redirect = new URLSearchParams(window.location.search).get('redirect');
    setTimeout(() => {
      window.location.href = redirect ? `/${redirect}.html` : '/';
    }, 800);
  } catch (err) {
    showAlert(err.message, 'error');
    btn.disabled = false;
    btn.textContent = '🔐 Login';
  }
}

async function handleRegister(e) {
  e.preventDefault();
  clearAlert();
  const btn = document.getElementById('register-btn');
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;

  if (password !== confirm) {
    showAlert('Passwords do not match!', 'error');
    return;
  }

  btn.disabled = true;
  btn.textContent = '⏳ Creating account...';

  try {
    const result = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });

    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    showToast(`Welcome to NexShop, ${result.user.name}! 🎉`, 'success');
    setTimeout(() => window.location.href = '/', 800);
  } catch (err) {
    showAlert(err.message, 'error');
    btn.disabled = false;
    btn.textContent = '🚀 Create Account';
  }
}

function showAlert(message, type) {
  const alertEl = document.getElementById('auth-alert');
  if (!alertEl) return;
  alertEl.className = `alert alert-${type}`;
  alertEl.innerHTML = `${type === 'error' ? '❌' : '✅'} ${message}`;
  alertEl.style.display = 'flex';
}

function clearAlert() {
  const alertEl = document.getElementById('auth-alert');
  if (alertEl) alertEl.style.display = 'none';
}
