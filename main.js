/* ============================================================
   ANT LABRA · PORTFOLIO · MAIN.JS
   ============================================================
   A. ITEMS (proyectos + fotos mezclados)  ← edita aquí
   1. Cursor
   2. Loader
   3. Nav scroll
   4. Reveal
   5. Stack de vinilos (scroll-driven)
   6. Overlay
   7. Teclado
   ============================================================ */


/* ══════════════════════════════════════════════════════════
   A. ITEMS DEL STACK
   ══════════════════════════════════════════════════════════
   Cada objeto es una "portada" en el stack.
   Campos:
     kind    → 'project' | 'photo'
     tag     → etiqueta pequeña
     title   → titulo principal
     year    → año (solo proyectos)
     img     → ruta de imagen ('fotos/portada.jpg')
               dejar '' para placeholder
   ── Solo proyectos tienen: ──
     h       → titulo del overlay (HTML básico)
     media   → { t: 'youtube'|'vimeo'|'video', s: 'URL' }
     txt     → HTML con parrafos <p>
     dt      → HTML: alterna <strong>Clave</strong> valor
   ── Solo fotos tienen: ──
     cap     → pie de foto
   ══════════════════════════════════════════════════════════ */
const ITEMS = [

  /* ── PROYECTO 01 ─────────────────────────────────────── */
  {
    kind:  'project',
    tag:   'Diseno Especulativo · Investigacion Individual',
    title: 'A imagen y semejanza: rituales de creencia',
    year:  '2026',
    img:   '',        /* ← 'fotos/portada-rituales.jpg' */
    h:     'A imagen y semejanza: rituales de creencia',
    media: { t:'youtube', s:'' },  /* ← URL embed cuando lo tengas */
    txt:   `<p>La historia de la imagen religiosa es la historia de los medios tecnicos de cada epoca. El fresco, el oleo, la estampita, el meme de WhatsApp: cada avance genero una nueva forma de experimentar lo sagrado.</p>
            <p>Este proyecto especula sobre el siguiente quiebre en esa cadena: no una nueva imagen, sino la desaparicion de la imagen como mediacion principal de la fe.</p>
            <p>Basado en la investigacion del neurocientifico Michael Persinger —cuyo God Helmet indujo sensaciones de presencia divina en el 80% de los participantes mediante estimulacion magnetica del lobulo temporal— el proyecto propone Presencia: un sistema de anillos inteligentes de uso liturgico. Al adoptar la postura de plegaria, los anillos activan una neuroestimulacion no invasiva que facilita estados contemplativos profundos.</p>
            <p>El proyecto no toma partido. Deja abierta la pregunta que Teresa de Avila no pudo responder en el siglo XVI: como se distingue una vision verdadera de una falsa?</p>`,
    dt:    `<strong>Ano</strong>2026<strong>Contexto</strong>Taller de Escenarios Futuros<br>Escuela de Diseno UC<strong>Modalidad</strong>Investigacion Individual<strong>Tipo</strong>Diseno Especulativo`
  },

  /* ── FOTO 01 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Amanecer',
    img:   'https://antlb.cl/amanecer1.jpg', /* ← 'fotos/amanecer1.jpg' */
    cap:   'Registro · 2025'
  },

  /* ── PROYECTO 02 ─────────────────────────────────────── */
  {
    kind:  'project',
    tag:   'Ensayo Audiovisual',
    title: 'La Forma de lo Invisible',
    year:  '2025',
    img:   '',
    h:     'La Forma de lo Invisible',
    media: { t:'vimeo', s:'https://player.vimeo.com/video/1143708076?badge=0&autopause=0' },
    txt:   `<p>Un ensayo audiovisual sobre aquello que no brilla, pero persiste. Una pausa en el ritmo contemporaneo para habitar lo minimo, lo marginal, lo que rara vez se mira pero configura silenciosamente nuestra forma de estar en el mundo.</p>
            <p>Desde la mezcla de imagen poetica, voz en off y archivo intervenido, la obra reflexiona sobre la invisibilidad como una forma sutil de presencia que moldea nuestra experiencia cotidiana.</p>
            <p>Estuve a cargo de la conceptualizacion visual, guion, direccion de fotografia, registro y montaje.</p>`,
    dt:    `<strong>Ano</strong>2025<strong>Colaboracion</strong>A. Labra · M. P. Riesco<strong>Rol</strong>Conceptualizacion · Guion<br>Dir. Fotografia · Montaje<strong>Tipo</strong>Fotografia Documental`
  },

  /* ── FOTO 02 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Pola de modelo',
    img:   'https://antlb.cl/tuti.jpg',
    cap:   'Pola · 2025'
  },

  /* ── PROYECTO 03 ─────────────────────────────────────── */
  {
    kind:  'project',
    tag:   'Diseno Estrategico · Proyecto Social',
    title: 'Campana Parroquia La Bandera',
    year:  '2024',
    img:   '',
    h:     'Campana Parroquia La Bandera',
    media: { t:'youtube', s:'https://www.youtube.com/embed/JD5BkY8Dqws' },
    txt:   `<p>Diseno estrategico de campana y optimizacion logistica para el equipo de Ayuda Fraterna de una parroquia en La Bandera, que brinda apoyo directo a personas en situacion de calle en la comunidad.</p>
            <p>El proyecto abarco desde el diagnostico del sistema de ayuda hasta el rediseno comunicacional y operativo, en colaboracion con la Universidad de Notre Dame.</p>`,
    dt:    `<strong>Ano</strong>2024<strong>Institucion</strong>PUC Chile x Univ. Notre Dame<strong>Tipo</strong>Diseno Estrategico<br>Servicio Social`
  },

  /* ── FOTO 03 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Paisaje',
    img:   'https://antlb.cl/paisaje2.jpg',
    cap:   'Paisaje · 2025'
  },

  /* ── PROYECTO 04 ─────────────────────────────────────── */
  {
    kind:  'project',
    tag:   'Video Ensayo · Teatro',
    title: 'Boda.',
    year:  '2024',
    img:   '',
    h:     'Boda.',
    media: { t:'youtube', s:'https://www.youtube.com/embed/DKAHzURgldw' },
    txt:   `<p>Video-ensayo grupal para La Experiencia de la Creacion Teatral. El trabajo surgio desde el registro atento y la mirada sobre una obra en proceso, investigando sus capas moviles.</p>
            <p>Una exploracion audiovisual que busca capturar el pulso creativo de una pieza antes de fijarse en escena. Obra teatral dirigida por Guillermo Calderon.</p>`,
    dt:    `<strong>Ano</strong>2024<strong>Obra</strong>Dir. Guillermo Calderon<strong>Tipo</strong>Video Ensayo · Teatro`
  },

  /* ── FOTO 04 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Registro',
    img:   'https://antlb.cl/brp3.jpg',
    cap:   'Registro · 2025'
  },

  /* ── FOTO 05 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Calle',
    img:   'https://antlb.cl/calle.jpg',
    cap:   'Calle · 2025'
  },

  /* ── FOTO 06 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Espalda',
    img:   'https://antlb.cl/espalda.jpg',
    cap:   'Pola · 2025'
  },

  /* ── FOTO 07 ─────────────────────────────────────────── */
  {
    kind:  'photo',
    tag:   'Fotografia',
    title: 'Paisaje patagonia',
    img:   'https://antlb.cl/paisaje4.jpg',
    cap:   'Paisaje · 2025'
  },

];
/* ─── FIN ITEMS ─── */


