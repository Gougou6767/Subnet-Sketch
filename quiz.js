'use strict';
// Use the fragment for direct links. Keep answers private to the current page.
let active = 0;
const choices = new Map();

function displayQuestion() {
  const q = questions[active];
  const answer = choices.get(active);
  const checked = choices.has(active);
  const correct = questions.filter((item, i) => item.key === choices.get(i)).length;
  $('counter').textContent = `第 ${active + 1} / ${questions.length} 题 · ${q.topic}`;
  $('score').textContent = `已答 ${choices.size} 题 · 答对 ${correct} 题`;
  $('prompt').textContent = q.prompt;
  $('answers').replaceChildren(
    ...q.options.map((text, k) => {
      const b = document.createElement('button');
      const label = 'ABCD'[k] + '　' + text;
      b.textContent = label;
      b.disabled = checked;
      if (checked && k === q.key) {
        b.className = 'right';
        b.textContent = label + '　✓ 正确答案';
      } else if (k === answer) {
        b.className = 'wrong';
        b.textContent = label + '　× 你的选择';
      }
      b.onclick = () => {
        choices.set(active, k);
        displayQuestion();
        $('explanation').focus();
      };
      return b;
    }),
  );
  $('feedback').hidden = !checked;
  $('explanation').textContent = checked
    ? (answer === q.key ? '答对了。' : '再看这一步。') + q.why
    : '';
  $('backQuestion').disabled = active === 0;
  $('forwardQuestion').disabled = !checked || active === questions.length - 1;
  $('again').hidden = choices.size !== questions.length;
}

function changeMode() {
  const quiz = location.hash === '#quiz';
  $('simulation').hidden = quiz;
  $('training').hidden = !quiz;
  $('review').setAttribute('aria-pressed', String(quiz));
  $('experiment').setAttribute('aria-pressed', String(!quiz));
  if (quiz) displayQuestion();
}
$('review').onclick = () => {
  location.hash = 'quiz';
};
$('experiment').onclick = () => {
  location.hash = 'lab';
};
$('replay').onclick = () => {
  replay(questions[active].params);
  location.hash = 'lab';
};
$('backQuestion').onclick = () => {
  active--;
  displayQuestion();
};
$('forwardQuestion').onclick = () => {
  active++;
  displayQuestion();
  $('prompt').focus();
};
$('again').onclick = () => {
  choices.clear();
  active = 0;
  displayQuestion();
  $('prompt').focus();
};
window.addEventListener('hashchange', changeMode);
changeMode();
