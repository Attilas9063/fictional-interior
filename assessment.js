// 自我評估：所有金額都是示範數字，不是實際報價
const KINDS = [
  { name: '第一次買房', sub: '新成屋，想住得剛好', size: 20, rate: [6, 10] },
  { name: '老屋想翻新', sub: '住很久或剛買的中古屋', size: 30, rate: [10, 18] },
  { name: '大坪數住宅', sub: '想把質感做出來', size: 60, rate: [10, 20] },
  { name: '開店或辦公室', sub: '有營業或開幕的時間', size: 25, rate: [7, 15] }
];
const LEVELS = [
  { name: '簡單整理', sub: '油漆、換燈、添購家具', factor: 0.15 },
  { name: '局部改造', sub: '系統櫃、天花板、換地板', factor: 0.5 },
  { name: '全部重做', sub: '格局、水電、廚房、浴室一起來', factor: 1 }
];
// risk 2：一定要請專業看；risk 1：建議先問
const ISSUES = [
  [
    { name: '東西很多，怕收納不夠', risk: 1, title: '先算東西，再畫櫃子', tip: '把家裡的東西分類、量好尺寸，再決定櫃子要多大。先做櫃子，常常會做得太多或放不下。' },
    { name: '想拆牆或改隔間', risk: 2, title: '拆牆前先確認能不能拆', tip: '有些牆撐著整棟樓，不能拆。要請專業人員看圖面和現場，也要確認需不需要申請許可。' },
    { name: '插座、開關的位置不合用', risk: 2, title: '插座要在木工前決定', tip: '先想好家電和床頭的位置，再請合格的水電師傅移位，不要自己動電線。' }
  ],
  [
    { name: '有漏水或壁癌', risk: 2, title: '先找到水從哪裡來', tip: '只把牆面重新粉刷，問題通常會再回來。要先查漏水原因、做好防水，最後才談裝潢。' },
    { name: '電線很舊，或常常跳電', risk: 2, title: '用電安全排第一', tip: '請合格的水電師傅檢查電線和配電箱。在檢查之前，先不要同時使用多個耗電的電器。' },
    { name: '水有鏽色，或水壓很小', risk: 2, title: '水管可能需要更換', tip: '趁還沒貼磁磚、封天花板時一起處理，之後再換就要敲掉重做。' },
    { name: '想拆牆或改隔間', risk: 2, title: '拆牆前先確認能不能拆', tip: '有些牆撐著整棟樓，不能拆。要請專業人員看圖面和現場，也要確認需不需要申請許可。' }
  ],
  [
    { name: '喜歡的風格很多，難以統一', risk: 1, title: '先決定三種主要材質', tip: '整間用同一組材質和顏色串起來，再讓每個房間有一點變化，看起來才不會散。' },
    { name: '想用石材或訂製家具', risk: 1, title: '材料要看實品', tip: '螢幕上的顏色和現場不同。請要求看大片樣品，並先問清楚訂製需要的時間。' },
    { name: '想拆牆或改隔間', risk: 2, title: '拆牆前先確認能不能拆', tip: '有些牆撐著整棟樓，不能拆。要請專業人員看圖面和現場，也要確認需不需要申請許可。' }
  ],
  [
    { name: '會煮東西，需要排煙和排水', risk: 2, title: '簽約前先看排煙和排水', tip: '有些店面的位置很難接管線或排煙。最好在簽租約之前，就請專業人員看過現場。' },
    { name: '這裡以前不是店面', risk: 2, title: '先確認能不能在這裡營業', tip: '不是每個地址都能開店。請先向當地主管機關確認使用規定，再開始花錢裝修。' },
    { name: '開幕日期已經決定', risk: 1, title: '從開幕日往回排', tip: '留時間給驗收、進貨和試營運，不要把完工日排在開幕前一天。' },
    { name: '還沒有招牌或品牌風格', risk: 1, title: '先定品牌，再定空間', tip: '招牌、顏色和動線會互相影響，先有方向，空間才不用改兩次。' }
  ]
];
const BUDGETS = [
  { name: '50 萬以下', min: 0, max: 50 }, { name: '50 到 150 萬', min: 50, max: 150 },
  { name: '150 到 300 萬', min: 150, max: 300 }, { name: '300 萬以上', min: 300, max: Infinity },
  { name: '還沒想過' }
];
const TIMES = [{ name: '三個月內' }, { name: '半年內' }, { name: '一年內' }, { name: '還不急' }];