/* ══════════════════════════════════════════════════════════
   CONSTANTES DEL STACK
   Puedes ajustar la separacion y el angulo del mazo
   ══════════════════════════════════════════════════════════ */
const OFFSET_X    = 18;   /* px desplazamiento horizontal entre cards */
const OFFSET_Y    = 14;   /* px desplazamiento vertical entre cards */
const ROT_Z       = 2.2;  /* grados de rotacion alternada entre cards */
const SCALE_STEP  = 0.045;/* cuanto se achica cada card detras */
const MAX_VISIBLE = 5;    /* cuantas cards se ven apiladas */


/* ══════════════════════════════════════════════════════════
   1. CURSOR
   ══════════════════════════════════════════════════════════ */
const cur  = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mx=0, my=0, rx=0, ry=0;
document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  cur.style.left=mx+'px'; cur.style.top=my+'px';
});
(function animR(){
  rx+=(mx-rx)*.09; ry+=(my-ry)*.09;
  ring.style.left=Math.round(rx)+'px'; ring.style.top=Math.round(ry)+'px';
  requestAnimationFrame(animR);
})();
function addHover(sel){
  document.querySelectorAll(sel).forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('h'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('h'));
  });
}


/* ══════════════════════════════════════════════════════════
   2. LOADER
   ══════════════════════════════════════════════════════════ */
