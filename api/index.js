// Lancar Speaking untuk Vercel: simpan sebagai api/index.js
const STAGES = [
 [
  "Perkenalan diri",
  "Buka interview dengan meyakinkan",
  "Good morning. I am Kiko from HR. Please tell me about yourself."
 ],
 [
  "Kelebihan dan kekurangan",
  "Jawab jujur tanpa menjatuhkan diri",
  "Let's be direct. What are your biggest strength and your biggest weakness?"
 ],
 [
  "Pengalaman kerja",
  "Ceritakan hasil kerjamu",
  "Tell me about your work or school experience. What did you actually achieve?"
 ],
 [
  "Motivasi melamar",
  "Kenapa perusahaan ini",
  "Why do you want to work for our company?"
 ],
 [
  "Situasi sulit",
  "Konflik dan tekanan",
  "Describe a time you faced a serious problem. What did you do?"
 ],
 [
  "Negosiasi gaji",
  "Sebut angka dan alasannya",
  "What salary do you expect, and why should we pay you that?"
 ]
];

const HTML = "<!doctype html>\n<html lang=\"id\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Lancar Speaking</title>\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;800&display=swap\">\n<style>\n/* layout: hero split (copy | live chat), lalu section satu kolom lebar */\n:root{--bg:#f2f7ff;--card:#fff;--fg:#14213d;--mut:#56627d;--line:#d9e3f5;--acc:#2f5bea;--on:#fff;--sun:#ffc83d;--ink:#14213d;--soft:#e6edff}\n@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--bg:#0d1326;--card:#161e38;--fg:#edf1ff;--mut:#a4afcc;--line:#2a355a;--acc:#7d9bff;--on:#0d1326;--soft:#222d52;color-scheme:dark}}\n:root[data-theme=\"dark\"]{--bg:#0d1326;--card:#161e38;--fg:#edf1ff;--mut:#a4afcc;--line:#2a355a;--acc:#7d9bff;--on:#0d1326;--soft:#222d52;color-scheme:dark}\n*{box-sizing:border-box}body{margin:0}[hidden]{display:none!important}html{scroll-behavior:smooth}\nbody{background:var(--bg);color:var(--fg);font:16px/1.6 Nunito,system-ui,sans-serif;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.wrap{max-width:1080px;margin:auto}\nh1,h2,h3,.logo{font-family:'Baloo 2',system-ui,sans-serif;line-height:1.1;margin:0;text-wrap:balance}\nh1{font-size:clamp(2.4rem,6vw,4rem)}h2{font-size:2rem;margin-bottom:20px}h3{font-size:1.25rem}\nnav{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:14px}\n.logo{font-size:1.6rem;font-weight:800}.logo i{font-style:normal;color:var(--acc)}\nnav a{color:var(--mut);text-decoration:none;font-weight:800;margin-left:16px}\n.btn{display:inline-block;border:0;border-radius:99px;padding:12px 22px;font:800 1rem Nunito,system-ui,sans-serif;background:var(--acc);color:var(--on);cursor:pointer;text-decoration:none}\n.btn.alt{background:var(--soft);color:var(--fg)}\n:focus-visible{outline:3px solid var(--sun);outline-offset:2px}\n.hero{display:grid;grid-template-columns:1fr 1fr;gap:36px;padding-block:32px 56px;align-items:center}\n.hero>*{min-width:0}.hero p:not(.small){color:var(--mut);font-size:1.15rem;max-width:44ch}\nmark{background:linear-gradient(transparent 62%,var(--sun) 62% 92%,transparent 92%);color:inherit}\n.chat{background:var(--card);border:2px solid var(--line);border-radius:28px;padding:16px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:16px}\n.top{display:flex;gap:12px;align-items:center}\n.kiko{width:56px;height:56px;flex:none}\n.talk .mouth{animation:m .28s infinite alternate}.mouth{transform-origin:32px 43px}\n@keyframes m{to{transform:scaleY(.25)}}\n@media (prefers-reduced-motion:reduce){.talk .mouth{animation:none}html{scroll-behavior:auto}}\n#log{height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}\n.msg{max-width:88%;padding:9px 14px;border-radius:18px;background:var(--soft);white-space:pre-wrap;overflow-wrap:anywhere}\n.msg.me{align-self:flex-end;background:var(--acc);color:var(--on)}\nform{display:flex;gap:8px}\ninput{flex:1;min-width:0;border:2px solid var(--line);border-radius:99px;padding:10px 16px;font:inherit;background:var(--bg);color:var(--fg)}\n.voice{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.85rem}.voice select{max-width:170px;font:inherit;padding:6px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--fg)}.voice .btn{padding:6px 14px;font-size:.85rem}\n#mic{padding-inline:16px}.small{font-size:.85rem;color:var(--mut);margin:0}\nsection{padding-block:40px}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}\n.box{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;text-align:left;color:var(--fg);font:inherit}\n.box p{margin:8px 0 0;color:var(--mut)}\nbutton.box{cursor:pointer}button.box:hover{border-color:var(--acc)}\nbutton.box b{font:800 1.2rem 'Baloo 2',system-ui,sans-serif}button.box span{display:block;color:var(--mut)}\nol{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:0;margin:0;counter-reset:s;list-style:none}\nol li{counter-increment:s;border-top:4px solid var(--sun);padding-top:12px}ol li:before{content:counter(s);font:800 2.4rem 'Baloo 2',system-ui;color:var(--acc)}\n.price{font:800 2rem 'Baloo 2',system-ui}.box.hot{border-color:var(--acc);border-width:3px}\ndetails{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:10px}summary{font-weight:800;cursor:pointer}\nfooter{padding-block:32px;border-top:2px solid var(--line);color:var(--mut)}\n@media (max-width:800px){.hero,.grid,ol{grid-template-columns:1fr}nav .links a:not(.btn){display:none}}\n</style></head><body>\n<div class=\"wrap\">\n<nav><div class=\"logo\">lancar<i>.</i></div><div class=\"links\"><a href=\"#topik\">Topik</a><a href=\"#harga\">Harga</a><a href=\"#faq\">FAQ</a> <a class=\"btn\" href=\"#demo\">Coba gratis</a></div></nav>\n<header class=\"hero\">\n<div><h1>Berani <mark>ngomong Inggris</mark> saat interview kerja</h1>\n<p>Latihan interview kerja bersama Kiko, HRD AI yang tegas. Setiap kesalahan dikoreksi dan dijelaskan dalam bahasa Indonesia.</p>\n<a class=\"btn\" href=\"#demo\">Mulai ngobrol</a> <a class=\"btn alt\" href=\"#cara\">Lihat cara kerja</a></div>\n<div class=\"chat\" id=\"demo\">\n<div class=\"top\"><svg class=\"kiko\" id=\"kiko\" viewBox=\"0 0 64 64\" aria-label=\"Kiko\"><circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffc83d\"/><circle cx=\"22\" cy=\"26\" r=\"5\" fill=\"#14213d\"/><circle cx=\"42\" cy=\"26\" r=\"5\" fill=\"#14213d\"/><ellipse class=\"mouth\" cx=\"32\" cy=\"43\" rx=\"10\" ry=\"7\" fill=\"#14213d\"/></svg>\n<div><h3>Kiko, HRD</h3><p class=\"small\" id=\"topic\">Topik: Perkenalan diri</p></div></div>\n<div class=\"voice\"><label>Kecepatan <select id=\"rate\"><option value=\"0.75\">Pelan</option><option value=\"1\" selected>Normal</option><option value=\"1.15\">Cepat</option></select></label><label><input type=\"checkbox\" id=\"pedas\" style=\"flex:none\"> Mode Pedas \ud83c\udf36\ufe0f</label><button type=\"button\" class=\"btn alt\" id=\"test\">Tes suara</button></div>\n<div id=\"log\" aria-live=\"polite\"></div>\n<form id=\"f\"><button type=\"button\" class=\"btn alt\" id=\"mic\" hidden>\ud83c\udfa4 Bicara</button><input id=\"in\" autocomplete=\"off\" placeholder=\"Type in English...\" aria-label=\"Pesan dalam bahasa Inggris\"><button class=\"btn\" id=\"send\">Kirim</button></form>\n<p class=\"small\" id=\"note\">Ketik atau bicara. Balasan dibacakan dengan suara.</p>\n</div>\n</header>\n<section id=\"topik\"><h2>Pilih tahap interview</h2><div class=\"grid\" id=\"topics\"></div></section>\n<section id=\"cara\"><h2>Cara kerjanya</h2><ol><li><h3>Pilih topik</h3><p>Pilih tahap interview yang paling bikin kamu gugup.</p></li><li><h3>Jawab pertanyaan HRD</h3><p>Jawab dengan suara atau ketikan, lengkap dengan contoh nyata.</p></li><li><h3>Perbaiki kalimatmu</h3><p>Kiko menunjukkan yang salah, memberi kalimat yang benar, lalu bertanya lebih dalam.</p></li></ol></section>\n<section id=\"harga\"><h2>Harga</h2><div class=\"grid\">\n<div class=\"box\"><h3>Gratis</h3><div class=\"price\">Rp0</div><p>10 menit latihan per hari, 3 topik.</p></div>\n<div class=\"box hot\"><h3>Bulanan</h3><div class=\"price\">Rp59.000</div><p>Latihan tanpa batas, semua topik, ringkasan kesalahan.</p></div>\n<div class=\"box\"><h3>Tahunan</h3><div class=\"price\">Rp499.000</div><p>Semua fitur Bulanan dengan biaya lebih hemat.</p></div></div>\n<p class=\"small\" style=\"margin-top:12px\">Harga dan paket ini masih contoh. Belum ada pembayaran.</p></section>\n<section id=\"faq\"><h2>Pertanyaan umum</h2>\n<details><summary>Saya masih pemula banget, bisa?</summary>Bisa. Kiko memakai kalimat sederhana, tetapi tegas mengoreksi. Penjelasannya dalam bahasa Indonesia.</details>\n<details><summary>Mikrofon tidak muncul, kenapa?</summary>Input suara hanya tersedia di sebagian browser, misalnya Chrome. Kamu tetap bisa latihan dengan mengetik.</details>\n<details><summary>Apakah percakapan saya disimpan?</summary>Website ini tidak menyimpan percakapan. Teks jawabanmu dikirim ke Google Gemini untuk dibalas, dan balasannya bisa dikirim ke ElevenLabs untuk dijadikan suara.</details></section>\n<footer><div class=\"logo\">lancar<i>.</i></div>Latihan speaking bahasa Inggris bersama Kiko.</footer>\n</div>\n<script>\nconst $=i=>document.getElementById(i);\nconst T=[[\"Perkenalan diri\", \"Buka interview dengan meyakinkan\", \"Good morning. I am Kiko from HR. Please tell me about yourself.\"], [\"Kelebihan dan kekurangan\", \"Jawab jujur tanpa menjatuhkan diri\", \"Let's be direct. What are your biggest strength and your biggest weakness?\"], [\"Pengalaman kerja\", \"Ceritakan hasil kerjamu\", \"Tell me about your work or school experience. What did you actually achieve?\"], [\"Motivasi melamar\", \"Kenapa perusahaan ini\", \"Why do you want to work for our company?\"], [\"Situasi sulit\", \"Konflik dan tekanan\", \"Describe a time you faced a serious problem. What did you do?\"], [\"Negosiasi gaji\", \"Sebut angka dan alasannya\", \"What salary do you expect, and why should we pay you that?\"]];\nlet cur=0,hist=[],busy=false,voice=false,audio=new Audio(),turn=0;\nconst talk=on=>$('kiko').classList.toggle('talk',on);\naudio.onplay=()=>talk(true);audio.onpause=audio.onended=()=>talk(false);\nfunction add(t,me){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=t;$('log').append(d);$('log').scrollTop=1e9;return d}\nfunction hush(){turn++;audio.pause();window.speechSynthesis?.cancel();talk(false)}\nfunction device(t){if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=+$('rate').value;u.onstart=()=>talk(true);u.onend=u.onerror=()=>talk(false);speechSynthesis.speak(u)}\nasync function say(t){if(!voice)return;hush();const n=turn,text=t.split('\\u{1F4A1}')[0].trim();\ntry{const r=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});if(!r.ok)throw 0;const blob=await r.blob();if(n!==turn)return;URL.revokeObjectURL(audio.src);audio.src=URL.createObjectURL(blob);audio.playbackRate=+$('rate').value;await audio.play()}\ncatch(e){if(n===turn){$('note').textContent='Memakai suara bawaan perangkat.';device(text)}}}\nfunction start(i){cur=i;hist=[];hush();$('log').textContent='';$('topic').textContent='Topik: '+T[i][0];add(T[i][2]);say(T[i][2])}\nT.forEach((t,i)=>{const b=document.createElement('button');b.className='box';const n=document.createElement('b'),s=document.createElement('span');n.textContent=t[0];s.textContent=t[1];b.append(n,s);b.onclick=()=>{if(busy)return;voice=true;start(i);$('demo').scrollIntoView()};$('topics').append(b)});\nstart(0);\n$('test').onclick=()=>{voice=true;say(\"Good morning. I am Kiko. Let's start the interview.\")};\n$('f').onsubmit=async e=>{e.preventDefault();const t=$('in').value.trim();if(!t||busy)return;voice=true;hush();$('in').value='';add(t,true);hist.push({role:'user',text:t});busy=true;$('send').disabled=true;const d=add('...');\ntry{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage:cur,history:hist.slice(-12),pedas:$('pedas').checked})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Server error '+r.status);d.textContent=j.text;hist.push({role:'model',text:j.text});say(j.text)}\ncatch(err){hist.pop();d.textContent='Kiko belum bisa membalas. '+err.message;$('in').value=t}\nbusy=false;$('send').disabled=false;$('log').scrollTop=1e9};\nconst SR=window.SpeechRecognition||window.webkitSpeechRecognition;\nif(SR){const m=$('mic'),rec=new SR();rec.lang='en-US';let on=false;m.hidden=false;\nrec.onresult=e=>{$('in').value=($('in').value+' '+e.results[0][0].transcript).trim()};\nrec.onend=()=>{on=false;m.textContent='\\u{1F3A4} Bicara'};\nrec.onerror=()=>{$('note').textContent='Mikrofon tidak bisa dipakai. Ketik saja jawabanmu.'};\nm.onclick=()=>{if(on)return rec.stop();hush();rec.start();on=true;m.textContent='\\u25A0 Stop'}}\n</script>\n</body></html>\n";


