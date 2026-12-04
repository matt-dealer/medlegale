// Renders each <script type="application/json" class="quiz"> as an interactive quiz.
// Item format: {q, a:[options], c:indexCorrect, e:explanation}  or  {q, open:modelAnswer}
document.querySelectorAll('script.quiz').forEach(s => {
  const items = JSON.parse(s.textContent);
  const box = document.createElement('div');
  box.className = 'quiz';
  box.innerHTML = '<h3>Verifica la comprensione</h3>';
  const mc = items.filter(i => i.a).length;
  let done = 0, right = 0;
  const score = document.createElement('p');
  score.className = 'score';
  const upd = () => score.textContent = `Punteggio: ${right}/${done} (su ${mc} domande a risposta multipla)`;
  items.forEach((it, n) => {
    const d = document.createElement('div');
    d.className = 'q';
    const p = document.createElement('p');
    p.textContent = `${n + 1}. ${it.q}`;
    d.append(p);
    if (it.open) {
      d.insertAdjacentHTML('beforeend', '<details><summary>Mostra risposta modello</summary><p class="exp open"></p></details>');
      d.querySelector('.open').textContent = it.open;
    } else {
      const exp = document.createElement('p');
      exp.className = 'exp';
      exp.hidden = true;
      exp.textContent = it.e || '';
      it.a.forEach((t, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t;
        b.onclick = () => {
          d.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === it.c) x.classList.add('ok'); });
          if (k !== it.c) b.classList.add('ko'); else right++;
          done++; upd(); exp.hidden = false;
        };
        d.append(b);
      });
      d.append(exp);
    }
    box.append(d);
  });
  const reset = document.createElement('button');
  reset.type = 'button'; reset.className = 'menu'; reset.style.display = 'inline-block';
  reset.textContent = 'Ricomincia quiz';
  reset.onclick = () => { location.hash = s.parentElement.id; location.reload(); };
  upd();
  box.append(score, reset);
  s.after(box);
});

// Sidebar: mobile toggle + highlight of the section in view
const nav = document.querySelector('nav');
document.querySelector('.menu')?.addEventListener('click', () => nav.classList.toggle('open'));
const links = [...document.querySelectorAll('nav .links a[href^="#"]')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('section.topic').forEach(s => io.observe(s));
