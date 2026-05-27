const screen = document.getElementById('screen');
const scoreEl = document.getElementById('score');
let score = 0;
let currentQuiz = 0;
let matched = 0;
let selectedLeft = null;

const tokoh = [
  {nama:'Auguste Comte', icon:'🧭', gagasan:'Bapak Sosiologi. Memperkenalkan istilah sosiologi dan pendekatan positivisme.', kunci:'positivisme'},
  {nama:'Émile Durkheim', icon:'🏛️', gagasan:'Menekankan fakta sosial, solidaritas sosial, dan pentingnya metode ilmiah dalam sosiologi.', kunci:'fakta sosial'},
  {nama:'Max Weber', icon:'🧠', gagasan:'Mengenalkan tindakan sosial dan verstehen, yaitu memahami makna subjektif tindakan manusia.', kunci:'tindakan sosial'},
  {nama:'Karl Marx', icon:'⚙️', gagasan:'Menganalisis konflik kelas, kapitalisme, dan perubahan sosial melalui pertentangan kepentingan.', kunci:'konflik kelas'},
  {nama:'George Simmel', icon:'🔗', gagasan:'Mengkaji interaksi sosial, bentuk-bentuk hubungan sosial, dan kehidupan masyarakat modern.', kunci:'interaksi sosial'}
];

const quizzes = [
  {
    title:'Misi 1: Sosiologi sebagai Ilmu',
    text:'Mengapa sosiologi dapat disebut sebagai ilmu?',
    options:['Karena selalu membahas gosip masyarakat','Karena mempelajari masyarakat secara sistematis, empiris, dan objektif','Karena hanya menghafal nama tokoh','Karena menentukan orang baik dan buruk'],
    answer:1,
    good:'Benar. Sosiologi disebut ilmu karena menggunakan cara berpikir ilmiah untuk memahami masyarakat.',
    bad:'Belum tepat. Sosiologi bukan gosip atau penilaian moral, tetapi kajian ilmiah tentang masyarakat.'
  },
  {
    title:'Misi 2: Ciri Ilmiah Sosiologi',
    text:'Ciri empiris dalam sosiologi berarti...',
    options:['Berdasarkan khayalan peneliti','Berdasarkan pengamatan terhadap kenyataan sosial','Berdasarkan ramalan tanpa data','Berdasarkan perasaan suka atau tidak suka'],
    answer:1,
    good:'Tepat. Empiris berarti berdasarkan observasi atau kenyataan sosial yang dapat diamati.',
    bad:'Coba lagi. Empiris berhubungan dengan data, pengamatan, dan kenyataan sosial.'
  },
  {
    title:'Misi 3: Tokoh dan Gagasan',
    text:'Tokoh yang dikenal sebagai Bapak Sosiologi dan memperkenalkan istilah sosiologi adalah...',
    options:['Max Weber','George Simmel','Auguste Comte','Karl Marx'],
    answer:2,
    good:'Benar. Auguste Comte dikenal sebagai Bapak Sosiologi.',
    bad:'Belum tepat. Ingat tokoh yang memperkenalkan istilah sosiologi adalah Auguste Comte.'
  },
  {
    title:'Misi 4: Studi Kasus HOTS',
    text:'Di sekolah terjadi kelompok pertemanan yang saling menjauh karena perbedaan status ekonomi. Tokoh yang paling dekat untuk menganalisis konflik kepentingan dan ketimpangan adalah...',
    options:['Karl Marx','Auguste Comte','George Simmel','Émile Durkheim'],
    answer:0,
    good:'Tepat. Marx banyak membahas konflik kelas, ketimpangan, dan pertentangan kepentingan.',
    bad:'Belum tepat. Kasus ini menonjolkan konflik dan ketimpangan sosial.'
  },
  {
    title:'Misi 5: Memahami Tindakan Sosial',
    text:'Seorang siswa ikut organisasi bukan hanya karena aturan sekolah, tetapi karena ingin mendapat pengalaman dan relasi. Analisis makna tindakan seperti ini dekat dengan gagasan...',
    options:['Max Weber','Auguste Comte','Karl Marx','Émile Durkheim'],
    answer:0,
    good:'Benar. Weber menekankan tindakan sosial dan pemahaman makna subjektif.',
    bad:'Coba lagi. Pertanyaannya menekankan makna di balik tindakan individu.'
  }
];

function setScore(n){score += n; scoreEl.textContent = score;}
function progress(percent){return `<div class="progress"><div class="bar" style="width:${percent}%"></div></div>`}

