(() => {
  const teams = ['blue', 'pink'];
  const catalog = window.PHONICS_DATA;
  const alphabet = Object.keys(catalog.letters);
  const scores = { blue: 0, pink: 0 };
  const rounds = {};
  let muted = false, toastTimer;
  const $ = id => document.getElementById(id);

  function shuffle(items) {
    const list = [...items];
    for (let i=list.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [list[i],list[j]]=[list[j],list[i]]; }
    return list;
  }
  function makeRound(team) {
    const choices = alphabet.filter(letter => letter !== rounds[team]?.letter);
    const letter = choices[Math.floor(Math.random()*choices.length)];
    const matching = shuffle(catalog.words.filter(item => item.letter === letter)).slice(0,2);
    const distractors = shuffle(catalog.words.filter(item => item.letter !== letter)).slice(0,2);
    rounds[team] = { letter, cards: shuffle([...matching,...distractors]), remaining: matching.length, locked: false };
    render(team);
  }
  function render(team) {
    const round=rounds[team], info=catalog.letters[round.letter], root=$(`round-${team}`);
    const instruction=info.mode==='inside'
      ? 'Găsește imaginile în care auzi<br>litera aceasta în cuvânt'
      : 'Găsește imaginile care încep<br>cu sunetul acesta';
    const note=info.hint?`<small class="letter-hint">${info.hint}</small>`:'';
    root.innerHTML=`<div class="prompt"><span class="letter-bubble">${round.letter}</span><span>${instruction}${note}</span></div><div class="choices"></div>`;
    const choices=root.querySelector('.choices');
    round.cards.forEach(item=>{
      const card=document.createElement('button');card.type='button';card.className='choice';
      card.setAttribute('aria-label',`${item.word}, ${info.mode==='inside'?'conține':'începe cu'} litera ${round.letter}`);
      const sprite=document.createElement('span');sprite.className='sprite';
      sprite.style.backgroundImage=`url('assets/phonics-${item.sheet}.png')`;
      sprite.style.backgroundSize='400% 400%';
      sprite.style.backgroundPosition=`${(item.cell%4)*100/3}% ${Math.floor(item.cell/4)*100/3}%`;
      const label=document.createElement('span');label.className='word';label.textContent=item.word;
      card.append(sprite,label);card.addEventListener('click',()=>choose(team,item,card));choices.appendChild(card);
    });
  }
  function showToast(message,good) {
    const el=$('toast');el.textContent=message;el.style.color=good?'#4e9b51':'#c46b57';el.classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),900);
  }
  function playSound(good) {
    if(muted)return;
    try { const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=good?720:240;g.gain.setValueAtTime(.07,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.2);o.start();o.stop(c.currentTime+.2); } catch {}
  }
  function choose(team,item,card) {
    const round=rounds[team];if(round.locked||card.classList.contains('found'))return;
    if(item.letter!==round.letter){
      playSound(false);card.classList.remove('wrong');void card.offsetWidth;card.classList.add('wrong');
      showToast('Mai ascultă primul sunet! 👂',false);return;
    }
    playSound(true);card.classList.add('found');card.disabled=true;round.remaining--;
    scores[team]++;$(`score-${team}`).textContent=scores[team];
    showToast(team==='blue'?'Bravo, echipa albastră! ⭐':'Bravo, echipa roz! ⭐',true);
    if(round.remaining===0){round.locked=true;setTimeout(()=>makeRound(team),800);}
  }
  function newGame(){teams.forEach(team=>{scores[team]=0;$(`score-${team}`).textContent='0';rounds[team]=null;makeRound(team);});}
  $('newGame').addEventListener('click',()=>{newGame();showToast('Joc nou! 🌼',true);});
  $('soundBtn').addEventListener('click',e=>{muted=!muted;e.currentTarget.textContent=muted?'🔇':'🔊';e.currentTarget.setAttribute('aria-label',muted?'Pornește sunetele':'Oprește sunetele');});
  newGame();
})();
