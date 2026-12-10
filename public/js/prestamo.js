export const MINIMO = 3_000_000;

// Cuatro vectores: la misma posición corresponde al mismo cliente
export const crearVectores = () => ({ nombres: [], fechas: [], profesiones: [], salarios: [] });

export function calcularPromedio(salarios) {
  if (salarios.length !== 3 || !salarios.every((s) => Number.isFinite(s) && s > 0)) {
    throw new Error('Se requieren 3 salarios mayores que cero');
  }
  return salarios.reduce((total, s) => total + s, 0) / 3;
}

// Aprobado solo si el promedio es MAYOR que el mínimo
export const evaluarPrestamo = (promedio) => (promedio > MINIMO ? 'Aprobado' : 'Rechazado');

export function guardarCliente(vectores, { nombre, fecha, profesion, salarios }) {
  const promedio = calcularPromedio(salarios);
  vectores.nombres.push(nombre);
  vectores.fechas.push(fecha);
  vectores.profesiones.push(profesion);
  vectores.salarios.push([...salarios]);
  return { promedio, estado: evaluarPrestamo(promedio) };
}
