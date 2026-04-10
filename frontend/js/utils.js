const API = 'http://localhost:5000/api';

function getToken()   { return localStorage.getItem('token'); }
function getUser()    { return JSON.parse(localStorage.getItem('user') || '{}'); }
function isLoggedIn() { return !!getToken(); }

function saveAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function logout() {
  clearAuth();
  window.location.href = '../index.html';
}

function requireAuth() {
  if (!isLoggedIn()) { window.location.href = '../index.html'; }
}

async function apiRequest(path, method = 'GET', body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  const token = getToken();
  if (token)  options.headers['Authorization'] = `Bearer ${token}`;
  if (body)   options.body = JSON.stringify(body);

  const response = await fetch(`${API}${path}`, options);

  if (response.status === 401) {
    clearAuth();
    window.location.href = '../index.html';
    return;
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function showAlert(id, message, type = 'error') {
  const box = document.getElementById(id);
  if (!box) return;
  box.innerHTML = (type === 'error' ? '⚠️ ' : '✅ ') + message;
  box.className = `alert alert-${type}`;
  box.classList.remove('hidden');
}

function hideAlert(id) {
  const box = document.getElementById(id);
  if (box) box.classList.add('hidden');
}

function setLoading(btnId, loading, originalHTML) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.innerHTML = loading ? '<span class="spinner"></span> Please wait...' : originalHTML;
}

function getInitials(name = '') {
  return name.split(' ').map(n => n[0] || '').join('').toUpperCase().slice(0, 2) || '?';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

function initNavbar() {
  const user = getUser();
  const el = document.getElementById('navUserName');
  if (el) el.textContent = `👋 ${user.name || 'User'}`;
}