// 影響費用高低的原因：[變高, 變低]，順序同 KINDS
const MOVES = [
  [['櫃子做滿整面牆、尺寸特殊', '改動廚房或浴室的位置', '地板和牆面選用較貴的材料'], ['保留建商附的廚具和衛浴', '用尺寸固定的系統櫃', '天花板只做需要藏管線的地方']],
  [['水管和電線全部換新', '漏水範圍大，需要敲開才能修', '地面不平，要重新整平'], ['隔間不動，管線位置照舊', '還堪用的門窗和家具留下來', '分兩次做，先修再裝']],
  [['大面積使用石材', '家具全部訂製', '燈光、空調和窗簾做整合控制'], ['貴的材料只用在一面主牆', '固定的櫃子訂製，其他買現成', '不常用的房間先簡單處理']],
  [['需要排煙、排水或增加用電', '為了趕開幕，晚上和假日加班施工', '造型和招牌全部訂製'], ['找原本就是同類型店面的地點', '留下前一位租客還能用的設備', '先做客人看得到的地方']]
];
// 完成後的畫面：[案例代號, 案例條件, 圖片說明, 生活描述]，順序同 KINDS
const LIKE = [
  ['first-home', '20 坪，局部改造', '明亮的小客廳，有木頭斗櫃、大盆栽和米白單椅', '下班回到家，東西都有地方放。光從窗邊照進來，坐下就不想起身。'],
  ['old-house', '30 坪，全部重做', '陽光照進餐廳，窗邊有舊木長桌和老木門', '早上不用開燈，陽光就照到餐桌。舊桌子和老木門都留著，牆角不再潮濕。'],
  ['large-home', '60 坪，局部改造', '寬敞的客廳，深色石材電視牆和米色長沙發', '一家人各做各的事，還是看得到彼此。每個角落不太一樣，卻像同一個家。'],
  ['shop', '25 坪，全部重做', '小店的窗邊座位，深色小圓桌和編織椅面的木椅', '路過的人看見窗邊的位子，走進來坐下，就想多待一會兒。']
];
// 示範時程（週）：設計、備料、施工、驗收與試營運
const PLAN = [['設計、確認圖面', '訂材料、排師傅', '現場施工', '驗收、進貨、試營運'], [[2, 1, 2, 2], [4, 3, 6, 2], [6, 4, 10, 2]]];
const WEEKS = [12, 26, 52, null];

const $ = id => document.getElementById(id);
const fresh = () => ({ step: 0, kind: null, size: null, level: null, issues: [], none: false, budget: null, time: null });
let s = fresh();
const KEY = 'fictional-interior-assessment';
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
try { const old = JSON.parse(sessionStorage.getItem(KEY)); if (old && Number.isInteger(old.step)) s = Object.assign(fresh(), old); } catch (e) {}

// 從主頁帶著第一題的答案過來
const params = new URLSearchParams(location.search);
if (/^[0-3]$/.test(params.get('kind') || '')) {
  const kind = Number(params.get('kind'));
  s = Object.assign(fresh(), { kind, size: KINDS[kind].size, step: 1 });
  history.replaceState(null, '', location.pathname);
  save();
}

