/**
 * main.js
 * JavaScript for MobiWash login validation, modal handling, and sidebar toggling.
 */

const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'password123'
};

/**
 * Handle login form submission and prevent default page reload.
 * @param {Event} event
 * @returns {boolean}
 */
function validateLogin(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const usernameInput = document.getElementById('uname');
  const passwordInput = document.getElementById('pwd');
  const username = usernameInput ? usernameInput.value.trim() : '';
  const password = passwordInput ? passwordInput.value : '';

  if (!username || !password) {
    showModal('Please enter a username and password.');
    return false;
  }

  if (authenticate(username, password)) {
    window.location.href = 'index.html';
  } else {
    showModal('Incorrect username or password.');
  }

  return false;
}

/**
 * Verify credentials against the hard-coded values.
 * @param {string} username
 * @param {string} password
 * @returns {boolean}
 */
function authenticate(username, password) {
  return (
    username === VALID_CREDENTIALS.username &&
    password === VALID_CREDENTIALS.password
  );
}

/**
 * Show the error modal with a custom message.
 * @param {string} message
 */
function showModal(message) {
  const modal = document.querySelector('.modal');
  if (!modal) return;

  const messageParagraph = modal.querySelector('p');
  if (messageParagraph) {
    messageParagraph.textContent = message;
  }

  modal.style.display = 'block';
  modal.style.opacity = '1';
  modal.setAttribute('aria-hidden', 'false');
}

/**
 * Hide the error modal.
 */
function hideModal() {
  const modal = document.querySelector('.modal');
  if (!modal) return;

  modal.style.opacity = '0';
  modal.setAttribute('aria-hidden', 'true');

  window.setTimeout(() => {
    if (modal.style.opacity === '0') {
      modal.style.display = 'none';
    }
  }, 200);
}

/**
 * Dismiss the modal and focus the username field.
 */
function dismissModal() {
  hideModal();
  const usernameInput = document.getElementById('uname');
  if (usernameInput) {
    usernameInput.focus();
  }
}

/**
 * Initialize the login modal to be hidden by default.
 */
function initLoginModal() {
  const modal = document.querySelector('.modal');
  if (!modal) return;

  modal.style.display = 'none';
  modal.style.opacity = '0';
  modal.setAttribute('aria-hidden', 'true');
}

/**
 * Attach the login form submit handler.
 */
function initLoginForm() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', validateLogin);
}

/**
 * Initialize sidebar navigation defaults.
 */
function initNavigation() {
  const sidebar = document.querySelector('.nav-sidebar');
  const toggleButton = document.querySelector('.btn-toggle-nav');
  const navLinks = sidebar ? sidebar.querySelector('ul') : null;

  if (!sidebar || !toggleButton || !navLinks) return;

  toggleButton.style.transition = 'transform 0.25s ease';
  sidebar.style.width = '50px';
  navLinks.style.opacity = '0';
  navLinks.style.visibility = 'hidden';
  navLinks.style.transition = 'opacity 0.25s ease';
  sidebar.dataset.open = 'false';
}

/**
 * Toggle the sidebar open/closed state.
 */
function toggleNav() {
  const sidebar = document.querySelector('.nav-sidebar');
  const toggleButton = document.querySelector('.btn-toggle-nav');
  const navLinks = sidebar ? sidebar.querySelector('ul') : null;

  if (!sidebar || !toggleButton || !navLinks) return;

  const isOpen = sidebar.dataset.open === 'true';

  if (isOpen) {
    sidebar.dataset.open = 'false';
    sidebar.style.width = '50px';
    toggleButton.style.transform = 'rotate(0deg)';
    navLinks.style.opacity = '0';

    window.setTimeout(() => {
      if (sidebar.dataset.open === 'false') {
        navLinks.style.visibility = 'hidden';
      }
    }, 250);
  } else {
    sidebar.dataset.open = 'true';
    sidebar.style.width = '272px';
    toggleButton.style.transform = 'rotate(90deg)';
    navLinks.style.visibility = 'visible';
    navLinks.style.opacity = '1';
  }
}

/**
 * Run initialization once the DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
  initLoginModal();
  initLoginForm();
  initNavigation();
});
