/* Blooket Answer Revealer – version hosted on Vercel */
(function(){
  /* 1️⃣ STYLE – nút trôi nổi */
  if (document.getElementById('bm-blooket-reveal')) return; // tránh tạo lại
  const style=document.createElement('style');
  style.textContent = `
#bm-bshow{
  position:fixed;top:50%;right:24px;width:58px;height:58px;
  transform:translateY(-50%);
  border-radius:50%;background:linear-gradient(135deg,hsl(200,70%,55%),hsl(220,80%,60%));
  color:#fff;font-size:1.5rem;font-weight:600;border:none;cursor:pointer;
  z-index:9999;display:flex;align-items:center;justify-content:center;
  box-shadow:0 8px 20px rgba(0,0,0,.15);transition:transform .2s,box-shadow .2s;
}
#bm-bshow:hover{transform:scale(1.08);box-shadow:0 12px 28px rgba(0,0,0,.25);}
#bm-bshow:active{transform:scale(0.96);}
@media (prefers-color-scheme:dark){
  #bm-bshow{background:linear-gradient(135deg,hsl(210,65%,45%),hsl(230,70%,50%));}
}`;
  document.head.appendChild(style);

  /* 2️⃣ BUTTON */
  const btn=document.createElement('button');
  btn.id='bm-bshow';
  btn.title='Hiện / Ẩn đáp án';
  btn.innerHTML='👁️';
  btn.onclick=function(){
    const selectors = '[class*="answer"],[class*="feedback"],[class*="typingAnswerWrapper"],[class*="styles__answer"]';
    const elems = document.querySelectorAll(selectors);
    const anyHidden = [...elems].some(el=> {
      const cs = getComputedStyle(el);
      return cs.opacity==='0' || cs.visibility==='hidden';
    });
    elems.forEach(el=>{
      el.style.transition='opacity .3s';
      el.style.opacity = anyHidden ? '1' : '0';
      el.style.visibility = anyHidden ? 'visible' : 'hidden';
    });
    btn.innerHTML = anyHidden ? '🙈' : '👁️';
  };
  document.body.appendChild(btn);
})();