const radios = (key, list, two) => ({
  two,
  html: list.map((o, i) => `<label class="opt"><input type="radio" name="a" value="${i}" ${s[key] === i ? 'checked' : ''}><span><b>${o.name}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span></label>`).join(''),
  read() {
    const c = document.querySelector('[name=a]:checked');
    if (!c) return '請先選一個答案。';
    const v = Number(c.value);
    if (key === 'kind' && v !== s.kind) Object.assign(s, { size: KINDS[v].size, issues: [], none: false });
    s[key] = v;
  }
});
const STEPS = [
  { q: '你的空間是哪一種？', hint: '選最接近的就好。', make: () => radios('kind', KINDS, true) },
  { q: '大概有幾坪？', hint: '填室內實際使用的大小，不用很準。1 坪約 3.3 平方公尺。', make: () => ({
    html: `<div class="size"><input id="size" type="number" inputmode="numeric" min="1" max="200" value="${s.size}" aria-label="坪數"> 坪</div><input id="slide" type="range" min="1" max="200" value="${s.size}" aria-label="拖曳調整坪數">`,
    ready() { $('size').oninput = () => { $('slide').value = $('size').value; }; $('slide').oninput = () => { $('size').value = $('slide').value; }; },
    read() { const n = Math.round(Number($('size').value)); if (!(n >= 1 && n <= 200)) return '請填 1 到 200 之間的數字。'; s.size = n; }
  }) },
  { q: '你想改到什麼程度？', hint: '還不確定的話，選你最想要的樣子。', make: () => radios('level', LEVELS) },
  { q: '有沒有這些狀況？', hint: '可以選很多個。', make: () => ({
    html: ISSUES[s.kind].map((o, i) => `<label class="opt"><input type="checkbox" name="b" value="${i}" ${s.issues.includes(i) ? 'checked' : ''}><span><b>${o.name}</b></span></label>`).join('') +
      `<label class="opt"><input type="checkbox" id="none" ${s.none ? 'checked' : ''}><span><b>都沒有</b></span></label>`,
    ready() {
      const boxes = [...document.querySelectorAll('[name=b]')];
      $('none').onchange = () => { if ($('none').checked) boxes.forEach(b => { b.checked = false; }); };
      boxes.forEach(b => { b.onchange = () => { if (b.checked) $('none').checked = false; }; });
    },
    read() {
      s.issues = [...document.querySelectorAll('[name=b]:checked')].map(b => Number(b.value));
      s.none = $('none').checked;
      if (!s.issues.length && !s.none) return '請至少選一個，沒有的話就選「都沒有」。';
    }
  }) },
  { q: '你心裡的預算大概多少？', hint: '用來比對你想做的範圍，沒想過也沒關係。', make: () => radios('budget', BUDGETS, true) },
  { q: '希望什麼時候完成？', hint: '包含設計和施工的時間。', make: () => radios('time', TIMES, true) }
];

let current;
function wall(n) {
  $('wall').innerHTML = STEPS.map((_, i) => {
    const done = i < n, now = i === n, c = now ? '#8f5a34' : '#3a2c22';
    return `<svg width="42" height="42" viewBox="0 0 42 42">${done || now
      ? `<path d="M3 3A38 38 0 0 1 41 41H3Z" fill="${now ? '#e6c096' : 'none'}" fill-opacity=".6" stroke="${c}" stroke-width="1.3"/><path d="M3 2V42" stroke="${c}" stroke-width="5"/>`
      : '<path d="M0 39.5H42" stroke="#b99b7c" stroke-width="5"/>'}</svg><i></i>`;
  }).join('');
}
function scene() {
  const imgs = [...document.querySelectorAll('.scene img')], k = s.kind === null || s.step >= STEPS.length ? 4 : s.kind;
  imgs.forEach((img, i) => img.classList.toggle('on', i === k));
}
function show(focus) {
  save(); scene();
  const end = s.step >= STEPS.length;
  $('quiz').hidden = end; $('result').hidden = !end;
  document.querySelector('.assess').classList.toggle('showing-result', end);
  if (end) result();
  else {
    const st = STEPS[s.step];
    current = st.make();
    $('count').textContent = `第 ${s.step + 1} 題，共 ${STEPS.length} 題`;
    $('question').textContent = st.q; $('hint').textContent = st.hint;
    $('answers').className = current.two ? 'two' : ''; $('answers').innerHTML = current.html;
    $('error').textContent = '';
    $('next').textContent = s.step === STEPS.length - 1 ? '看結果' : '下一題';
    $('back').hidden = s.step === 0;
    wall(s.step);
    if (current.ready) current.ready();
    if (s.step === 0) document.querySelectorAll('[name=a]').forEach(r => { r.onchange = () => {
      document.querySelectorAll('.scene img').forEach((img, i) => img.classList.toggle('on', i === Number(r.value)));
    }; });
  }
  if (focus) { scrollTo(0, 0); $(end ? 'verdict' : 'question').focus({ preventScroll: true }); }
}
$('quiz').onsubmit = e => {
  e.preventDefault();
  const problem = current.read();
  if (problem) { $('error').textContent = problem; return; }
  s.step++; show(true);
};
$('back').onclick = () => { s.step--; show(true); };
$('edit').onclick = () => { s.step = 0; show(true); };
$('restart').onclick = () => { s = fresh(); $('opening').value = ''; try { sessionStorage.removeItem('fictional-interior-result'); } catch (e) {} show(true); };

