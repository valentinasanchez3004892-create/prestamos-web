import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('./public', import.meta.url));
const TIPOS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

createServer(async (req, res) => {
  const ruta = req.url.split('?')[0];
  const archivo = normalize(join(RAIZ, ruta === '/' ? 'index.html' : ruta));
  try {
    if (!archivo.startsWith(RAIZ + sep)) throw new Error('Ruta no permitida');
    const contenido = await readFile(archivo);
    res.writeHead(200, { 'Content-Type': `${TIPOS[extname(archivo)] ?? 'text/plain'}; charset=utf-8` });
    res.end(contenido);
  } catch {
    res.writeHead(404).end('No encontrado');
  }
}).listen(3000, () => console.log('Abra http://localhost:3000'));
