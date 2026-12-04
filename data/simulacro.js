// Banco del simulacro web: las preguntas del quiz de cada tema de data/aprendizaje.js, con las mismas
// correcciones que el mini test (data/test.js): fuera la pregunta 4 de senales-verticales y dos
// enunciados reescritos. Formato del examen verificado en la app (ExamRules, ExamViewModel).
const bloques = require('./aprendizaje');
const mini = require('./test');
const ajustes = { 'senales-verticales:0': mini[0], 'intersecciones:2': mini[7] };
const banco = [];
bloques.filter(b => b.disponible).forEach(b => b.quiz.forEach((q, i) => {
  if (b.id === 'senales-verticales' && i === 4) return;
  const a = ajustes[b.id + ':' + i];
  banco.push({ pregunta: a ? a.pregunta : q.pregunta, opciones: q.opciones, correcta: q.correcta, explicacion: a ? a.explicacion : q.explicacion, topic: b.id, tema: b.titulo });
}));

// Mezcla con semilla fija: el simulacro publicado en el HTML es siempre el mismo.
function mezclar(lista, semilla) {
  const copia = lista.slice();
  let s = semilla;
  for (let i = copia.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
// Simulacro por defecto: 2 preguntas de cada tema y una tercera de los 6 primeros = 30.
const temas = [...new Set(banco.map(q => q.topic))];
const indices = [];
temas.forEach((t, n) => {
  const delTema = banco.map((q, i) => i).filter(i => banco[i].topic === t);
  indices.push(...delTema.slice(0, n < 6 ? 3 : 2));
});
const porDefecto = mezclar(indices, 2026);
if (porDefecto.length !== 30) throw new Error('El simulacro por defecto debe tener 30 preguntas');

module.exports = { banco, porDefecto, preguntas: 30, fallosMax: 3, minutos: 30 };
