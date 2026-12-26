/* Ocean of Wonders 3.0 engagement layer
   Adds a story quest, replayable sea-creature matching, and a daily challenge.
   Kept separate from the original Three.js game so existing gameplay remains intact. */
(function () {
  'use strict';
  const STORE = 'ahOceanV3';
  const LEGACY = 'ahOceanV2';
  const $ = id => document.getElementById(id);
  const state = load();
  let matchState = null;

  function load() {
    try { return Object.assign({ stars: [], dailyDate: '', dailyDone: false, matchesWon: 0, quizzesWon: 0 }, JSON.parse(localStorage.getItem(STORE) || '{}')); }
    catch (_) { return { stars: [], dailyDate: '', dailyDone: false, matchesWon: 0, quizzesWon: 0 }; }
  }
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (_) {} }
  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  }
  function reward(amount) {
    try {
      const old = JSON.parse(localStorage.getItem(LEGACY) || '{}');
      old.pearls = (Number(old.pearls) || 0) + amount;
      old.shells = (Number(old.shells) || 0) + Math.max(1, Math.floor(amount / 2));
      localStorage.setItem(LEGACY, JSON.stringify(old));
      if ($('pearls')) $('pearls').textContent = old.pearls;
      if ($('shells')) $('shells').textContent = old.shells;
      const level = $('levelName');
      if (level) level.textContent = old.pearls >= 30 ? 'Ocean Guardian · Level 3' : old.pearls >= 10 ? 'Reef Friend · Level 2' : 'New diver · Level 1';
    } catch (_) {}
    announce('You earned ' + amount + ' pearls! ✨');
  }
  function announce(message) {
    const banner = $('missionBanner');
    if (banner) banner.textContent = message;
    if ('speechSynthesis' in window) {
      try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(message); u.rate = .95; u.pitch = 1.12; speechSynthesis.speak(u); } catch (_) {}
    }
  }
  function open(title, html) {
    if (!$('modal') || !$('modalTitle') || !$('modalBody')) return;
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = html;
    $('modal').classList.remove('hidden');
  }
  function close() { if ($('modal')) $('modal').classList.add('hidden'); }
  function markStar(id, label) {
    if (!state.stars.includes(id)) state.stars.push(id);
    persist();
    reward(3);
    open('🌟 Adventure complete!', '<p><b>' + label + '</b></p><p>You helped restore the Magical Ocean Kingdom. You earned 3 pearls and a story star.</p><button class="primary" id="v3Done">Continue adventure</button>');
    $('v3Done').onclick = close;
  }
  function story() {
    const tasks = [
      ['match', 'Find the sea-creature pairs', 'Complete Sea Creature Match.'],
      ['quiz', 'Become an Ocean Expert', 'Answer all five questions in the Ocean Quiz.'],
      ['daily', 'Complete a daily ocean mission', 'Finish today’s special challenge.']
    ];
    open('📖 The Lost Pearls – Story Quest',
      '<p>The Ocean Guardian has lost three magical stars. Complete these adventures to restore the colours of the kingdom.</p>' +
      '<div class="v3-quest-list">' + tasks.map(t => '<div class="v3-quest"><span>' + (state.stars.includes(t[0]) ? '⭐' : '🔒') + '</span><div><b>' + t[1] + '</b><small>' + t[2] + '</small></div><strong>' + (state.stars.includes(t[0]) ? 'DONE' : 'TO DO') + '</strong></div>').join('') + '</div>' +
      '<p class="v3-progress-copy">' + state.stars.length + ' of 3 story stars collected.</p>' +
      (state.stars.length === 3 ? '<p>🏆 The Magical Ocean Kingdom is shining again. You are an Ocean Guardian!</p>' : '') +
      '<button class="primary" id="v3CloseStory">Back to ocean</button>');
    $('v3CloseStory').onclick = close;
  }
  function shuffle(a) { for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
  function seaMatch(isDaily) {
    const animals = [{e:'🐬',n:'Dolphin'},{e:'🐢',n:'Turtle'},{e:'🐙',n:'Octopus'}];
    const deck = shuffle(animals.flatMap((a,i)=>[{...a,k:i+'a'},{...a,k:i+'b'}]));
    matchState = { first:null, locked:false, found:[], deck, isDaily };
    renderMatch();
  }
  function renderMatch() {
    const m = matchState;
    open(m.isDaily ? '🌞 Daily Ocean Challenge' : '🧩 Sea Creature Match',
      '<p>Turn over two cards at a time and find all three matching sea creatures.</p><div class="v3-match-grid">' +
      m.deck.map((c,i)=>'<button class="v3-match-card" data-card="'+i+'" aria-label="Hidden sea creature">'+(m.found.includes(c.k)?c.e:'❔')+'</button>').join('') +
      '</div><p id="v3MatchStatus" aria-live="polite">'+m.found.length/2+' of 3 pairs found.</p>');
    document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>flip(Number(b.dataset.card)));
  }
  function flip(i) {
    const m=matchState, card=m.deck[i];
    if (!m || m.locked || m.found.includes(card.k) || (m.first && m.first.i===i)) return;
    const btn=document.querySelector('[data-card="'+i+'"]');
    if (!btn) return;
    btn.textContent=card.e; btn.classList.add('revealed');
    if (!m.first) { m.first={i,k:card.k}; return; }
    if (m.first.k[0]===card.k[0]) {
      m.found.push(m.first.k,card.k); m.first=null;
      if (m.found.length===6) {
        state.matchesWon++; if (!state.stars.includes('match')) state.stars.push('match');
        if (m.isDaily && state.dailyDate!==todayKey()) { state.dailyDate=todayKey();state.dailyDone=true;if(!state.stars.includes('daily'))state.stars.push('daily'); }
        persist(); reward(m.isDaily ? 5 : 3);
        open('🎉 Brilliant matching!', '<p>You found all three pairs. You are a Sea Creature Superstar!</p><p>'+(m.isDaily?'Today’s daily challenge is complete.':'Try the daily challenge for an extra reward!')+'</p><button class="primary" id="v3MatchDone">Wonderful!</button>');
        $('v3MatchDone').onclick=close;
      } else {
        $('v3MatchStatus').textContent=m.found.length/2+' of 3 pairs found. Great job!';
      }
    } else {
      m.locked=true;
      const first=document.querySelector('[data-card="'+m.first.i+'"]');
      setTimeout(()=>{ if(first)first.textContent='❔'; if(btn)btn.textContent='❔';m.first=null;m.locked=false; },750);
    }
  }
  const questions = [
    {q:'Which sea creature has eight arms?',a:['Octopus','Dolphin','Whale'],c:0,why:'An octopus has eight arms.'},
    {q:'Which animal breathes air through a blowhole?',a:['Crab','Dolphin','Clownfish'],c:1,why:'Dolphins are mammals and breathe air.'},
    {q:'What helps a sea turtle swim?',a:['Flippers','Wings','Paws'],c:0,why:'Strong flippers help sea turtles glide.'},
    {q:'What should we do with plastic rubbish?',a:['Leave it on the beach','Put it in a bin','Throw it into the sea'],c:1,why:'Putting rubbish in a bin helps protect ocean life.'},
    {q:'Where do clownfish often live?',a:['In sea anemones','In trees','In caves on land'],c:0,why:'Clownfish can live among sea anemone tentacles.'}
  ];
  function quiz() {
    let n=0, score=0;
    function show() {
      const q=questions[n];
      open('🧠 Ocean Quiz · '+(n+1)+' of 5','<p><b>'+q.q+'</b></p><div class="choice-grid">'+q.a.map((a,i)=>'<button class="choice" data-v3-answer="'+i+'">'+a+'</button>').join('')+'</div><p id="v3QuizFeedback" aria-live="polite">Choose your answer!</p>');
      document.querySelectorAll('[data-v3-answer]').forEach(b=>b.onclick=()=>{
        const ok=Number(b.dataset.v3Answer)===q.c;
        document.querySelectorAll('[data-v3-answer]').forEach(x=>x.disabled=true);
        b.classList.add(ok?'correct':'wrong'); if(ok)score++;
        $('v3QuizFeedback').textContent=(ok?'🌟 Correct! ':'Good try! ')+q.why;
        setTimeout(()=>{n++;if(n<questions.length)show();else{
          if(score===5){state.quizzesWon++;if(!state.stars.includes('quiz'))state.stars.push('quiz');persist();reward(4);}
          open('🌊 Quiz finished!', '<p>You answered <b>'+score+' out of 5</b> correctly.</p><p>'+(score===5?'Perfect score! You earned the Ocean Expert story star and 4 pearls.':'Keep exploring and try again to earn the Ocean Expert star.')+'</p><button class="primary" id="v3QuizDone">Continue</button>');
          $('v3QuizDone').onclick=close;
        }},850);
      });
    }
    show();
  }
  function daily() {
    if(state.dailyDate===todayKey() && state.dailyDone) {
      open('🌞 Daily challenge complete','<p>You have already completed today’s challenge. Come back another day for a new ocean mission!</p><button class="primary" id="v3DailyClose">Okay</button>');
      $('v3DailyClose').onclick=close; return;
    }
    seaMatch(true);
  }
  function addControls() {
    const toolbar=document.querySelector('.toolbar');
    if (!toolbar || $('v3StoryBtn')) return;
    const specs=[['v3StoryBtn','📖 Story Quest',story],['v3MatchBtn','🧩 Sea Match',()=>seaMatch(false)],['v3QuizBtn','🧠 Ocean Quiz',quiz],['v3DailyBtn','🌞 Daily Mission',daily]];
    specs.forEach(([id,label,fn])=>{const b=document.createElement('button');b.type='button';b.id=id;b.className='toolbtn';b.textContent=label;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fn();});toolbar.appendChild(b);});
    const style=document.createElement('style');
    style.textContent=`
      .v3-match-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}
      .v3-match-card{min-height:88px;border:2px solid #b9e7e3;border-radius:17px;background:linear-gradient(145deg,#e8fffb,#c7eff0);font-size:34px;cursor:pointer;box-shadow:0 4px 0 #8bc9c5}
      .v3-match-card.revealed{background:#fff4d3;border-color:#e7c36d}
      .v3-quest-list{display:grid;gap:9px;margin:14px 0}
      .v3-quest{display:flex;align-items:center;gap:10px;padding:11px;border-radius:14px;background:#edf9f7}
      .v3-quest>span{font-size:24px}.v3-quest div{flex:1}.v3-quest b,.v3-quest small{display:block}.v3-quest small{font-size:11px;color:#5b7180;margin-top:3px}.v3-quest strong{font-size:9px;color:#16866e}
      .v3-progress-copy{font-weight:800;color:#116b65}
      @media(max-width:560px){.v3-match-card{min-height:72px;font-size:29px}.toolbar .toolbtn{padding:9px 10px;font-size:10px}}
    `;
    document.head.appendChild(style);
  }
  function init() { addControls(); }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('pageshow',init);
})();
