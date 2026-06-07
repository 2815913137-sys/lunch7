const state = {
  mode: null,
  filter: 'all',
  partnerIndex: 0,
  favorites: restaurants.filter(item => item.favorite).map(item => item.id),
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function showToast(text) {
  const toast = $('#toast');
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1900);
}

function goToPage(target) {
  $$('.page').forEach(page => page.classList.toggle('active', page.id === target));
  $$('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.target === target));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setMode(mode) {
  state.mode = mode;
  const isBuddy = mode === 'buddy';
  $('#sidebarMode').textContent = isBuddy ? '匹配午饭搭子' : '附近一人食';
  $('#sidebarHint').textContent = isBuddy
    ? '系统会同步推荐餐厅和午餐同行人，邀约成功后进入聊天确认。'
    : '系统只推荐适合自己吃的附近餐厅，不进入搭子匹配。';
  showToast(isBuddy ? '已选择：匹配午饭搭子' : '已选择：附近一人食');
  goToPage('taste');
}

function renderRestaurants() {
  const list = $('#restaurantList');
  const filtered = state.filter === 'all'
    ? restaurants
    : restaurants.filter(item => item.category === state.filter);

  list.innerHTML = filtered.map(item => {
    const isFav = state.favorites.includes(item.id);
    return `
      <article class="restaurant-card">
        <div>
          <p class="eyebrow">${item.sub}</p>
          <h3>${item.name}</h3>
          <p>${item.reason}</p>
          <div class="meta">
            <span>${item.distance}m</span>
            <span>步行 ${item.walk} 分钟</span>
            <span>评分 ${item.rating}</span>
            <span>人均 ¥${item.price}</span>
            ${item.tags.map(tag => `<span>${tag}</span>`).join('')}
          </div>
        </div>
        <div class="card-actions">
          <button class="small-btn light favorite-btn" data-id="${item.id}">${isFav ? '已收藏' : '收藏'}</button>
          <button class="small-btn send-restaurant" data-name="${item.name}">发送给搭子</button>
          <button class="small-btn go-checkin" data-name="${item.name}">前往门店</button>
        </div>
      </article>
    `;
  }).join('');

  $$('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(item => item !== id)
        : [...state.favorites, id];
      renderRestaurants();
      renderFavorites();
      showToast(state.favorites.includes(id) ? '已加入收藏餐厅' : '已取消收藏');
    });
  });

  $$('.send-restaurant').forEach(btn => btn.addEventListener('click', () => {
    goToPage('chat');
    addMessage(`我想把「${btn.dataset.name}」发给你看看，要不要试试？`, 'me');
  }));

  $$('.go-checkin').forEach(btn => btn.addEventListener('click', () => {
    goToPage('review');
    showToast(`已选择前往：${btn.dataset.name}`);
  }));
}

function renderPartner() {
  const partner = partners[state.partnerIndex % partners.length];
  $('#partnerCard').innerHTML = `
    <div class="partner-top">
      <div class="avatar">${partner.avatar}</div>
      <div>
        <p class="eyebrow">高匹配午餐同行卡</p>
        <h3>${partner.name} · ${partner.title}</h3>
        <p>今日想吃：${partner.want} · 午休 ${partner.time}</p>
      </div>
    </div>
    <div class="match-score" aria-label="匹配分 ${partner.score}"><div style="width:${partner.score}%"></div></div>
    <h2>${partner.score} 分匹配</h2>
    <p>${partner.reason}</p>
    <div class="meta">${partner.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
  `;
}

function renderFavorites() {
  const favoriteList = $('#favoriteList');
  const favorites = restaurants.filter(item => state.favorites.includes(item.id));
  favoriteList.innerHTML = favorites.length
    ? favorites.map(item => `<li>${item.name} · ${item.sub} · ${item.distance}m</li>`).join('')
    : '<li>还没有收藏餐厅</li>';
}