function runLoader(){
  document.getElementById('lw').style.transform='translateY(0)';
  setTimeout(()=>{ document.getElementById('ll').style.width='min(280px,55vw)' },700);
  setTimeout(()=>{ document.getElementById('ls').style.opacity='1' },1450);
  setTimeout(()=>{ document.getElementById('loader').classList.add('out') },2600);
  setTimeout(revealPage, 3300);
}
window.addEventListener('load', runLoader);


/* ══════════════════════════════════════════════════════════
   3. NAV SCROLL
   ══════════════════════════════════════════════════════════ */
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
},{passive:true});


/* ══════════════════════════════════════════════════════════
   4. REVEAL
   ══════════════════════════════════════════════════════════ */
function initObs(){
  const obs = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(!e.isIntersecting)return; e.target.classList.add('in'); obs.unobserve(e.target) });
  },{threshold:.08});
  document.querySelectorAll('.rv,.rv-l,.rv-slow').forEach(el=>obs.observe(el));
}


/* ══════════════════════════════════════════════════════════
   5. STACK DE VINILOS — SCROLL DRIVEN
   ══════════════════════════════════════════════════════════

   Logica:
   - La seccion #stack-section tiene altura = 100vh * (N items + 1)
     para que el sticky dure mientras se recorren todos.
   - Al hacer scroll dentro de esa seccion, calculamos un
     progreso (0→1) que mapeamos al indice del item del frente.
   - Las cards se posicionan en el DOM con transform 3D:
     frente → sin offset, sin escala reducida
     detras → offset acumulado, escala reducida, rotacion leve
   ══════════════════════════════════════════════════════════ */
let currentIdx = 0;
let cardEls    = [];
let dotEls     = [];
const N        = ITEMS.length;

function buildStack(){
  const scene = document.querySelector('.stack-scene');
  const dotsEl = document.querySelector('.stack-dots');

  /* Construir cards (en orden inverso para que el primero quede arriba) */
  for(let i = N-1; i >= 0; i--){
    const item = ITEMS[i];
    const card = document.createElement('div');
    card.className = 'v-card';
    card.dataset.idx = i;

    /* Imagen */
    const imgDiv = document.createElement('div');
    imgDiv.className = 'v-card-img' + (item.img ? '' : ' no-img');
    if(item.img){
      imgDiv.style.backgroundImage = `url('${item.img}')`;
    } else {
      imgDiv.dataset.label = item.title;
    }

    /* Glass */
    const glass = document.createElement('div');
    glass.className = 'v-card-glass';

    /* Info (solo visible en la del frente) */
    const info = document.createElement('div');
    info.className = 'v-card-info';
    info.innerHTML = `
      <div class="v-card-tag">${item.tag}</div>
      <div class="v-card-title">${item.title}</div>
      ${item.year ? `<div class="v-card-year">${item.year}</div>` : ''}
      <div class="v-card-open">Ver</div>`;

    card.appendChild(imgDiv);
    card.appendChild(glass);
    card.appendChild(info);
    card.addEventListener('click', () => {
      /* Solo responde si es la del frente */
      if(parseInt(card.dataset.idx) === currentIdx) openItem(currentIdx);
    });

    scene.appendChild(card);
    /* guardamos en orden 0→N para acceder por indice */
    cardEls[i] = card;
  }

  /* Puntitos */
  for(let i=0; i<N; i++){
    const dot = document.createElement('div');
    dot.className = 's-dot' + (i===0?' active':'');
    dot.addEventListener('click',()=>jumpTo(i));
    dotsEl.appendChild(dot);
    dotEls[i] = dot;
  }

  /* Altura de la seccion = vh * (N + 1) para tener espacio de scroll */
  const sec = document.getElementById('stack-section');
  sec.style.height = `${(N + 1) * 100}vh`;

  renderStack(0);
  addHover('.v-card, .stack-btn, a, button');
}