function home(){
  screen.innerHTML = `
  <section class="hero">
    <div>
      <h2 class="big-title">Masuk ke Laboratorium Sosiologi!</h2>
      <p class="lead">Kamu akan menjadi peneliti muda yang menyelesaikan misi tentang <b>sosiologi sebagai ilmu</b> dan mengenal lima tokoh penting: Auguste Comte, Émile Durkheim, Max Weber, Karl Marx, dan George Simmel.</p>
      <div class="notice"><b>Tujuan:</b> memahami ciri sosiologi sebagai ilmu, objek kajian, serta gagasan dasar para tokoh sosiologi klasik.</div>
      <div class="btn-row">
        <button class="btn" onclick="materiIlmu()">Mulai Belajar</button>
        <button class="btn secondary" onclick="tokohScreen()">Kenali Tokoh</button>
      </div>
    </div>
    <div class="lab-card">
      <div class="lab-icon">🔬👥</div>
      <h2>Misi Akhir</h2>
      <p>Kumpulkan skor minimal <b>70</b> untuk mendapatkan sertifikat <b>Peneliti Sosial Muda</b>.</p>
      <span class="badge">Empiris</span><span class="badge">Teoretis</span><span class="badge">Kumulatif</span><span class="badge">Nonetis</span>
    </div>
  </section>`;
}

function materiIlmu(){
  screen.innerHTML = `
    <h2 class="big-title">Materi Inti: Sosiologi sebagai Ilmu</h2>
    ${progress(18)}
    <div class="grid">
      <div class="card"><h3>👥 Objek Kajian</h3><p>Sosiologi mempelajari masyarakat, interaksi sosial, kelompok sosial, lembaga sosial, perubahan sosial, konflik, dan gejala sosial.</p></div>
      <div class="card"><h3>🔎 Empiris</h3><p>Berdasarkan pengamatan terhadap kenyataan sosial, bukan dugaan atau prasangka semata.</p></div>
      <div class="card"><h3>📚 Teoretis</h3><p>Menyusun konsep, teori, dan penjelasan dari hasil pengamatan terhadap masyarakat.</p></div>
      <div class="card"><h3>🧩 Kumulatif & Nonetis</h3><p>Teori berkembang dari teori sebelumnya. Sosiologi juga menjelaskan gejala sosial tanpa langsung menghakimi baik atau buruk.</p></div>
    </div>
    <div class="btn-row"><button class="btn" onclick="tokohScreen()">Lanjut ke Tokoh</button><button class="btn ghost" onclick="home()">Kembali</button></div>`;
}

function tokohScreen(){
  screen.innerHTML = `
    <h2 class="big-title">Galeri Tokoh Sosiologi</h2>
    ${progress(32)}
    <p class="lead">Klik dan baca gagasan tokoh berikut. Setelah itu, lanjutkan ke misi kuis.</p>
    <div class="grid3">
      ${tokoh.map(t=>`<div class="card tokoh"><div class="avatar">${t.icon}</div><h3>${t.nama}</h3><p>${t.gagasan}</p><span class="pill">${t.kunci}</span></div>`).join('')}
    </div>
    <div class="btn-row"><button class="btn" onclick="startQuiz()">Mulai Kuis Misi</button><button class="btn ghost" onclick="materiIlmu()">Kembali</button></div>`;
}

