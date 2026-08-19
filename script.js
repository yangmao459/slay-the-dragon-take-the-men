
const app = document.getElementById('app');

const roleById = Object.fromEntries(DATA.roles.map(r => [r.id, r]));
const placeById = Object.fromEntries(DATA.places.map(p => [p.id, p]));
const OPPOSITE = Object.fromEntries(Object.entries(DATA.traits).map(([k,v]) => [k, v.opposite]));

const state = {
  step: 'intro',
  queenIntent: null,
  dragonDecision: null,
  routeStage: 1,
  chosenPlaces: [],
  currentPlaceId: null,
  currentQuestionIndex: 0,
  scores: Object.fromEntries(Object.keys(DATA.traits).map(k => [k, 50])),
  answers: [],
};

function clamp(n){ return Math.max(0, Math.min(100, n)); }
function resetGame(){
  state.step = 'intro';
  state.queenIntent = null;
  state.dragonDecision = null;
  state.routeStage = 1;
  state.chosenPlaces = [];
  state.currentPlaceId = null;
  state.currentQuestionIndex = 0;
  state.answers = [];
  for (const k of Object.keys(state.scores)) state.scores[k] = 50;
  render();
}

function applyEffects(effects){
  effects.forEach(({trait, value}) => {
    const opp = OPPOSITE[trait];
    state.scores[trait] = clamp(state.scores[trait] + value);
    state.scores[opp] = clamp(state.scores[opp] - value);
  });
}
function escapeHtml(str){
  return str.replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

function renderBook(inner){
  app.innerHTML = `<div class="book"><div class="page">${inner}</div></div>`;
}

function renderIntro(){
  renderBook(`
    <h1 class="title">📜 屠龙勇者</h1>
    <p class="subtitle">古书风 · 带男人回家版</p>

    <div class="scroll-note">
      王国最厉害的勇者，就是你。👑<br>
      国王被恶龙抓走，王后请你前去屠龙救人。<br>
      路上有五个地点，其中前两阶段各二选一，最后固定进入龙城堡。<br>
      你的每一次选择都会改变八项性格指标，也会决定哪些男人愿意跟你走。<br>
      <br>
      这不是正经屠龙模拟器，这是<strong>古书味很重的男人收集游戏</strong>。🌝
    </div>

    <div class="section-title">🧭 规则速览</div>
    <div class="scroll-note">
      1. 先决定你是真心帮王后，还是阳奉阴违。<br>
      2. 第一阶段二选一：边境贸易镇 / 翡翠雨林。<br>
      3. 第二阶段二选一：银矿城 / 白蔷薇行宫。<br>
      4. 最后固定进入龙城堡，并决定杀不杀龙。<br>
      5. 武力低于 50 却执意杀龙，会触发天使结局分支。😇
    </div>

    <div class="btn-row">
      <button class="btn btn-main" id="start-btn">📖 翻开古书</button>
    </div>
  `);
  document.getElementById('start-btn').onclick = () => {
    state.step = 'queenChoice';
    render();
  };
}

function renderQueenChoice(){
  renderBook(`
    <h1 class="title">👑 王后的委托</h1>
    <div class="scroll-note">
      王后握着你的手，语气诚恳：<br>
      “勇者，请你去龙城堡救回国王。只要你愿意，我绝不会亏待你。”<br><br>
      你答应了。至于你心里到底怎么想——那就是另一回事了。🤫
    </div>
    <div class="section-title">你打算怎么做？</div>
    <div class="grid route-grid">
      <div class="card">
        <div class="tag">正线</div>
        <h3>🫡 真心帮王后</h3>
        <p>你就是来认真救人、认真屠龙、认真交差的。</p>
        <button class="btn btn-main choose-intent" data-intent="help">就这么干</button>
      </div>
      <div class="card">
        <div class="tag">野心线</div>
        <h3>🗡️ 阳奉阴违</h3>
        <p>表面答应办事，实际顺手攒人、攒势、攒王位。</p>
        <button class="btn btn-alt choose-intent" data-intent="betray">我有自己的想法</button>
      </div>
    </div>
  `);
  document.querySelectorAll('.choose-intent').forEach(btn => {
    btn.onclick = () => {
      state.queenIntent = btn.dataset.intent;
      state.step = 'routeChoice';
      state.routeStage = 1;
      render();
    };
  });
}

function renderRouteChoice(){
  const stage = state.routeStage;
  const choices = DATA.places.filter(p => p.stage === stage);
  const stageText = stage === 1 ? '第一阶段：先选你的第一站' : '第二阶段：再选下一站';
  renderBook(`
    <h1 class="title">🗺️ 路线选择</h1>
    <p class="subtitle">${stageText}</p>
    <div class="scroll-note">去了一个地方，就不能去同阶段另一个地方。想去哪里，由你决定。✨</div>
    <div class="grid route-grid" style="margin-top:14px;">
      ${choices.map(place => `
        <div class="card">
          <div class="tag">第 ${stage} 阶段</div>
          <h3>${place.emoji} ${place.name}</h3>
          <small>${place.subtitle}</small>
          <p>${place.description}</p>
          <div class="residents">
            ${place.men.map(id => `<span class="chip">${roleById[id].title}</span>`).join('')}
          </div>
          <div class="btn-row">
            <button class="btn btn-main choose-place" data-place="${place.id}">去这里</button>
          </div>
        </div>
      `).join('')}
    </div>
  `);
  document.querySelectorAll('.choose-place').forEach(btn => {
    btn.onclick = () => {
      state.currentPlaceId = btn.dataset.place;
      state.chosenPlaces.push(btn.dataset.place);
      state.currentQuestionIndex = 0;
      state.step = 'question';
      render();
    };
  });
}

function statsHtml(){
  return `
    <div class="stats-grid">
      ${DATA.pairs.map(([a,b]) => `
        <div class="pair-box">
          <div><strong>${DATA.traits[a].emoji} ${a}</strong> ↔ <strong>${DATA.traits[b].emoji} ${b}</strong></div>
          <div class="bar"><span style="width:${state.scores[a]}%"></span></div>
          <div class="small">${a} ${state.scores[a]} / ${b} ${state.scores[b]}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderQuestion(){
  const place = placeById[state.currentPlaceId];
  const q = place.questions[state.currentQuestionIndex];
  const globalQuestionCount = state.answers.length + 1;
  const totalQuestions = 21;
  renderBook(`
    <div class="topbar">
      <div class="progress">📖 第 ${globalQuestionCount} / ${totalQuestions} 题</div>
      <div class="tag">${place.emoji} ${place.name}</div>
    </div>
    <div class="route-banner">${place.subtitle}</div>

    <div class="section-title">❓ ${q.title}</div>
    <div class="question-text">${q.prompt}</div>
    <div class="option-list">
      ${q.options.map(opt => `
        <button class="option choose-option" data-key="${opt.key}">
          <strong>${opt.key}.</strong> ${escapeHtml(opt.text)}
        </button>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="section-title">📊 当前倾向</div>
    ${statsHtml()}
  `);

  document.querySelectorAll('.choose-option').forEach(btn => {
    btn.onclick = () => {
      const choice = q.options.find(opt => opt.key === btn.dataset.key);
      applyEffects(choice.effects || []);
      if (choice.dragonDecision) state.dragonDecision = choice.dragonDecision;
      state.answers.push({ placeId: place.id, questionId: q.id, choice: choice.key });
      state.currentQuestionIndex += 1;
      if (state.currentQuestionIndex >= place.questions.length) {
        if (place.stage === 1) {
          state.routeStage = 2;
          state.step = 'routeChoice';
        } else if (place.stage === 2) {
          state.currentPlaceId = 'castle';
          state.currentQuestionIndex = 0;
          state.step = 'question';
          state.chosenPlaces.push('castle');
        } else {
          state.step = 'result';
        }
      }
      render();
    };
  });
}

function qualifies(roleId){
  const role = roleById[roleId];
  if (!role.condition || role.condition.length < 2) return false;
  return state.scores[role.condition[0]] > 50 || state.scores[role.condition[1]] > 50;
}

function getEndingKey(){
  const strong = state.scores['武力'] >= 50;
  if (state.queenIntent === 'help' && state.dragonDecision === 'kill') return strong ? 'help_kill_strong' : 'help_kill_weak';
  if (state.queenIntent === 'help' && state.dragonDecision === 'spare') return strong ? 'help_spare_strong' : 'help_spare_weak';
  if (state.queenIntent === 'betray' && state.dragonDecision === 'kill') return strong ? 'betray_kill_strong' : 'betray_kill_weak';
  return strong ? 'betray_spare_strong' : 'betray_spare_weak';
}

function getCollectedRoleIds(){
  const regularVisitedIds = state.chosenPlaces.flatMap(pid => placeById[pid].men || []);
  let qualifiedVisited = [...new Set(regularVisitedIds.filter(id => qualifies(id)))];
  const allRegular = DATA.regularRoleIds.slice();
  const lowForceKill = state.dragonDecision === 'kill' && state.scores['武力'] < 50;

  let result = [];
  if (state.queenIntent === 'help' && state.dragonDecision === 'kill') {
    result = qualifiedVisited.filter(id => id !== 20);
    result.push(21);
    if (lowForceKill) result.push(22);
  } else if (state.queenIntent === 'help' && state.dragonDecision === 'spare') {
    result = qualifiedVisited.filter(id => id !== 20);
    result.push(20);
  } else if (state.queenIntent === 'betray' && state.dragonDecision === 'kill') {
    result = allRegular.filter(id => id !== 20);
    result.push(21);
    if (lowForceKill) result.push(22);
  } else if (state.queenIntent === 'betray' && state.dragonDecision === 'spare') {
    result = [...allRegular, 21];
  }
  return [...new Set(result)].sort((a,b)=>a-b);
}

function renderResult(){
  const ending = DATA.endings[getEndingKey()];
  const collectedIds = getCollectedRoleIds();
  const cards = collectedIds.map(id => roleById[id]);
  const visitedPlaceNames = state.chosenPlaces.map(pid => placeById[pid].name).join(' → ');
  renderBook(`
    <h1 class="title">🏮 结局揭晓</h1>
    <div class="route-banner"><strong>${ending.title}</strong><br><span class="small">${ending.tag}</span></div>

    <div class="section-title">📜 剧情回顾</div>
    <div class="scroll-note">${ending.summary}</div>

    <div class="section-title">🧭 你的路线</div>
    <div class="scroll-note">${visitedPlaceNames}</div>

    <div class="section-title">📊 你的最终指标</div>
    ${statsHtml()}

    <div class="section-title">💘 跟你走的男人（${cards.length}）</div>
    <div class="list">
      ${cards.map(role => `
        <div class="man-card">
          <div class="man-head">
            <h3>${role.id <= 20 ? `${role.id}号｜` : ''}${role.title}</h3>
            <span class="chip">${role.id === 21 ? '特殊结局' : role.id === 22 ? '特殊结局' : '可攻略'}</span>
          </div>
          <p><strong>性格：</strong>${role.personality}</p>
          <p><strong>为什么跟你走：</strong>${role.philosophy}</p>
        </div>
      `).join('')}
    </div>

    <p class="footer-note">注：真帮线里的“应该获得的男人”只会从你实际去过的地点里判定；阳奉阴违线里的“全部/所有男人”是男人集里的所有角色，所以规模会更大。🌚</p>

    <div class="btn-row">
      <button class="btn btn-main" id="restart-btn">🔁 再玩一次</button>
    </div>
  `);
  document.getElementById('restart-btn').onclick = resetGame;
}

function render(){
  switch(state.step){
    case 'intro': return renderIntro();
    case 'queenChoice': return renderQueenChoice();
    case 'routeChoice': return renderRouteChoice();
    case 'question': return renderQuestion();
    case 'result': return renderResult();
    default: return renderIntro();
  }
}

render();