function addMessage(text, who = 'me') {
  const messages = $('#messages');
  const div = document.createElement('div');
  div.className = `message ${who}`;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function updateTasteSummary() {
  const selected = $$('.chip-group.multi .chip.selected').map(chip => chip.textContent.trim());
  const budget = $('#budgetSelect').value;
  const time = $('#timeSelect').value;
  const distance = $('#distanceSelect').value;
  $('#tasteSummaryTitle').textContent = `${selected.join(' / ') || '随机'} · ${budget}`;
  $('#tasteSummary').innerHTML = `
    <li>计划 ${time} 出发，优先推荐 ${distance} 内餐厅</li>
    <li>忌口备注：${$('#avoidInput').value || '暂无'}</li>
    <li>${state.mode === 'buddy' ? '搭子模式会同步匹配社交偏好、预算和时间' : '一人食模式会优先推荐出餐快、距离近的餐厅'}</li>
  `;
}

$$('[data-target]').forEach(btn => {
  btn.addEventListener('click', () => goToPage(btn.dataset.target));
});

$$('.mode-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

$$('.chip-group').forEach(group => {
  group.addEventListener('click', (event) => {
    if (!event.target.classList.contains('chip')) return;
    if (!group.classList.contains('multi')) {
      [...group.children].forEach(chip => chip.classList.remove('selected'));
    }
    event.target.classList.toggle('selected');
    updateTasteSummary();
  });
});

['budgetSelect', 'timeSelect', 'distanceSelect', 'avoidInput'].forEach(id => {
  $(`#${id}`).addEventListener('input', updateTasteSummary);
});

$('#generateBtn').addEventListener('click', () => {
  updateTasteSummary();
  renderRestaurants();
  if (state.mode === 'buddy') {
    renderPartner();
    goToPage('match');
  } else {
    goToPage('restaurants');
  }
});

$$('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    $$('.filter').forEach(item => item.classList.remove('active'));
    btn.classList.add('active');
    renderRestaurants();
  });
});

$$('.map-pin').forEach(pin => {
  pin.addEventListener('click', () => showToast(`地图点位：${pin.dataset.restaurant}`));
});

$('#shufflePartner').addEventListener('click', () => {
  state.partnerIndex += 1;
  renderPartner();
  showToast('已为你换一位午饭搭子');
});

$('#inviteBtn').addEventListener('click', () => {
  showToast('邀约已发送，对方接受后进入聊天确认');
  setTimeout(() => goToPage('chat'), 600);
});

$$('.quick').forEach(btn => {
  btn.addEventListener('click', () => addMessage(btn.textContent, 'me'));
});

$('#sendMsg').addEventListener('click', () => {
  const input = $('#chatInput');
  if (!input.value.trim()) return;
  addMessage(input.value.trim(), 'me');
  input.value = '';
});

$('#chatInput').addEventListener('keydown', event => {
  if (event.key === 'Enter') $('#sendMsg').click();
});

$('#confirmInvite').addEventListener('click', () => {
  $('#confirmStatus').textContent = '已确认 · 等待到店打卡';
  showToast('邀约确认成功');
});

$('#checkinBtn').addEventListener('click', () => {
  $('#checkBadge').textContent = '打卡成功';
  $('#checkBadge').style.background = 'var(--mint)';
  showToast('到店打卡成功，可以填写午餐评价');
});

$$('.stars').forEach(stars => {
  stars.addEventListener('click', event => {
    if (event.target.tagName !== 'BUTTON') return;
    [...stars.children].forEach((star, index) => {
      star.style.opacity = index <= [...stars.children].indexOf(event.target) ? '1' : '.28';
    });
  });
});

$('#submitReview').addEventListener('click', () => {
  showToast('评价已提交，偏好已沉淀到午饭人设');
  setTimeout(() => goToPage('home'), 600);
});

renderRestaurants();
renderPartner();
renderFavorites();
updateTasteSummary();
