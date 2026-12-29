// 示範表單：只在畫面上顯示，不傳送也不保存個人資料
const $ = id => document.getElementById(id);
const WAYS = { phone: ['電話號碼', 'tel'], email: ['Email', 'email'], line: ['LINE ID', 'text'] };
let mine = null;
try { mine = JSON.parse(sessionStorage.getItem('fictional-interior-result')); } catch (e) {}
if (mine && mine.verdict) {
  $('mine').hidden = false; $('noResult').hidden = true;
  $('mSummary').textContent = mine.summary; $('mVerdict').textContent = mine.verdict; $('mMoney').textContent = `示範預算：${mine.money}`;
  $('kind').value = String(mine.kind);
} else mine = null;
$('place').onchange = () => { $('far').hidden = $('place').value !== '其他縣市'; };
const way = () => document.querySelector('[name=way]:checked').value;
document.querySelectorAll('[name=way]').forEach(r => { r.onchange = () => {
  $('reachLabel').textContent = WAYS[way()][0]; $('reach').type = WAYS[way()][1]; $('reach').value = ''; mark('reach', '');
}; });
function mark(id, msg) {
  $(id + '-e').textContent = msg;
  if (msg) { $(id).setAttribute('aria-invalid', 'true'); $(id).setAttribute('aria-describedby', id + '-e'); }
  else { $(id).removeAttribute('aria-invalid'); $(id).removeAttribute('aria-describedby'); }
}
function check() {
  const v = $('reach').value.trim(), w = way(), bad = {};
  if (!$('name').value.trim()) bad.name = '請填一個稱呼，寫暱稱也可以。';
  if (!v) bad.reach = `請填${w === 'phone' ? '電話號碼' : w === 'email' ? ' Email' : ' LINE ID'}。`;
  else if (w === 'phone' && !/^[+\d][\d\s()#-]{6,}$/.test(v)) bad.reach = '電話號碼看起來不完整，請再確認一次。';
  else if (w === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) bad.reach = 'Email 格式不對，例如 name@example.com。';
  if ($('kind').value === '') bad.kind = '請選一種最接近的空間。';
  if (!$('place').value) bad.place = '請選一個縣市。';
  ['name', 'reach', 'kind', 'place'].forEach(id => mark(id, bad[id] || ''));
  return Object.keys(bad);
}
$('form').onsubmit = e => {
  e.preventDefault();
  const bad = check();
  $('formError').textContent = bad.length ? `還有 ${bad.length} 個地方要補。` : '';
  if (bad.length) { $(bad[0]).focus(); return; }
  const rows = [['稱呼', $('name').value.trim()], [WAYS[way()][0], $('reach').value.trim()], ['空間種類', $('kind').selectedOptions[0].text], ['縣市', $('place').value], ['方便聯絡', $('when').value]];
  if ($('say').value.trim()) rows.push(['想說的事', $('say').value.trim()]);
  if (mine) rows.push(['評估結果', `${mine.summary}。${mine.verdict}，示範預算${mine.money}`]);
  $('sent').replaceChildren(...rows.map(([a, b]) => {
    const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd');
    t.textContent = a; v.textContent = b; d.append(t, v); return d;
  }));
  $('doneTitle').textContent = '預約流程完成了（示範）';
  $('intro').hidden = $('booking').hidden = true; $('done').hidden = false;
  scrollTo(0, 0); $('doneTitle').focus({ preventScroll: true });
};
$('again').onclick = () => {
  $('form').reset(); $('far').hidden = true; $('reachLabel').textContent = WAYS.phone[0]; $('reach').type = 'tel';
  if (mine) $('kind').value = String(mine.kind);
  $('sent').replaceChildren(); $('done').hidden = true; $('intro').hidden = $('booking').hidden = false; scrollTo(0, 0); $('name').focus({ preventScroll: true });
};
