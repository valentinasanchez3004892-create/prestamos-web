import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularPromedio, evaluarPrestamo, crearVectores, guardarCliente } from '../public/js/prestamo.js';

test('calcula el promedio de 3 salarios', () => {
  assert.equal(calcularPromedio([2_000_000, 3_000_000, 4_000_000]), 3_000_000);
});

test('aprueba o rechaza según el promedio', () => {
  assert.equal(evaluarPrestamo(3_000_001), 'Aprobado');
  assert.equal(evaluarPrestamo(3_000_000), 'Rechazado');
  assert.equal(evaluarPrestamo(1_500_000), 'Rechazado');
});

test('recibe, procesa y guarda en los 4 vectores', () => {
  const v = crearVectores();
  const r = guardarCliente(v, { nombre: 'Ana', fecha: '1995-04-10', profesion: 'Ingeniera', salarios: [4e6, 4e6, 4e6] });
  assert.equal(r.estado, 'Aprobado');
  assert.deepEqual(v, { nombres: ['Ana'], fechas: ['1995-04-10'], profesiones: ['Ingeniera'], salarios: [[4e6, 4e6, 4e6]] });
});

test('rechaza datos de salario inválidos', () => {
  assert.throws(() => calcularPromedio([1, 2]));
  assert.throws(() => calcularPromedio([1, 2, -3]));
});
