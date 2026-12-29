// 搜尋常見問題：找到的會自動打開
const input = document.getElementById('find'), found = document.getElementById('found');
const groups = [...document.querySelectorAll('.qa')];
input.oninput = () => {
  const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  groups.forEach(g => {
    let any = false;
    g.querySelectorAll('details').forEach(d => {
      const hit = words.every(w => d.textContent.toLowerCase().includes(w));
      d.hidden = !hit; d.open = hit && words.length > 0;
      if (hit) { any = true; count++; }
    });
    g.hidden = !any;
  });
  found.textContent = !words.length ? '' : count ? `找到 ${count} 個相關的問題` : '沒有找到，換個說法試試，或直接預約諮詢。';
};