/* Posiciona todas las cards segun el indice del frente */
function renderStack(frontIdx){
  currentIdx = frontIdx;
  cardEls.forEach((card, i)=>{
    const depth = i - frontIdx; /* 0=frente, 1=segunda, 2=tercera... */

    if(depth < 0){
      /* ya pasadas → fuera de vista hacia la izquierda */
      card.style.opacity   = '0';
      card.style.pointerEvents = 'none';
      card.style.transform = `translateX(-80px) translateY(-20px) scale(.7) rotateZ(-8deg)`;
      card.classList.remove('front');
      return;
    }

    const visible = depth < MAX_VISIBLE;
    card.style.opacity       = visible ? String(1 - depth*0.12) : '0';
    card.style.pointerEvents = depth===0 ? 'auto' : 'none';

    const tx   = depth * OFFSET_X;
    const ty   = depth * OFFSET_Y;
    const rz   = depth===0 ? 0 : (i%2===0 ? ROT_Z : -ROT_Z) * (depth*0.6);
    const sc   = 1 - depth * SCALE_STEP;
    const zi   = N - depth;

    card.style.zIndex    = String(zi);
    card.style.transform = `translateX(${tx}px) translateY(${ty}px) scale(${sc}) rotateZ(${rz}deg)`;
    card.classList.toggle('front', depth===0);
  });

  /* Dots */
  dotEls.forEach((d,i)=> d.classList.toggle('active', i===frontIdx));

  /* Contador */
  const idxEl = document.querySelector('.stack-idx');
  if(idxEl) idxEl.textContent = `${String(frontIdx+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}`;
}

/* Mapea el scroll de la seccion al indice */
function initScrollStack(){
  const sec    = document.getElementById('stack-section');
  const header = document.querySelector('.stack-header');
  const headerH = header ? header.offsetHeight : 80;

  window.addEventListener('scroll',()=>{
    const rect   = sec.getBoundingClientRect();
    const secTop = -rect.top;            /* cuanto hemos scrolleado dentro */
    const secH   = sec.offsetHeight - window.innerHeight;
    if(secTop < 0 || secTop > secH) return;

    const progress = secTop / secH;              /* 0 → 1 */
    const rawIdx   = progress * (N - 1);
    const idx      = Math.round(rawIdx);
    if(idx !== currentIdx) renderStack(idx);
  },{passive:true});
}

/* Navegacion manual (flechas y dots) */
function jumpTo(idx){
  const sec  = document.getElementById('stack-section');
  const secH = sec.offsetHeight - window.innerHeight;
  const progress = idx / (N-1);
  const targetScroll = sec.offsetTop + progress * secH;
  window.scrollTo({ top:targetScroll, behavior:'smooth' });
}

document.getElementById('btn-prev').addEventListener('click',()=>jumpTo(Math.max(0,currentIdx-1)));
document.getElementById('btn-next').addEventListener('click',()=>jumpTo(Math.min(N-1,currentIdx+1)));


/* ══════════════════════════════════════════════════════════
   6. OVERLAY
   ══════════════════════════════════════════════════════════ */
