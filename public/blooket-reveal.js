/* Blooket Study Helper — user-provided answer bank only */
(() => {
  const ID = 'bm-bshow', PANEL = 'bm-study-panel', STORE = 'bm-study-bank-v1';
  if (document.getElementById(ID)) return;
  const css = document.createElement('style');
  css.textContent = `
#bm-bshow{position:fixed;top:50%;right:18px;transform:translateY(-50%);width:42px;height:42px;border:0;border-radius:50%;background:#777;color:#eee;opacity:.7;z-index:2147483646;cursor:pointer;font:20px sans-serif;box-shadow:0 2px 8px #0003;touch-action:none}
#bm-bshow:hover,#bm-bshow:focus-visible{opacity:1}
#bm-study-panel{position:fixed;right:18px;top:calc(50% + 32px);z-index:2147483647;width:min(350px,calc(100vw - 36px));max-height:65vh;overflow:auto;background:#f8f8f8;color:#222;border:1px solid #aaa;border-radius:12px;padding:14px;box-shadow:0 8px 24px #0004;font:14px/1.5 system-ui,sans-serif}
#bm-study-panel *{box-sizing:border-box}#bm-study-panel textarea,#bm-study-panel input{width:100%;margin:6px 0;padding:8px;border:1px solid #aaa;border-radius:6px;background:white;color:#222;font:inherit}
#bm-study-panel textarea{min-height:110px;resize:vertical}#bm-study-panel button{padding:7px 10px;margin:3px;border:1px solid #888;border-radius:6px;background:#eee;color:#222;cursor:pointer}
#bm-study-panel .bm-entry{padding:8px 0;border-bottom:1px solid #ddd;overflow-wrap:anywhere}#bm-study-panel .bm-answer{font-weight:700;color:#226644}
`;
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.id = ID; btn.type = 'button'; btn.textContent = '👁'; btn.title = 'Mở bảng ôn tập'; btn.setAttribute('aria-label','Mở bảng ôn tập');
  const panel = document.createElement('section');
  panel.id = PANEL; panel.hidden = true;
  panel.setAttribute('aria-label','Bảng đáp án ôn tập');
  panel.innerHTML = '<strong>Bảng ôn tập</strong><p>Nhập câu hỏi và đáp án của bạn, mỗi dòng theo mẫu: Câu hỏi | Đáp án</p><textarea aria-label="Bộ câu hỏi" placeholder="Thủ đô Việt Nam? | Hà Nội"></textarea><div><button type="button" data-action="save">Lưu</button><button type="button" data-action="close">Đóng</button></div><input aria-label="Tìm câu hỏi" placeholder="Tìm câu hỏi..."><div data-results></div>';
  const textarea = panel.querySelector('textarea'), search = panel.querySelector('input'), results = panel.querySelector('[data-results]');
  try { textarea.value = localStorage.getItem(STORE) || ''; } catch (_) {}
  function render() {
    results.replaceChildren();
    const q = search.value.trim().toLocaleLowerCase();
    const rows = textarea.value.split(/\r?\n/).map(line => {
      const p = line.indexOf('|'); return p < 0 ? null : [line.slice(0,p).trim(),line.slice(p+1).trim()];
    }).filter(x => x && x[0] && x[1] && (!q || x[0].toLocaleLowerCase().includes(q))).slice(0,100);
    if (!rows.length) { results.textContent = 'Không có câu hỏi phù hợp.'; return; }
    rows.forEach(([question,answer]) => {
      const item = document.createElement('div'); item.className='bm-entry';
      const title=document.createElement('div'); title.textContent=question;
      const ans=document.createElement('div'); ans.className='bm-answer'; ans.textContent=answer;
      item.append(title,ans); results.appendChild(item);
    });
  }
  btn.addEventListener('click', () => { panel.hidden = !panel.hidden; if (!panel.hidden) render(); });
  panel.addEventListener('click', e => {
    const action=e.target.dataset.action;
    if (action==='close') panel.hidden=true;
    if (action==='save') {
      try { localStorage.setItem(STORE,textarea.value); alert('Đã lưu bộ câu hỏi trên trình duyệt này.'); }
      catch (_) { alert('Không thể lưu trên trình duyệt này.'); }
      render();
    }
  });
  search.addEventListener('input',render);
  document.body.append(btn,panel);
})();