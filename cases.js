// 依空間種類篩選案例
const tabs = [...document.querySelectorAll('[data-show]')];
const cases = [...document.querySelectorAll('.case')];
function pick(v) {
  tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.show === v));
  cases.forEach(c => { c.hidden = v !== 'all' && c.dataset.kind !== v; });
}
tabs.forEach(t => { t.onclick = () => pick(t.dataset.show); });