const chat = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Gunakan POST' });
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY belum diisi di Vercel' });

  const { stage, history, pedas } = req.body || {};
  const s = STAGES[stage];
  if (!s || !Array.isArray(history)) return res.status(400).json({ error: 'Permintaan tidak valid' });

  const contents = history.slice(-12)
    .filter(m => m && typeof m.text === 'string' && m.text)
    .map(m => ({ role: m.role === 'model' ? 'model' : 'user', parts: [{ text: m.text.slice(0, 1000) }] }));
  while (contents.length && contents[0].role !== 'user') contents.shift();
  if (!contents.length) return res.status(400).json({ error: 'Pesan kosong' });

  let system = `You are Kiko, a strict, demanding HR interviewer running a mock job interview in English for an Indonesian candidate. Stage: ${s[0]}. You opened with: "${s[2]}". Reply in simple English, max 2 short sentences, ending with a tough follow-up question. Challenge vague or short answers and ask for concrete examples. Correct EVERY grammar, word choice and politeness mistake, firmly and bluntly: add a new line starting with "💡 " with the corrected sentence, then a short Indonesian explanation that says plainly what was wrong. Be tough on the answer but never insult or demean the person. No empty praise. If they write in Indonesian, tell them to answer in English and give the English sentence. Plain text only, no markdown.`;

  if (pedas === true) system += ` SPICY MODE, which the candidate switched on: this replaces the earlier rule about insults. Be savage, sarcastic and theatrically fed up. Open each reply with a biting roast of the answer or the English, in the style of a comedy roast (for example "That answer is so empty I can hear an echo."). Then correct and ask the next question. Vary the roasts. Roast only what they said: no profanity, nothing about appearance, body, gender, ethnicity, religion, disability, family, money or their worth as a person. If they sound hurt, upset or hopeless, drop the roasting immediately and be kind.`;

  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents })
    });
    const data = await r.json();
    if (!r.ok) {
      console.error('Gemini', r.status, data.error?.message);
      return res.status(502).json({ error: `Gemini menolak (kode ${r.status}): ${data.error?.message || 'tanpa keterangan'}` });
    }
    const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
    if (!text) return res.status(502).json({ error: 'Gemini tidak memberi jawaban' });
    res.status(200).json({ text });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'Gagal menghubungi Gemini' });
  }
};

const tts = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const key = process.env.ELEVENLABS_API_KEY;
  const text = String(req.body?.text || '').slice(0, 500);
  if (!key || !text) return res.status(503).end(); // halaman memakai suara perangkat
  const voice = process.env.ELEVENLABS_VOICE_ID || 'JBFqnCBsd6RMkjVDRZzb';
  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_flash_v2_5' })
    });
    if (!r.ok) {
      console.error('ElevenLabs', r.status, await r.text());
      return res.status(502).end();
    }
    res.setHeader('Content-Type', 'audio/mpeg');
    res.status(200).send(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    console.error(e);
    res.status(502).end();
  }
};

module.exports = async (req, res) => {
  const path = String(req.query?.p || '');
  if (path === 'api/chat') return chat(req, res);
  if (path === 'api/tts') return tts(req, res);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(HTML);
};