let text = '';
function result() {
  const kind = KINDS[s.kind], level = LEVELS[s.level], picked = s.issues.map(i => ISSUES[s.kind][i]);
  const risk = Math.max(0, ...picked.map(p => p.risk));
  const grade = risk === 2 || s.level === 2 ? 2 : risk === 1 || s.level === 1 ? 1 : 0;
  const work = kind.rate.map(r => r * level.factor * s.size);
  const pro = grade > 0, design = pro ? s.size * 0.7 : 0;
  const watch = work.map(w => pro ? w * 0.08 : 0);
  const total = work.map((w, i) => Math.round(w + design + watch[i]));
  const span = (a, b) => { a = Math.round(a); b = Math.round(b); return a === b ? `約 ${a} 萬` : `${a}～${b} 萬`; };

  $('summary').textContent = `${kind.name}，${s.size} 坪，${level.name}，${TIMES[s.time].name}`;
  $('verdict').textContent = ['這次可以自己處理', '建議先問過專業的人', '建議請專業到現場看'][grade];
  $('reason').textContent = [
    '你的範圍單純，也沒有看不見的風險。找到可靠的師傅就能開始，不一定需要設計公司。',
    '你的狀況不算複雜，但有些決定做了就不好改。先花一點時間討論，可以少走冤枉路。',
    risk === 2 ? '你選到的狀況牽涉到安全、管線或法規，只看照片無法判斷，要到現場檢查才準。' : '全部重做會同時動到很多工程，順序錯了就要重來，需要有人整體規劃。'
  ][grade];

  $('money').textContent = `約 ${total[0]}～${total[1]} 萬`;
  const parts = [['工程費', span(...work)]];
  if (pro) parts.push(['設計費（每坪 7,000 元）', span(design, design)], ['監工費（工程費的 8%）', span(...watch)]);
  $('parts').innerHTML = parts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  const b = BUDGETS[s.budget];
  const compare = b.max === undefined ? '先用這個範圍當起點，再決定你願意花多少。'
    : b.max < total[0] ? '你的預算比估計低。可以先縮小範圍，或分兩次做。'
    : b.min > total[1] ? '你的預算有餘裕，不用全部花完，先留一部分。'
    : '你的預算和估計範圍有重疊，記得留一成當預備金。';
  $('compare').textContent = compare + (risk === 2 && s.level < 2 ? '另外，這裡還沒算進檢查和修復的費用。' : '');

  const [id, size, alt, life] = LIKE[s.kind];
  $('likeImg').src = `images/${id}.jpg`; $('likeImg').alt = alt;
  $('likeText').textContent = life;
  $('likeCase').textContent = `同類型的示意案例：${kind.name}，${size}`;
  $('likeLink').href = `cases.html#${id}`;

  const notes = picked.map(p => [p.title, p.tip]);
  if (s.time === 0 && s.level > 0 && s.kind !== 3) notes.push(['三個月可能太趕', '設計、備料和施工都要時間。先決定哪些一定要做，其他的可以晚點再補。']);
  if (s.level === 2 && !picked.length) notes.push(['看不見的先做', '水電、防水要排在地板和油漆前面，順序對了才不用重來。']);
  if (notes.length < 2) notes.push(['每筆錢都寫下來', '請師傅把項目、材料和數量寫進估價單，之後要加做，也先寫清楚再動工。']);
  if (notes.length < 2) notes.push(['先住幾天再決定', '早上和晚上的光線不一樣，住過才知道哪裡真的需要改。']);
  $('notes').innerHTML = notes.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('');

  const hard = picked.filter(p => p.risk === 2).map(p => p.name);
  $('lean').textContent = hard.length ? `你選了「${hard.join('」「')}」，費用比較可能靠近高的那一邊。`
    : picked.length ? '你沒有選到一定要修的問題，高低主要看材料和訂製的多少。'
    : '你沒有特別的狀況，費用比較可能落在中間或偏低，主要看選什麼材料。';
  const list = a => a.map(t => `<li>${t}</li>`).join('');
  $('up').innerHTML = list(MOVES[s.kind][0]); $('down').innerHTML = list(MOVES[s.kind][1]);
  $('planBox').hidden = s.kind !== 3;
  if (s.kind === 3) plan();

  $('afterTitle').textContent = grade ? '諮詢前可以先準備' : '你可以這樣開始';
  const steps = grade
    ? ['拍下每個空間，還有你擔心的地方。', '找出平面圖，沒有的話手畫一張也可以。', '寫下三件一定要做到的事。']
    : ['列出要買和要做的項目。', '找兩到三位師傅估價，比較寫得清不清楚。', '從一個房間開始，滿意再做下一間。'];
  $('steps').innerHTML = steps.map(t => `<li>${t}</li>`).join('');
  $('copied').textContent = '';
  $('book').hidden = grade === 0; $('learn').hidden = grade > 0;
  try { sessionStorage.setItem('fictional-interior-result', JSON.stringify({ kind: s.kind, summary: $('summary').textContent, verdict: $('verdict').textContent, money: $('money').textContent })); } catch (e) {}
  text = [`【虛構室內設計 自我評估】`, $('summary').textContent, $('verdict').textContent, `大概預算：${$('money').textContent}（示範金額，非實際報價）`, ...notes.map(([t, d]) => `・${t}：${d}`)].join('\n');
}
// 開店專用：從開幕日往回排
function plan() {
  const weeks = PLAN[1][s.level], total = weeks.reduce((a, b) => a + b, 0), have = WEEKS[s.time];
  let say = `照這個範圍，最晚要在開幕前 ${total} 週開始。`;
  if (have !== null) say += have < total ? `你希望${TIMES[s.time].name}完成，大約只有 ${have} 週，還差 ${total - have} 週。可以縮小範圍，或把開幕日往後移。`
    : `你希望${TIMES[s.time].name}完成，大約有 ${have} 週，時間夠，早點開始會更從容。`;
  const v = $('opening').value.split('-').map(Number);
  let open = v.length === 3 && v[0] > 2000 ? new Date(v[0], v[1] - 1, v[2]) : null;
  const back = n => new Date(open.getFullYear(), open.getMonth(), open.getDate() - n * 7);
  const day = d => `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  if (open) {
    const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), start = back(total);
    say = open <= today ? '這個日期已經過了，請重新填一個開幕日。'
      : start < today ? `照這個範圍要從 ${day(start)} 開始，已經來不及了。可以縮小範圍，或把開幕日往後移。`
      : `最晚要從 ${day(start)} 開始設計，才趕得上開幕。`;
  }
  $('planSay').textContent = say;
  if (open && open <= new Date()) open = null;
  let left = total, past = 0;
  $('plan').innerHTML = weeks.map((w, i) => {
    const label = open ? `${day(back(left))}開始` : `開幕前 ${left} 週開始`;
    const row = `<li><b>${PLAN[0][i]}</b><span>${label}，約 ${w} 週</span><i aria-hidden="true"><u style="margin-left:${past / total * 100}%;width:${w / total * 100}%"></u></i></li>`;
    left -= w; past += w; return row;
  }).join('') + `<li class="open"><b>開幕</b><span>${open ? day(open) : '你決定的日子'}</span></li>`;
}
$('opening').onchange = plan;
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(text); $('copied').textContent = '已複製，可以貼到備忘錄或傳給家人。'; }
  catch (e) { $('copied').textContent = '這個瀏覽器無法自動複製，請改用截圖保存。'; }
};
show(false);
