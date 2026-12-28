// Revisa si un código del tesoro es válido (que no lo inventaron a mano).
// Uso (desde la carpeta del proyecto):  node verificar-codigo.mjs PP27-ABCDEF
// Puedes revisar varios a la vez:       node verificar-codigo.mjs PP27-ABCDEF PP27-GHJKMN
// TEMPORAL: bórralo junto con src/components/Tesoro.tsx cuando termine la dinámica.

const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // igual que en Tesoro.tsx
const LLAVE = "pineda-2027"; // igual que en Tesoro.tsx

const letraVerificacion = (cuerpo) => {
  let h = 0;
  for (const ch of LLAVE + cuerpo) h = (h * 31 + ch.charCodeAt(0)) % 1_000_003;
  return ALFABETO[h % ALFABETO.length];
};

const codigos = process.argv.slice(2);
if (codigos.length === 0) {
  console.log("Escribe el código después del comando, por ejemplo: node verificar-codigo.mjs PP27-ABCDEF");
  process.exit(1);
}

for (const original of codigos) {
  const codigo = original.trim().toUpperCase();
  const match = codigo.match(/^PP27-([A-Z0-9]{5})([A-Z0-9])$/);
  const valido = !!match && letraVerificacion(match[1]) === match[2];
  console.log(`${valido ? "✅ Válido  " : "❌ No válido"}  ${codigo}`);
}