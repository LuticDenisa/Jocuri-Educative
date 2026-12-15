(() => {
  const teams = ['blue', 'pink'];
  const scores = { blue: 0, pink: 0 };
  const rounds = {};
  let muted = false, toastTimer;
  const $ = id => document.getElementById(id);
  const words = [
    { name:'măr', letter:'M', col:0, row:0 }, { name:'minge', letter:'M', col:1, row:0 }, { name:'masă', letter:'M', col:2, row:0 },
    { name:'soare', letter:'S', col:3, row:0 }, { name:'pisică', letter:'P', col:0, row:1 }, { name:'pește', letter:'P', col:1, row:1 },
    { name:'rac', letter:'R', col:2, row:1 }, { name:'roată', letter:'R', col:3, row:1 }, { name:'cană', letter:'C', col:0, row:2 },
    { name:'casă', letter:'C', col:1, row:2 }, { name:'sac', letter:'S', col:2, row:2 }, { name:'urs', letter:'U', col:3, row:2 }
  ];
  const playableLetters = ['M','S','P','R','C'];

  function shuffle(list) {
    const result = [...list];
    for (let i=result.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; }
    return result;
  }
  function makeRound(team) {
    let letters = playableLetters.filter(x => x !== rounds[team]?.letter);
    const letter = letters[Math.floor(Math.random()*letters.length)];
    const matches = shuffle(words.filter(w => w.letter === letter)).slice(0,2);
    const distractors = shuffle(words.filter(w => w.letter !== letter)).slice(0,2);
    rounds[team] = { letter, choices: shuffle([...matches,...distractors]), remaining: 2, locked: false };
    render(team);
  }
  function render(team) {
    const data = rounds[team], root = $(`round-${team}`);
    root.innerHTML = `<div class="prompt"><span class="letter-bubble">${data.letter}</span><span class="prompt-copy"><span>Găsește imaginile care încep<br>cu sunetul acesta</span><button class="listen" type="button" aria-label="Ascultă sunetul ${data.letter}">🔊 <span>Ascultă sunetul</span></button></span></div><div class="choices"></div>`;
    root.querySelector('.listen').addEventListener('click',()=>saySound(data.letter));
    const choices = root.querySelector('.choices');
    data.choices.forEach(item => {
      const card = document.createElement('button');
      card.type='button'; card.className='choice'; card.setAttribute('aria-label',`${item.name}, începe cu ${item.letter}`);
      card.innerHTML=`<span class="sprite" style="background-position:${item.col*100/3}% ${item.row*100/2}%"></span><span class="word">${item.name}</span>`;
      card.addEventListener('click',()=>choose(team,item,card));
      choices.appendChild(card);
    });
  }
  function showToast(message, good) {
    const el=$('toast');el.textContent=message;el.style.color=good?'#4e9b51':'#c46b57';el.classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),900);
  }
  function playSound(good) {
    if(muted)return;
    try { const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=good?720:240;g.gain.setValueAtTime(.07,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.2);o.start();o.stop(c.currentTime+.2); } catch {}
  }
  function saySound(letter) {
    if(!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)){
      showToast('Vocea nu este disponibilă în acest browser.',false);return;
    }
    const examples={M:{sound:'Mmm',word:'măr'},S:{sound:'Ssss',word:'soare'},P:{sound:'P',word:'pește'},R:{sound:'Rrr',word:'rac'},C:{sound:'K',word:'cană'}};
    const example=examples[letter];
    const utterance=new SpeechSynthesisUtterance(`${example.sound}. ${example.word} începe cu sunetul ${example.sound}.`);
    utterance.lang='ro-RO';utterance.rate=.78;utterance.pitch=1.08;
    const roVoice=speechSynthesis.getVoices().find(voice=>voice.lang.toLowerCase().startsWith('ro'));
    if(roVoice)utterance.voice=roVoice;
    speechSynthesis.cancel();speechSynthesis.speak(utterance);
  }
  function choose(team,item,card) {
    const data=rounds[team];if(data.locked||card.classList.contains('found'))return;
    if(item.letter!==data.letter){
      playSound(false);card.classList.remove('wrong');void card.offsetWidth;card.classList.add('wrong');
      showToast('Mai ascultă primul sunet! 👂',false);return;
    }
    playSound(true);card.classList.add('found');card.disabled=true;data.remaining--;
    scores[team]++;$(`score-${team}`).textContent=scores[team];
    showToast(team==='blue'?'Bravo, echipa albastră! ⭐':'Bravo, echipa roz! ⭐',true);
    if(data.remaining===0){data.locked=true;setTimeout(()=>makeRound(team),800);}
  }
  function newGame(){teams.forEach(team=>{scores[team]=0;$(`score-${team}`).textContent='0';rounds[team]=null;makeRound(team);});}
  $('newGame').addEventListener('click',()=>{newGame();showToast('Joc nou! 🌼',true);});
  $('soundBtn').addEventListener('click',e=>{muted=!muted;e.currentTarget.textContent=muted?'🔇':'🔊';e.currentTarget.setAttribute('aria-label',muted?'Pornește sunetele':'Oprește sunetele');});
  newGame();
})();
