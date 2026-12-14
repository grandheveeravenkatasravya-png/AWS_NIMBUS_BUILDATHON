import { readFileSync, existsSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
const backend = readFileSync(new URL('../server/index.js', import.meta.url), 'utf8');
const result = ts.transpileModule(source, {
  compilerOptions: { allowJs: true, checkJs: false, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  reportDiagnostics: true,
});
const errors = (result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
if (errors.length) {
  for (const error of errors) console.error(ts.flattenDiagnosticMessageText(error.messageText, '\n'));
  process.exit(1);
}
const required = [
  ['player receives released question', 'socketState?.question'],
  ['question form save handler', 'const saveQuestion='],
  ['question bank selection controls', 'Select first five visible'],
  ['game room creator', 'room-creator'],
  ['backend-verified admin login', 'const adminLogin=async()=>'],
  ['admin key session persistence', 'medha.adminKey'],
  ['both games question preview', 'SHARED PLAYER QUESTION'],
  ['player-specific shuffled Tug of War order', 'p.order=shuffle(r.questions.map((_,i)=>i))'],
  ['player submit action', 'Submit answer'],
  ['per-player question delivery', "s.on('player:state'"],
  ['three clue editor', 'Clue 3 coin price'],
  ['Tug of War room flow', 'Tug of War match'],
  ['Live Quiz room flow', 'All selected questions will be released one at a time.'],
  ['clue purchase confirmation', 'Unlock this clue for'],
  ['player clue panel', 'Question clues'],
  ['answer options rendered', 'currentQuestion.options.map'],
  ['separate player question loading state', 'Loading your question'],
];
for (const [label, token] of required) {
  if (!source.includes(token)) { console.error(`Missing required gameplay path: ${label}`); process.exit(1); }
}
for (const [label, token] of [
  ['backend admin PIN verification endpoint', "app.post('/api/admin/verify'"],
  ['server room creation endpoint', "app.post('/api/rooms'"],
  ['server builds personalized question payload', 'function questionFor(r,p)'],
  ['server independently shuffles each player question order', 'p.order=shuffle(r.questions.map((_,i)=>i))'],
  ['player room join event', "socket.on('room:join'"],
  ['player answer submission event', "socket.on('answer:submit'"],
  ['admin advances Live Quiz questions', "socket.on('admin:next'"],
  ['admin identity verification', 'ADMIN_EMAIL,process.env.ADMIN_PHONE'],
]) { if (!backend.includes(token)) { console.error(`Missing required backend gameplay path: ${label}`); process.exit(1); } }
for (const file of [
  'index.html','src/style.css','server/index.js',
  'public/themes/cinderella-castle.jpg','public/themes/heroic-universe.jpg',
  'public/themes/spider-sunset.jpg','public/themes/enchanted-forest.jpg',
  'public/themes/sunrise-kingdom.jpg','public/themes/sunset-palace.jpg',
  'public/themes/moonlit-realm.jpg','public/themes/taj-heritage.jpg',
]) if (!existsSync(new URL(`../${file}`, import.meta.url))) { console.error(`Required project file is missing: ${file}`); process.exit(1); }
console.log('Frontend JSX transpilation, gameplay-path and required-asset checks passed.');
