export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','https://blootket.vercel.app');
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  const key=process.env.GEMINI_API_KEY;
  if(!key)return res.status(503).json({error:'Configure GEMINI_API_KEY in Vercel'});
  const {question,choices,image}=req.body||{};
  if(typeof question!=='string'||!question.trim()||question.length>3000||!Array.isArray(choices)||choices.length>8||choices.some(x=>typeof x!=='string'||x.length>500))return res.status(400).json({error:'Invalid question or choices'});
  const parts=[{text:'This is a practice quiz. Give the best answer and a brief explanation in Vietnamese. If uncertain, say so. Question: '+question+'\nChoices: '+choices.map((c,i)=>i+1+'. '+c).join('\n')}];
  if(typeof image==='string'&&/^data:image\/(png|jpeg|webp);base64,/.test(image)&&image.length<1500000){const m=image.match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/);parts.push({inline_data:{mime_type:m[1],data:m[2]}})}
  try{
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
    let response;
    try{response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts}],generationConfig:{temperature:0.2,maxOutputTokens:400}}),signal:controller.signal})}finally{clearTimeout(timeout)}
    const data=await response.json();
    if(!response.ok)return res.status(502).json({error:'Gemini request failed',detail:data.error?.message||'Unknown error'});
    return res.status(200).json({answer:data.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'No answer'});
  }catch(e){return res.status(502).json({error:e.name==='AbortError'?'Gemini timeout':'Gemini unavailable'})}
}