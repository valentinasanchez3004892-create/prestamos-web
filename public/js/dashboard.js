import { crearVectores, guardarCliente } from './prestamo.js';

if (sessionStorage.getItem('sesion') !== 'activa') location.replace('index.html');

const vectores = JSON.parse(sessionStorage.getItem('vectores')) ?? crearVectores();

document.querySelectorAll('[data-vista]').forEach((boton) => {
  boton.addEventListener('click', () => {
    document.querySelectorAll('[data-vista]').forEach((b) => {
      b.classList.toggle('activa', b === boton);
      document.getElementById(b.dataset.vista).hidden = b !== boton;
    });
  });
});

document.querySelector('#salir').addEventListener('click', () => {
  sessionStorage.removeItem('sesion');
  location.replace('index.html');
});

document.querySelector('#formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const { promedio, estado } = guardarCliente(vectores, {
    nombre: d.nombre.trim(),
    fecha: d.fecha,
    profesion: d.profesion.trim(),
    salarios: [d.s1, d.s2, d.s3].map(Number),
  });
  sessionStorage.setItem('vectores', JSON.stringify(vectores));
  console.table(vectores);
  const salida = document.querySelector('#resultado');
  salida.className = estado.toLowerCase();
  salida.textContent = `Préstamo ${estado.toLowerCase()}. Promedio: $${Math.round(promedio).toLocaleString('es-CO')}. Cliente guardado.`;
  e.target.reset();
});
