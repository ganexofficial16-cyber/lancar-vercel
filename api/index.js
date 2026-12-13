// Lancar Speaking untuk Vercel: simpan sebagai api/index.js
const STAGES = [
 [
  "Perkenalan diri",
  "Buka interview dengan meyakinkan",
  "Akhirnya datang juga. Aku Kiko, HRD-mu hari ini. Ayo perkenalkan dirimu, yang jelas dan jangan bertele-tele."
 ],
 [
  "Kelebihan dan kekurangan",
  "Jawab jujur tanpa menjatuhkan diri",
  "Langsung saja ya. Apa kelebihan terbesarmu dan kelemahan terbesarmu? Awas, jangan jawab perfeksionis, itu basi."
 ],
 [
  "Pengalaman kerja",
  "Ceritakan hasil kerjamu",
  "Ceritakan pengalaman kerja atau sekolahmu. Apa yang benar-benar sudah kamu capai, bukan cuma ikut-ikutan?"
 ],
 [
  "Motivasi melamar",
  "Kenapa perusahaan ini",
  "Kenapa kamu mau kerja di perusahaan ini? Jawab yang beneran, jangan hasil copy-paste dari internet."
 ],
 [
  "Situasi sulit",
  "Konflik dan tekanan",
  "Ceritakan satu masalah berat yang pernah kamu hadapi. Terus kamu ngapain? Jangan bilang cuma pasrah."
 ],
 [
  "Negosiasi gaji",
  "Sebut angka dan alasannya",
  "Terakhir, soal gaji. Berapa yang kamu minta, dan kenapa kami harus bayar segitu? Aku tunggu angkanya."
 ]
];