function openItem(idx){
  const item = ITEMS[idx];
  const panel = document.querySelector('.ov-panel');

  document.getElementById('ov-num').textContent =
    `${String(idx+1).padStart(2,'0')} — ${String(N).padStart(2,'0')}`;
  document.getElementById('ov-ey').textContent  = item.tag;
  document.getElementById('ov-h').textContent   = item.title;

  /* Hero imagen */
  const heroImg = document.getElementById('ov-hero-img');
  const heroCap = document.getElementById('ov-hero-cap');
  if(item.img){
    heroImg.src     = item.img;
    heroImg.style.display = 'block';
    heroCap.innerHTML = item.kind==='photo'
      ? `<span style="font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--br2)">${item.cap||item.title}</span>`
      : `<span style="font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--br2)">${item.tag} · ${item.year}</span>`;
  } else {
    heroImg.style.display='none';
    heroCap.innerHTML='';
  }

  /* Video / media */
  const mediaWrap = document.getElementById('ov-m');
  const colsEl    = document.getElementById('ov-cols');
  const footEl    = document.querySelector('.ov-foot');

  if(item.kind === 'photo'){
    mediaWrap.style.display = 'none';
    colsEl.style.display    = 'none';
    footEl.style.display    = 'none';
    document.getElementById('ov-txt').innerHTML = '';
    document.getElementById('ov-dt').innerHTML  = '';
  } else {
    mediaWrap.style.display = 'block';
    colsEl.style.display    = 'grid';
    footEl.style.display    = 'flex';

    if(item.media && item.media.s){
      if(item.media.t==='video'){
        mediaWrap.innerHTML=`<video controls src="${item.media.s}" style="width:100%;height:100%;display:block"></video>`;
      } else {
        mediaWrap.innerHTML=`<iframe src="${item.media.s}" allowfullscreen allow="autoplay;fullscreen"></iframe>`;
      }
    } else {
      mediaWrap.innerHTML=`<div class="ov-media-ph">Video proximo</div>`;
    }
    document.getElementById('ov-txt').innerHTML = item.txt  || '';
    document.getElementById('ov-dt').innerHTML  = item.dt   || '';
  }

  panel.scrollTop = 0;
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOv(){
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(()=>{ document.getElementById('ov-m').innerHTML='' },600);
}

document.getElementById('ov-cl').addEventListener('click', closeOv);
document.getElementById('ov-bg-click').addEventListener('click', closeOv);

/* Flechas dentro del overlay: solo para proyectos, va al siguiente */
document.getElementById('ov-pv').addEventListener('click',()=>{
  const ni = (currentIdx - 1 + N) % N;
  jumpTo(ni);
  setTimeout(()=>openItem(ni), 400);
});
document.getElementById('ov-nx').addEventListener('click',()=>{
  const ni = (currentIdx + 1) % N;
  jumpTo(ni);
  setTimeout(()=>openItem(ni), 400);
});


/* ══════════════════════════════════════════════════════════
   7. TECLADO
   ══════════════════════════════════════════════════════════ */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeOv();
  if(!document.getElementById('overlay').classList.contains('open')){
    if(e.key==='ArrowRight') jumpTo(Math.min(N-1, currentIdx+1));
    if(e.key==='ArrowLeft')  jumpTo(Math.max(0,   currentIdx-1));
  }
});


/* ══════════════════════════════════════════════════════════
   REVEAL PAGE + INIT
   ══════════════════════════════════════════════════════════ */
function revealPage(){
  document.getElementById('nav').style.opacity='1';
  document.querySelectorAll('.h-name .h-line span').forEach((l,i)=>
    setTimeout(()=>{ l.style.transform='translateY(0)' },60+i*120));
  setTimeout(()=>{
    const hl=document.querySelector('.h-label');
    const ht=document.querySelector('.h-tag');
    const hf=document.querySelector('.h-foot');
    if(hl){hl.style.opacity='1';hl.style.transform='translateY(0)'}
    if(ht){ht.style.opacity='1';ht.style.transform='translateY(0)'}
    if(hf){hf.style.opacity='1';hf.style.transform='translateY(0)'}
  },350);
  setTimeout(initObs, 600);
}

/* Arranque */
buildStack();
initScrollStack();