function startQuiz(){currentQuiz=0; quizScreen();}
function quizScreen(){
  const q = quizzes[currentQuiz];
  screen.innerHTML = `
    <div class="question">
      <p class="eyebrow" style="color:#6d5dfc">Kuis ${currentQuiz+1} dari ${quizzes.length}</p>
      <h2>${q.title}</h2>
      ${progress(40 + currentQuiz*8)}
      <p class="lead">${q.text}</p>
      <div class="options">
        ${q.options.map((o,i)=>`<button class="option" onclick="answerQuiz(${i})">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}
      </div>
      <div id="feedback" class="feedback"></div>
      <div id="nextBtn" class="btn-row"></div>
    </div>`;
}
function answerQuiz(i){
  const q = quizzes[currentQuiz];
  const buttons = document.querySelectorAll('.option');
  buttons.forEach(b=>b.disabled=true);
  const fb = document.getElementById('feedback');
  if(i === q.answer){
    buttons[i].classList.add('correct');
    fb.className='feedback good show'; fb.textContent=q.good;
    setScore(15);
  } else {
    buttons[i].classList.add('wrong');
    buttons[q.answer].classList.add('correct');
    fb.className='feedback bad show'; fb.textContent=q.bad;
  }
  document.getElementById('nextBtn').innerHTML = currentQuiz < quizzes.length-1 ? `<button class="btn" onclick="currentQuiz++;quizScreen()">Misi Berikutnya</button>` : `<button class="btn" onclick="matchGame()">Lanjut Menjodohkan</button>`;
}

const pairs = [
  ['Auguste Comte','Positivisme'],
  ['Émile Durkheim','Fakta sosial'],
  ['Max Weber','Tindakan sosial'],
  ['Karl Marx','Konflik kelas'],
  ['George Simmel','Interaksi sosial']
];
function matchGame(){
  matched=0; selectedLeft=null;
  const right = [...pairs].sort(()=>Math.random()-.5);
  screen.innerHTML = `
    <h2 class="big-title">Misi Menjodohkan Tokoh</h2>
    ${progress(86)}
    <p class="lead">Pasangkan tokoh dengan gagasan utamanya.</p>
    <div class="match-wrap">
      <div class="panel"><h3>Tokoh</h3>${pairs.map((p,i)=>`<div class="match-item" id="left-${i}" onclick="selectLeft(${i})">${p[0]}</div>`).join('')}</div>
      <div class="panel"><h3>Gagasan</h3>${right.map((p,i)=>`<div class="match-item" id="right-${i}" onclick="selectRight('${p[1]}',${i})">${p[1]}</div>`).join('')}</div>
    </div>
    <div id="matchFeedback" class="feedback"></div>
    <div id="finishMatch" class="btn-row"></div>`;
}
function selectLeft(i){
  const el = document.getElementById('left-'+i);
  if(el.classList.contains('done')) return;
  document.querySelectorAll('[id^="left-"]').forEach(x=>x.classList.remove('selected'));
  el.classList.add('selected'); selectedLeft=i;
}
function selectRight(value, i){
  if(selectedLeft===null) return;
  const correct = pairs[selectedLeft][1] === value;
  const fb = document.getElementById('matchFeedback');
  if(correct){
    document.getElementById('left-'+selectedLeft).classList.add('done');
    document.getElementById('right-'+i).classList.add('done');
    document.getElementById('left-'+selectedLeft).classList.remove('selected');
    matched++; setScore(5);
    fb.className='feedback good show'; fb.textContent='Benar! Pasangan tokoh dan gagasannya tepat.';
    selectedLeft=null;
    if(matched===pairs.length){document.getElementById('finishMatch').innerHTML='<button class="btn" onclick="finalCase()">Lanjut ke Kasus Akhir</button>';}
  } else {
    fb.className='feedback bad show'; fb.textContent='Belum tepat. Baca lagi gagasan masing-masing tokoh.';
  }
}

function finalCase(){
  screen.innerHTML = `
    <h2 class="big-title">Kasus Akhir: Detektif Sosial</h2>
    ${progress(95)}
    <div class="question">
      <p class="lead">Di masyarakat kota, hubungan antarmanusia semakin cepat, praktis, dan sering terjadi melalui media digital. Banyak orang merasa terhubung, tetapi juga lebih mudah merasa asing. Tokoh yang cocok untuk membantu memahami bentuk-bentuk interaksi dalam masyarakat modern adalah...</p>
      <div class="options">
        <button class="option" onclick="finalAnswer(false,this)">A. Karl Marx</button>
        <button class="option" onclick="finalAnswer(false,this)">B. Auguste Comte</button>
        <button class="option" onclick="finalAnswer(true,this)">C. George Simmel</button>
        <button class="option" onclick="finalAnswer(false,this)">D. Émile Durkheim</button>
      </div>
      <div id="feedback" class="feedback"></div>
      <div id="nextBtn" class="btn-row"></div>
    </div>`;
}
function finalAnswer(ok, btn){
  document.querySelectorAll('.option').forEach(b=>b.disabled=true);
  const fb = document.getElementById('feedback');
  if(ok){btn.classList.add('correct');fb.className='feedback good show';fb.textContent='Benar. Simmel banyak mengkaji bentuk interaksi sosial dan kehidupan masyarakat modern.';setScore(20);} else {btn.classList.add('wrong');fb.className='feedback bad show';fb.textContent='Belum tepat. Kasus ini menekankan interaksi sosial dalam masyarakat modern.';}
  document.getElementById('nextBtn').innerHTML='<button class="btn" onclick="certificate()">Lihat Hasil</button>';
}
function certificate(){
  const pass = score >= 70;
  screen.innerHTML = `
    <section class="certificate">
      <div class="stars">${pass?'🏆✨':'📘✨'}</div>
      <h2>${pass?'Selamat!':'Terus Berlatih!'}</h2>
      <p class="result">Skor akhir kamu: <b>${score}</b><br>${pass?'Kamu berhasil menjadi <b>Peneliti Sosial Muda</b>. Kamu sudah memahami sosiologi sebagai ilmu dan tokoh-tokoh pentingnya.':'Kamu sudah mencoba dengan baik. Baca lagi materi tokoh dan ciri sosiologi sebagai ilmu, lalu ulangi permainan.'}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn" onclick="score=0;setScore(0);home()">Main Lagi</button><button class="btn secondary" onclick="materiIlmu()">Ulangi Materi</button></div>
    </section>`;
  scoreEl.textContent = score;
}
home();
