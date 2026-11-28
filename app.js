import { WORDS, isWord, score, filter, suggest, keyboard, dayAnswer, playing } from './src/words.js';
const $ = (id) => document.getElementById(id), answer = dayAnswer(new Date().toISOString().slice(0, 10));
let history = [], cur = '';
const ROWS = ['qwertyuiop', 'asdfghjkl', '*zxcvbnm<'];
function draw() {
  const st = playing(history, answer);
  $('grid').innerHTML = Array.from({ length: 6 }, (_, r) => {
    const h = history[r], word = h ? h[0] : r === history.length ? cur : '';
    return `<div class="r">${Array.from({ length: 5 }, (_, c) => `<div class="t ${h ? h[1][c] : word[c] ? 'f' : ''}">${word[c] || ''}</div>`).join('')}</div>`;
  }).join('');
  const k = keyboard(history);
  $('kb').innerHTML = ROWS.map((row) => `<div class="kr">${[...row].map((c) => `<button class="k ${c === '*' || c === '<' ? 'wide' : ''} ${k[c] || ''}" data-k="${c}">${c === '*' ? 'Enter' : c === '<' ? '⌫' : c}</button>`).join('')}</div>`).join('');
  if (st.over) $('msg').textContent = st.won ? 'Solved in ' + history.length : 'The word was ' + answer.toUpperCase();
}
function press(k) {
  if (playing(history, answer).over) return; $('msg').textContent = '';
  if (k === '<') cur = cur.slice(0, -1);
  else if (k === '*') { if (cur.length < 5) $('msg').textContent = 'Not enough letters'; else if (!isWord(cur)) $('msg').textContent = 'Not in word list'; else { history.push([cur, score(cur, answer)]); cur = ''; $('sug').textContent = ''; } }
  else if (cur.length < 5) cur += k;
  draw();
}
$('kb').onclick = (e) => { const b = e.target.closest('button'); if (b) press(b.dataset.k); };
document.onkeydown = (e) => { if (e.key === 'Enter') press('*'); else if (e.key === 'Backspace') press('<'); else if (/^[a-z]$/.test(e.key)) press(e.key); };
$('hint').onclick = () => { $('sug').textContent = 'Try: ' + suggest(filter(WORDS, history), 3).join(', '); };
$('theme').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
draw(); window.__ready = true;
window.__demo = () => { const a = answer, ov = (w) => [...w].filter((c, i) => a.includes(c) || a[i] === c).length; const gs = WORDS.filter((w) => w !== a && ov(w) === 3).slice(0, 3); history = gs.map((g) => [g, score(g, a)]); cur = 'cha'; draw(); $('hint').click(); };