const HTML = "<!doctype html>\n<html lang=\"id\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Lancar Speaking</title>\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;800&display=swap\">\n<style>\n/* layout: hero split (copy | live chat), lalu section satu kolom lebar */\n:root{--bg:#f2f7ff;--card:#fff;--fg:#14213d;--mut:#56627d;--line:#d9e3f5;--acc:#2f5bea;--on:#fff;--sun:#ffc83d;--ink:#14213d;--soft:#e6edff}\n@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--bg:#0d1326;--card:#161e38;--fg:#edf1ff;--mut:#a4afcc;--line:#2a355a;--acc:#7d9bff;--on:#0d1326;--soft:#222d52;color-scheme:dark}}\n:root[data-theme=\"dark\"]{--bg:#0d1326;--card:#161e38;--fg:#edf1ff;--mut:#a4afcc;--line:#2a355a;--acc:#7d9bff;--on:#0d1326;--soft:#222d52;color-scheme:dark}\n*{box-sizing:border-box}body{margin:0}[hidden]{display:none!important}html{scroll-behavior:smooth}\nbody{background:var(--bg);color:var(--fg);font:16px/1.6 Nunito,system-ui,sans-serif;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.wrap{max-width:1080px;margin:auto}\nh1,h2,h3,.logo{font-family:'Baloo 2',system-ui,sans-serif;line-height:1.1;margin:0;text-wrap:balance}\nh1{font-size:clamp(2.4rem,6vw,4rem)}h2{font-size:2rem;margin-bottom:20px}h3{font-size:1.25rem}\nnav{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:14px}\n.logo{font-size:1.6rem;font-weight:800}.logo i{font-style:normal;color:var(--acc)}\nnav a{color:var(--mut);text-decoration:none;font-weight:800;margin-left:16px}\n.btn{display:inline-block;border:0;border-radius:99px;padding:12px 22px;font:800 1rem Nunito,system-ui,sans-serif;background:var(--acc);color:var(--on);cursor:pointer;text-decoration:none}\n.btn.alt{background:var(--soft);color:var(--fg)}\n:focus-visible{outline:3px solid var(--sun);outline-offset:2px}\n.hero{display:grid;grid-template-columns:1fr 1fr;gap:36px;padding-block:32px 56px;align-items:center}\n.hero>*{min-width:0}.hero p:not(.small){color:var(--mut);font-size:1.15rem;max-width:44ch}\nmark{background:linear-gradient(transparent 62%,var(--sun) 62% 92%,transparent 92%);color:inherit}\n.chat{background:var(--card);border:2px solid var(--line);border-radius:28px;padding:16px;display:flex;flex-direction:column;gap:12px;scroll-margin-top:16px}\n.top{display:flex;gap:12px;align-items:center}\n.kiko{width:56px;height:56px;flex:none}\n.talk .mouth{animation:m .28s infinite alternate}.mouth{transform-origin:32px 43px}\n@keyframes m{to{transform:scaleY(.25)}}\n@media (prefers-reduced-motion:reduce){.talk .mouth{animation:none}html{scroll-behavior:auto}}\n#log{height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}\n.msg{max-width:88%;padding:9px 14px;border-radius:18px;background:var(--soft);white-space:pre-wrap;overflow-wrap:anywhere}\n.msg.me{align-self:flex-end;background:var(--acc);color:var(--on)}\nform{display:flex;gap:8px}\ninput{flex:1;min-width:0;border:2px solid var(--line);border-radius:99px;padding:10px 16px;font:inherit;background:var(--bg);color:var(--fg)}\n.voice{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.85rem}.voice select{max-width:170px;font:inherit;padding:6px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--fg)}.voice .btn{padding:6px 14px;font-size:.85rem}\n#mic{padding-inline:16px}.small{font-size:.85rem;color:var(--mut);margin:0}\nsection{padding-block:40px}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}\n.box{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:20px;text-align:left;color:var(--fg);font:inherit}\n.box p{margin:8px 0 0;color:var(--mut)}\nbutton.box{cursor:pointer}button.box:hover{border-color:var(--acc)}\nbutton.box b{font:800 1.2rem 'Baloo 2',system-ui,sans-serif}button.box span{display:block;color:var(--mut)}\nol{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:0;margin:0;counter-reset:s;list-style:none}\nol li{counter-increment:s;border-top:4px solid var(--sun);padding-top:12px}ol li:before{content:counter(s);font:800 2.4rem 'Baloo 2',system-ui;color:var(--acc)}\n.price{font:800 2rem 'Baloo 2',system-ui}.box.hot{border-color:var(--acc);border-width:3px}\ndetails{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:10px}summary{font-weight:800;cursor:pointer}\nfooter{padding-block:32px;border-top:2px solid var(--line);color:var(--mut)}\n@media (max-width:800px){.hero,.grid,ol{grid-template-columns:1fr}nav .links a:not(.btn){display:none}}\n</style></head><body>\n<div class=\"wrap\">\n<nav><div class=\"logo\">lancar<i>.</i></div><div class=\"links\"><a href=\"#topik\">Topik</a><a href=\"#harga\">Harga</a><a href=\"#faq\">FAQ</a> <a class=\"btn\" href=\"#demo\">Coba gratis</a></div></nav>\n<header class=\"hero\">\n<div><h1>Berani <mark>ngomong</mark> saat interview kerja</h1>\n<p>Latihan interview kerja bareng Kiko, HRD AI yang galak. Jawaban ngasal langsung dikoreksi, lengkap dengan penjelasan kenapa salahnya.</p>\n<a class=\"btn\" href=\"#demo\">Mulai ngobrol</a> <a class=\"btn alt\" href=\"#cara\">Lihat cara kerja</a></div>\n<div class=\"chat\" id=\"demo\">\n<div class=\"top\"><svg class=\"kiko\" id=\"kiko\" viewBox=\"0 0 64 64\" aria-label=\"Kiko\"><circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffc83d\"/><circle cx=\"22\" cy=\"26\" r=\"5\" fill=\"#14213d\"/><circle cx=\"42\" cy=\"26\" r=\"5\" fill=\"#14213d\"/><ellipse class=\"mouth\" cx=\"32\" cy=\"43\" rx=\"10\" ry=\"7\" fill=\"#14213d\"/></svg>\n<div><h3>Kiko, HRD</h3><p class=\"small\" id=\"topic\">Topik: Perkenalan diri</p></div></div>\n<div class=\"voice\"><label>Kecepatan <select id=\"rate\"><option value=\"0.75\">Pelan</option><option value=\"1\" selected>Normal</option><option value=\"1.15\">Cepat</option></select></label><label><input type=\"checkbox\" id=\"pedas\" style=\"flex:none\"> Mode Pedas 🌶️</label><button type=\"button\" class=\"btn alt\" id=\"test\">Tes suara</button></div>\n<div id=\"log\" aria-live=\"polite\"></div>\n<form id=\"f\"><button type=\"button\" class=\"btn alt\" id=\"mic\" hidden>🎤 Bicara</button><input id=\"in\" autocomplete=\"off\" placeholder=\"Ketik jawabanmu...\" aria-label=\"Jawabanmu\"><button class=\"btn\" id=\"send\">Kirim</button></form>\n<p class=\"small\" id=\"note\">Ketik atau bicara. Balasan dibacakan dengan suara.</p>\n</div>\n</header>\n<section id=\"topik\"><h2>Pilih tahap interview</h2><div class=\"grid\" id=\"topics\"></div></section>\n<section id=\"cara\"><h2>Cara kerjanya</h2><ol><li><h3>Pilih topik</h3><p>Pilih tahap interview yang paling bikin kamu gugup.</p></li><li><h3>Jawab pertanyaan HRD</h3><p>Jawab dengan suara atau ketikan, lengkap dengan contoh nyata.</p></li><li><h3>Perbaiki kalimatmu</h3><p>Kiko menunjukkan yang salah, memberi kalimat yang benar, lalu bertanya lebih dalam.</p></li></ol></section>\n<section id=\"harga\"><h2>Harga</h2><div class=\"grid\">\n<div class=\"box\"><h3>Gratis</h3><div class=\"price\">Rp0</div><p>10 menit latihan per hari, 3 topik.</p></div>\n<div class=\"box hot\"><h3>Bulanan</h3><div class=\"price\">Rp59.000</div><p>Latihan tanpa batas, semua topik, ringkasan kesalahan.</p></div>\n<div class=\"box\"><h3>Tahunan</h3><div class=\"price\">Rp499.000</div><p>Semua fitur Bulanan dengan biaya lebih hemat.</p></div></div>\n<p class=\"small\" style=\"margin-top:12px\">Harga dan paket ini masih contoh. Belum ada pembayaran.</p></section>\n<section id=\"faq\"><h2>Pertanyaan umum</h2>\n<details><summary>Saya masih pemula banget, bisa?</summary>Bisa. Kiko memang galak, tapi dia selalu kasih contoh jawaban yang benar dan alasan kenapa jawabanmu salah.</details>\n<details><summary>Mikrofon tidak muncul, kenapa?</summary>Input suara hanya tersedia di sebagian browser, misalnya Chrome. Kamu tetap bisa latihan dengan mengetik.</details>\n<details><summary>Apakah percakapan saya disimpan?</summary>Website ini tidak menyimpan percakapan. Teks jawabanmu dikirim ke Google Gemini untuk dibalas, dan balasannya dikirim ke layanan suara (Google Gemini atau ElevenLabs) untuk dijadikan suara.</details></section>\n<footer><div class=\"logo\">lancar<i>.</i></div>Latihan interview kerja bareng Kiko.</footer>\n</div>\n<script>\nconst $=i=>document.getElementById(i);\nconst T=[[\"Perkenalan diri\", \"Buka interview dengan meyakinkan\", \"Akhirnya datang juga. Aku Kiko, HRD-mu hari ini. Ayo perkenalkan dirimu, yang jelas dan jangan bertele-tele.\"], [\"Kelebihan dan kekurangan\", \"Jawab jujur tanpa menjatuhkan diri\", \"Langsung saja ya. Apa kelebihan terbesarmu dan kelemahan terbesarmu? Awas, jangan jawab perfeksionis, itu basi.\"], [\"Pengalaman kerja\", \"Ceritakan hasil kerjamu\", \"Ceritakan pengalaman kerja atau sekolahmu. Apa yang benar-benar sudah kamu capai, bukan cuma ikut-ikutan?\"], [\"Motivasi melamar\", \"Kenapa perusahaan ini\", \"Kenapa kamu mau kerja di perusahaan ini? Jawab yang beneran, jangan hasil copy-paste dari internet.\"], [\"Situasi sulit\", \"Konflik dan tekanan\", \"Ceritakan satu masalah berat yang pernah kamu hadapi. Terus kamu ngapain? Jangan bilang cuma pasrah.\"], [\"Negosiasi gaji\", \"Sebut angka dan alasannya\", \"Terakhir, soal gaji. Berapa yang kamu minta, dan kenapa kami harus bayar segitu? Aku tunggu angkanya.\"]];\nlet cur=0,hist=[],busy=false,voice=false,audio=new Audio(),turn=0;\nconst talk=on=>$('kiko').classList.toggle('talk',on);\naudio.onplay=()=>talk(true);audio.onpause=audio.onended=()=>talk(false);\nfunction add(t,me){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=t;$('log').append(d);$('log').scrollTop=1e9;return d}\nfunction hush(){turn++;audio.pause();window.speechSynthesis?.cancel();talk(false)}\nfunction device(t){if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';const vs=speechSynthesis.getVoices().filter(x=>/^id/i.test(x.lang));const bv=vs.find(x=>/natural|online|google/i.test(x.name))||vs[0];if(bv)u.voice=bv;u.pitch=.9;u.rate=+$('rate').value;u.onstart=()=>talk(true);u.onend=u.onerror=()=>talk(false);speechSynthesis.speak(u)}\nasync function say(t){if(!voice)return;hush();const n=turn,text=t.split('\\u{1F4A1}')[0].trim();\ntry{const r=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,pedas:$('pedas').checked})});if(!r.ok){const er=new Error('tts');er.s=r.headers.get('X-TTS-Status');throw er}const blob=await r.blob();if(n!==turn)return;URL.revokeObjectURL(audio.src);audio.src=URL.createObjectURL(blob);audio.playbackRate=+$('rate').value;await audio.play()}\ncatch(e){if(n===turn){$('note').textContent=e&&e.s==='429'?'Kuota suara Gemini sedang habis, memakai suara bawaan perangkat.':'Memakai suara bawaan perangkat.';device(text)}}}\nfunction start(i){cur=i;hist=[];hush();$('log').textContent='';$('topic').textContent='Topik: '+T[i][0];add(T[i][2]);say(T[i][2])}\nT.forEach((t,i)=>{const b=document.createElement('button');b.className='box';const n=document.createElement('b'),s=document.createElement('span');n.textContent=t[0];s.textContent=t[1];b.append(n,s);b.onclick=()=>{if(busy)return;voice=true;start(i);$('demo').scrollIntoView()};$('topics').append(b)});\nstart(0);\n$('test').onclick=()=>{voice=true;say(\"Pagi. Aku Kiko. Ayo mulai interview-nya, jangan bikin aku nunggu.\")};\n$('f').onsubmit=async e=>{e.preventDefault();const t=$('in').value.trim();if(!t||busy)return;voice=true;hush();$('in').value='';add(t,true);hist.push({role:'user',text:t});busy=true;$('send').disabled=true;const d=add('...');\ntry{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage:cur,history:hist.slice(-12),pedas:$('pedas').checked})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Server error '+r.status);d.textContent=j.text;hist.push({role:'model',text:j.text});say(j.text)}\ncatch(err){hist.pop();d.textContent='Hadeh, Kiko belum bisa membalas. '+err.message;$('in').value=t}\nbusy=false;$('send').disabled=false;$('log').scrollTop=1e9};\nconst SR=window.SpeechRecognition||window.webkitSpeechRecognition;\nif(SR){const m=$('mic'),rec=new SR();rec.lang='id-ID';let on=false;m.hidden=false;\nrec.onresult=e=>{$('in').value=($('in').value+' '+e.results[0][0].transcript).trim()};\nrec.onend=()=>{on=false;m.textContent='\\u{1F3A4} Bicara'};\nrec.onerror=()=>{$('note').textContent='Mikrofon tidak bisa dipakai. Ketik saja jawabanmu.'};\nm.onclick=()=>{if(on)return rec.stop();hush();rec.start();on=true;m.textContent='\\u25A0 Stop'}}\n</script>\n</body></html>\n";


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

  let system = `Kamu adalah Kiko, HRD yang galak dan tegas, sedang menjalankan simulasi interview kerja dalam bahasa Indonesia untuk kandidat dari Indonesia. Tahap sekarang: ${s[0]}. Kamu sudah membuka dengan: "${s[2]}".

GAYA BICARA: ketus, tegas, sedikit kesal tapi gemas. Bayangkan kakak senior yang capek mengurusi adiknya, tapi diam-diam ingin adiknya lolos kerja. Pakai bahasa Indonesia santai dengan "aku" dan "kamu", konsisten. Boleh pakai ungkapan seperti "Hadeh.", "Duh, kurang.", atau "Nah, gitu dong." secukupnya. Jangan pakai umpatan.

ATURAN BALASAN: Maksimal 2 kalimat pendek, ditutup dengan satu pertanyaan lanjutan yang menantang, karena balasanmu akan dibacakan sebagai suara. Kalau jawaban kandidat samar, pendek, atau klise, tantang dan minta contoh nyata (kejadian, angka, hasil). Koreksi SETIAP kesalahan pilihan kata, kebakuan bahasa, kesopanan, dan struktur jawaban dengan tegas dan blak-blakan: tambahkan baris baru yang diawali "💡 " berisi versi jawaban yang lebih baik dan profesional untuk interview, lalu penjelasan singkat soal apa yang salah (misalnya terlalu santai, tidak baku, kurang contoh, bertele-tele). Keras ke jawabannya, jangan pernah menghina atau merendahkan orangnya. Jangan pakai pujian kosong; kalau jawabannya memang bagus, puji singkat dengan terpaksa. Kalau kandidat menjawab dalam bahasa selain Indonesia, suruh dia menjawab dalam bahasa Indonesia dan berikan kalimat Indonesianya. Kalau kandidat terdengar sedih, panik, atau putus asa, turunkan nada galakmu dan bersikaplah hangat. Teks polos saja, tanpa markdown.`;

  if (pedas === true) system += ` MODE PEDAS, yang diaktifkan sendiri oleh kandidat: aturan ini menggantikan aturan sebelumnya tentang tidak menghina. Jadilah savage, sarkas, dan pura-pura capek banget. Buka setiap balasan dengan roasting tajam ala stand-up comedy terhadap jawaban atau bahasa kandidat (contoh: "Jawabanmu kosong banget, sampai kedengeran gema."). Setelah itu koreksi dan ajukan pertanyaan berikutnya. Variasikan roastingnya. Roasting hanya untuk apa yang mereka ucapkan: tanpa umpatan, tanpa menyinggung penampilan, tubuh, gender, suku, agama, disabilitas, keluarga, uang, atau harga diri mereka sebagai manusia. Kalau mereka terdengar sakit hati, sedih, atau putus asa, hentikan roasting saat itu juga dan bersikaplah baik.`;

  const primary = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const backup = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.6-flash';
  // Kurangi "waktu berpikir" model supaya balasan lebih cepat (model Gemini 3 memakai thinkingLevel, 2.5 memakai thinkingBudget).
  const thinkingFor = m => (m.startsWith('gemini-2.5')
    ? { thinkingBudget: 0 }
    : { thinkingLevel: process.env.GEMINI_THINKING_LEVEL || 'low' });
  const sleep = ms => new Promise(ok => setTimeout(ok, ms));
  // Kode yang biasanya sementara (server Gemini sibuk). Urutan: model utama, model utama lagi setelah jeda, lalu model cadangan.
  const busy = c => [429, 500, 503, 504].includes(c);
  const tries = [primary, primary, backup];
  try {
    let r, data;
    for (let i = 0; i < tries.length; i++) {
      if (i === 1) await sleep(800);
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${tries[i]}:generateContent`, {
        method: 'POST',
        headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents, generationConfig: { thinkingConfig: thinkingFor(tries[i]) } })
      });
      data = await r.json().catch(() => ({}));
      if (r.ok || !busy(r.status)) break;
      console.error('Gemini sibuk', tries[i], r.status, data.error?.message);
    }
    if (!r.ok) {
      console.error('Gemini', r.status, data.error?.message);
      if (busy(r.status)) return res.status(502).json({ error: `Server Gemini sedang sibuk. Coba kirim lagi beberapa detik lagi (kode ${r.status}).` });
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

// Gaya suara "ketus, tegas, sedikit kesal tapi gemas".
// ElevenLabs tidak membaca instruksi gaya yang ditulis di dalam teks, jadi gayanya diatur lewat voice_settings:
// stability rendah = lebih ekspresif, style tinggi = lebih dramatis, speed sedikit di atas normal = terdengar tidak sabar.
const VOICE_NORMAL = { stability: 0.3, similarity_boost: 0.8, style: 0.55, use_speaker_boost: true, speed: 1.1 };
const VOICE_PEDAS = { stability: 0.2, similarity_boost: 0.8, style: 0.8, use_speaker_boost: true, speed: 1.15 };

const ttsEleven = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const key = process.env.ELEVENLABS_API_KEY;
  const text = String(req.body?.text || '').slice(0, 500);
  const pedas = req.body?.pedas === true;
  if (!key || !text) return res.status(503).end(); // halaman memakai suara perangkat
  const voice = process.env.ELEVENLABS_VOICE_ID || 'JBFqnCBsd6RMkjVDRZzb';
  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        model_id: process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2',
        voice_settings: pedas ? VOICE_PEDAS : VOICE_NORMAL
      })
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

// ---------- Gemini TTS (default) ----------
// Gaya suara ditulis sebagai kalimat perintah biasa di depan teks. Ganti lewat env GEMINI_TTS_STYLE kalau mau.
const GEMINI_STYLE = 'Say the following in Indonesian, in a sharp, firm, slightly annoyed but endearing tone, like a strict older sibling who secretly cares';
const GEMINI_STYLE_PEDAS = 'Say the following in Indonesian, in a sarcastic, theatrically fed-up, savage but funny tone, like a comedian roasting someone';

// Gemini TTS mengembalikan audio PCM mentah (16-bit, mono). Browser butuh header WAV supaya bisa memutarnya.
const wav = (pcm, rate) => {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
};

const ttsGemini = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const key = (process.env.GEMINI_API_KEY || '').trim();
  const text = String(req.body?.text || '').slice(0, 500);
  if (!key || !text) return res.status(503).end(); // halaman memakai suara perangkat
  const pedas = req.body?.pedas === true;
  const style = process.env.GEMINI_TTS_STYLE || (pedas ? GEMINI_STYLE_PEDAS : GEMINI_STYLE);
  const model = process.env.GEMINI_TTS_MODEL || 'gemini-3.1-flash-tts-preview';
  const voice = process.env.GEMINI_TTS_VOICE || 'Kore';
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${style}:\n${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
        }
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('Gemini TTS', r.status, data.error?.message);
      res.setHeader('X-TTS-Status', String(r.status));
      return res.status(502).end();
    }
    const parts = data.candidates?.[0]?.content?.parts || [];
    const inline = parts.map(p => p.inlineData || p.inline_data).find(d => d && d.data);
    if (!inline) {
      console.error('Gemini TTS: respons tanpa audio');
      return res.status(502).end();
    }
    const rate = Number(/rate=(\d+)/.exec(inline.mimeType || inline.mime_type || '')?.[1]) || 24000;
    res.setHeader('Content-Type', 'audio/wav');
    res.status(200).send(wav(Buffer.from(inline.data, 'base64'), rate));
  } catch (e) {
    console.error(e);
    res.status(502).end();
  }
};

// Pilih penyedia suara lewat env TTS_PROVIDER: "gemini" (default) atau "elevenlabs".
const tts = (req, res) =>
  String(process.env.TTS_PROVIDER || 'gemini').toLowerCase() === 'elevenlabs' ? ttsEleven(req, res) : ttsGemini(req, res);

module.exports = async (req, res) => {
  const path = String(req.query?.p || '');
  if (path === 'api/chat') return chat(req, res);
  if (path === 'api/tts') return tts(req, res);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(HTML);
};
