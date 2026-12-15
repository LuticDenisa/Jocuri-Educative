(() => {
  const teams = ['blue', 'pink'];
  const scores = { blue: 0, pink: 0 };
  const questions = { blue: [], pink: [] };
  let round = 1, muted = false, toastTimer;
  const $ = id => document.getElementById(id);

  function bugSvg(color = '#e83f43') {
    return `<svg viewBox="0 0 120 125" aria-hidden="true"><ellipse cx="60" cy="112" rx="33" ry="6" fill="#718d4a" opacity=".22"/><path d="M22 51 9 42M98 51l13-9M22 83 8 91M98 83l14 8" stroke="#292f36" stroke-width="5" stroke-linecap="round"/><path d="M60 26v77" stroke="#2b3038" stroke-width="5"/><ellipse cx="60" cy="68" rx="39" ry="45" fill="${color}" stroke="#283039" stroke-width="4"/><path d="M60 27c-22 0-39 18-39 41 13 3 28 3 39 0 13 3 27 3 39 0 0-23-17-41-39-41Z" fill="#fa5550" opacity=".88"/><path d="M21 68c13 3 27 3 39 0 13 3 27 3 39 0" fill="none" stroke="#a82932" stroke-width="2" opacity=".5"/><circle cx="40" cy="54" r="8" fill="#252a31"/><circle cx="78" cy="58" r="9" fill="#252a31"/><circle cx="36" cy="50" r="2.5" fill="white"/><circle cx="75" cy="54" r="2.5" fill="white"/><ellipse cx="60" cy="24" rx="17" ry="18" fill="#272c34"/><ellipse cx="53" cy="19" rx="5" ry="6" fill="white"/><ellipse cx="66" cy="19" rx="5" ry="6" fill="white"/><circle cx="54" cy="20" r="2.5" fill="#262c34"/><circle cx="67" cy="20" r="2.5" fill="#262c34"/><path d="M53 31q7 8 14 0" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/><path d="M51 7q-6-10-12-5M68 7q7-10 13-5" fill="none" stroke="#272c34" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="77" r="6" fill="#252a31"/><circle cx="77" cy="82" r="7" fill="#252a31"/></svg>`;
  }
  function basketSvg(color) {
    return `<svg viewBox="0 0 80 90" aria-hidden="true"><path d="M18 37q2-24 22-24t22 24" fill="none" stroke="#9b592d" stroke-width="7" stroke-linecap="round"/><path d="M9 35h62l-8 43H17Z" fill="${color}" stroke="#804622" stroke-width="3"/><path d="M10 44h59M13 57h54M16 70h48" stroke="#f8cc79" stroke-width="5"/><path d="m25 37-3 40M40 37v42M55 37l4 40" stroke="#ba783b" stroke-width="3"/><path d="M8 35q32 8 64 0" fill="none" stroke="#75401f" stroke-width="4"/></svg>`;
  }
  function makeExpression() {
    const result = Math.floor(Math.random() * 10) + 1;
    const isAdd = Math.random() < .58;
    if (isAdd) {
      const a = Math.floor(Math.random() * (result + 1));
      return { text: `${a} + ${result - a}`, result };
    }
    const a = result + Math.floor(Math.random() * (10 - result + 1));
    return { text: `${a} − ${a - result}`, result };
  }
  function showToast(message, good) {
    const el = $('toast'); el.textContent = message;
    el.style.color = good ? '#4e9b51' : '#c46b57'; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 850);
  }
  function sound(ok) {
    if (muted) return;
    try { const C = window.AudioContext || window.webkitAudioContext; const c = new C(); const o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.type='sine'; o.frequency.value=ok?660:220; g.gain.setValueAtTime(.08,c.currentTime); g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.22); o.start(); o.stop(c.currentTime+.22); } catch {}
  }
  function dropBug(team, index) {
    const bug = document.createElement('button'); bug.className = 'bug-card'; bug.type = 'button'; bug.setAttribute('aria-label', `Buburuză, exercițiul ${questions[team][index].text}`);
    bug.innerHTML = `${bugSvg()}<span class="equation">${questions[team][index].text}</span>`;
    const sky = $(`sky-${team}`); const maxX = Math.max(12, sky.clientWidth - 135);
    bug.style.left = `${25 + Math.random() * Math.max(10, maxX - 25)}px`;
    bug.style.top = `${22 + Math.random() * Math.max(8, sky.clientHeight - 160)}px`;
    let active = false, startLeft = 0, startTop = 0;
    bug.addEventListener('pointerdown', e => { active = true; startLeft = parseFloat(bug.style.left) || 0; startTop = parseFloat(bug.style.top) || 0; bug.classList.add('dragging'); bug.setPointerCapture(e.pointerId); e.preventDefault(); });
    bug.addEventListener('pointermove', e => { if (!active) return; const rect = sky.getBoundingClientRect(); bug.style.left = `${e.clientX - rect.left - bug.offsetWidth/2}px`; bug.style.top = `${e.clientY - rect.top - bug.offsetHeight/2}px`; });
    bug.addEventListener('pointerup', e => {
      if (!active) return; active = false; bug.classList.remove('dragging');
      const basket = document.elementFromPoint(e.clientX, e.clientY)?.closest('.basket');
      if (!basket || basket.dataset.team !== team) return;
      const right = Number(basket.dataset.number) === questions[team][index].result;
      sound(right);
      if (right) {
        scores[team]++; $(`score-${team}`).textContent = scores[team];
        basket.classList.remove('hit'); void basket.offsetWidth; basket.classList.add('hit');
        showToast(team === 'blue' ? 'Bravo, echipa albastră! ⭐' : 'Bravo, echipa roz! ⭐', true);
        bug.remove(); questions[team][index] = makeExpression(); setTimeout(() => dropBug(team, index), 380);
      } else {
        showToast('Mai încearcă! 💪', false);
        bug.style.left = `${startLeft}px`;
        bug.style.top = `${startTop}px`;
        bug.animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(0)'}],{duration:280});
      }
    });
    sky.appendChild(bug);
  }
  function buildTeam(team) {
    const baskets = $(`baskets-${team}`); baskets.innerHTML = '';
    const colors = team === 'blue' ? ['#56a9e5','#4a99d7'] : ['#ef8aaa','#de7291'];
    for (let n = 1; n <= 10; n++) {
      const b = document.createElement('button'); b.type='button'; b.className='basket'; b.dataset.number=n; b.dataset.team=team;
      b.setAttribute('aria-label', `Coșulețul cu numărul ${n}`); b.innerHTML = `${basketSvg(colors[n%2])}<span class="basket-num">${n}</span>`;
      b.addEventListener('dragover', e => e.preventDefault());
      baskets.appendChild(b);
    }
    questions[team] = Array.from({length:3}, makeExpression);
    const sky = $(`sky-${team}`); sky.querySelectorAll('.bug-card').forEach(x=>x.remove());
    questions[team].forEach((_,i)=>dropBug(team,i));
  }
  function newGame(resetRound = false) { teams.forEach(t=>{scores[t]=0;$(`score-${t}`).textContent='0';buildTeam(t)});if(resetRound)round=1;$('round').textContent=round; }
  $('newGame').addEventListener('click', () => { round++; newGame(); showToast('Rundă nouă! 🌷', true); });
  $('soundBtn').addEventListener('click', e => { muted=!muted; e.currentTarget.textContent=muted?'🔇':'🔊'; e.currentTarget.setAttribute('aria-label', muted?'Pornește sunetul':'Oprește sunetul'); });
  window.addEventListener('resize',()=>teams.forEach(t=>{const sky=$(`sky-${t}`);sky.querySelectorAll('.bug-card').forEach(b=>{b.style.left=`${Math.max(4,Math.min(parseFloat(b.style.left)||30,sky.clientWidth-b.offsetWidth-5))}px`})}));
  newGame(true);
})();
