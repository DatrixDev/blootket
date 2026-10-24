/* Study quiz helper: read visible question and options; Gemini on own origin. */
(()=>{const ID='bm-bshow',PID='bm-ai-panel';if(document.getElementById(ID))return;
const b=document.createElement('button');b.id=ID;b.textContent='👁';b.style.cssText='position:fixed;top:45%;right:12px;z-index:2147483646;background:#777;color:white;border:0;border-radius:50%;width:44px;height:44px;opacity:.75;font:22px system-ui';
const p=document.createElement('div');p.id=PID;p.style.cssText='display:none;position:fixed;top:52%;right:12px;width:min(340px,85vw);max-height:65vh;overflow:auto;z-index:2147483647;background:#fafafa;color:#222;border:1px solid #999;border-radius:12px;padding:12px;font:14px system-ui;box-shadow:0 3px 16px #0005';
const msg=document.createElement('div'),go=document.createElement('button');go.textContent='Mở Gemini để phân tích';go.style.cssText='padding:8px;background:#777;color:white;border:0;border-radius:7px;margin-top:8px';p.append(msg,go);
function read(){const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
const nodes=[...document.querySelectorAll('h1,h2,h3,[class*="question"],[class*="Question"],[class*="answer"],[class*="Answer"],button')].filter(visible);
const clean=e=>(e.innerText||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,400);
const lines=[...new Set(nodes.map(clean).filter(x=>x.length>1&&x.length<400))];
const question=lines.find(x=>x.endsWith('?'))||lines.find(x=>x.length>18)||'';
const choices=lines.filter(x=>x!==question&&x.length<160&&!/^(next|skip|submit|play|continue)$/i.test(x)).slice(0,8);
return {question,choices};}
b.onclick=()=>{p.style.display=p.style.display==='none'?'block':'none';if(p.style.display==='none')return;const data=read();msg.textContent=data.question?'Câu hỏi: '+data.question+'\nLựa chọn: '+data.choices.join(' | '):'Chưa tìm được câu hỏi dạng chữ trên màn hình.';go.onclick=()=>{if(!data.question)return;const url='https://blootket.vercel.app/?q='+encodeURIComponent(data.question)+'&c='+encodeURIComponent(data.choices.join('\n'));window.open(url,'_blank','noopener')}};document.body.append(b,p)})();