import { validarCredenciales } from './auth.js';

document.querySelector('#login').addEventListener('submit', (e) => {
  e.preventDefault();
  const usuario = document.querySelector('#usuario').value.trim();
  const clave = document.querySelector('#clave').value;
  if (validarCredenciales(usuario, clave)) {
    sessionStorage.setItem('sesion', 'activa');
    location.href = 'dashboard.html';
  } else {
    document.querySelector('#error').textContent = 'Usuario o contraseña incorrectos';
  }
});
