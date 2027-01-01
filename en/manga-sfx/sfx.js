// 語をしぼりこむ（読み・英語・カタカナ・最初の字）
(() => {
  const $ = (i) => document.getElementById(i), W = [...document.querySelectorAll('.w')], S = [...document.querySelectorAll('.ch')], B = [...document.querySelectorAll('.ks button')];
  const q = $('q'); let k = '';
  const kata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 96));
  const norm = (s) => kata(s.normalize('NFKC').toLowerCase()).replace(/[^\p{L}\p{N}ー\s]/gu, ' ').trim();
  const data = W.map((w) => ' ' + norm(w.dataset.f));
  const draw = () => {
    const t = norm(q.value).split(/\s+/).filter(Boolean); let n = 0;
    // 英字は語の頭から、カタカナはどこでも
    W.forEach((w, i) => { const ok = (!k || w.dataset.c === k) && t.every((x) => data[i].includes(/^[a-z]/.test(x) ? ' ' + x : x)); w.hidden = !ok; if (ok) n++; });
    S.forEach((s) => { s.hidden = !s.querySelector('.w:not([hidden])'); });
    B.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    const on = k || t.length; $('n').textContent = on ? `Showing ${n} of ${W.length} words` : `Showing all ${W.length} words`; $('all').hidden = !on; $('none').hidden = n > 0;
  };
  q.addEventListener('input', draw);
  B.forEach((b) => b.addEventListener('click', () => { k = k === b.dataset.k ? '' : b.dataset.k; draw(); }));
  $('all').addEventListener('click', () => { k = ''; q.value = ''; draw(); q.focus(); });
  $('tool').hidden = false; draw();
})();
