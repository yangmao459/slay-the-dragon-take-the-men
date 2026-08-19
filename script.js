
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
      国王被恶龙抓走，王后请你前去屠龙救人。<br><br>
      你收好剑，带上行李，从王都出发。至于这趟路最后会变成什么样——现在还没人知道。📖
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
        <h3>🫡 “放心，我会把国王带回来。”</h3>
        <p>既然答应了，就把这件事认真办完。</p>
        <button class="btn btn-main choose-intent" data-intent="help">这样回答</button>
      </div>
      <div class="card">
        <h3>🗡️ “当然，交给我吧。”</h3>
        <p>你笑着答应下来。至于以后怎么做，以后再说。</p>
        <button class="btn btn-alt choose-intent" data-intent="betray">这样回答</button>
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
    <div class="scroll-note">前方道路分成两边。你看了看地图，决定选一条继续走。✨</div>
    <div class="grid route-grid" style="margin-top:14px;">
      ${choices.map(place => `
        <div class="card">
          <h3>${place.emoji} ${place.name}</h3>
          <small>${place.subtitle}</small>
          <p>${place.description}</p>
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
          state.step = 'castleArrival';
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

function renderCastleArrival(){
  renderBook(`
    <h1 class="title">🐉 龙城堡</h1>
    <div class="scroll-note">
      你终于到了。<br><br>
      龙城堡比传闻里还要大，黑色城墙一直伸进云里。
      风从山谷里往上吹，门前安静得有点过分。<br><br>
      巨大的城门就在你面前。
    </div>
    <div class="btn-row">
      <button class="btn btn-main" id="push-door-btn">🚪 推开城门</button>
    </div>
  `);
  document.getElementById('push-door-btn').onclick = () => {
    state.step = 'question';
    render();
  };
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

    <div class="section-title">🔍 现在揭晓：你一路上其实在测什么</div>
    <div class="scroll-note">
      你的选择一直在悄悄改变四组双极指标：<strong>武力 ↔ 智力、仁爱 ↔ 果决、守序 ↔ 自由、谨慎 ↔ 冒险</strong>。<br>
      每个男人都有自己在意的两个指标；真帮王后的路线里，只有你实际去过的地点中的男人会参与判定，而且他的两个条件里只要有一个最终高于 50，他就愿意跟你走。<br>
      如果你一路阳奉阴违并成功夺权，“全部/所有男人”指的是整个男人集，不受你实际经过地点限制。👑
    </div>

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

    <p class="footer-note">📚 到这里，古书才把后台判定全告诉你。</p>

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
    case 'castleArrival': return renderCastleArrival();
    case 'result': return renderResult();
    default: return renderIntro();
  }
}

render();
