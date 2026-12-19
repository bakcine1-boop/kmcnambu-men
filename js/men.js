(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* nav · progress */
  const nav = $('#nav'), bar = $('.progress'), darks = $$('.dark, .epi'), links = $$('.nav ul a');
  const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let tk = false;
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    const overDark = darks.some(s => { const r = s.getBoundingClientRect(); return r.top <= 64 && r.bottom > 64; });
    nav.classList.toggle('dark', overDark); nav.classList.toggle('solid', !overDark && scrollY > 10);
    let cur = null; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .35) cur = s; });
    links.forEach(a => a.classList.toggle('on', !!cur && a.getAttribute('href') === '#' + cur.id));
    tk = false;
  }
  addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  /* menu */
  const btn = $('.menu-btn'), sheet = $('#sheet');
  const setMenu = o => { document.body.classList.toggle('menu-open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기'); sheet.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; };
  btn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', sheet).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  /* reveal */
  const rvs = $$('.rv');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) rvs.forEach(e => e.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .06 }); rvs.forEach(e => io.observe(e)); }
  requestAnimationFrame(() => $$('.hero .rv').forEach(e => e.classList.add('in')));
  /* 좌석 배치도: 구역 강조 */
  const zp = n => $(`.fan .s${n}`);
  const hot = n => { $$('.fan .sec').forEach(p => p.classList.remove('hot')); if (n && zp(n)) zp(n).classList.add('hot'); };
  $$('.zones3 .z').forEach(z => { z.addEventListener('mouseenter', () => hot(z.dataset.z)); z.addEventListener('mouseleave', () => hot(null)); });
  /* 자리 찾기 */
  const Z = { '대전중부':1,'대전남':1,'대전':1,'대전동':1,'대전서':1,'대전서남':1,'대전중앙':1,'대전둔산':2,'대전대덕':2,'대전북':2,'대전유성':2,'대전서북':2,'대전유성북':2,'금산':3,'세종':3,'세종남':3,'공주':3,'공주서':3,'부여':3,'논산':3,'연무':3,'강경':3,'청양':3 };
  const gName = $('#gName'), gBtns = $$('#gBtns button'), gMsg = $('#gMsg'), gNo = $('#gNo'), gNext = $('#gNext');
  if (gName) {
    let pool = [], i = 0, score = 0, done = false;
    const start = () => { pool = Object.keys(Z).sort(() => Math.random() - .5).slice(0, 5); i = 0; score = 0; ask(); };
    const ask = () => { done = false; gName.textContent = pool[i]; gNo.textContent = `${i + 1} / 5`; gMsg.textContent = ''; gNext.hidden = true; gBtns.forEach(b => b.classList.remove('ok', 'no')); hot(null); };
    gBtns.forEach(b => b.addEventListener('click', () => {
      if (done) return; done = true;
      const ans = Z[pool[i]], pick = +b.dataset.z;
      if (pick === ans) score++;
      b.classList.add(pick === ans ? 'ok' : 'no'); gBtns.find(x => +x.dataset.z === ans).classList.add('ok'); hot(ans);
      gMsg.textContent = (pick === ans ? '맞습니다. ' : '아쉽습니다. ') + `${pool[i]}지방회는 ${ans}구역에 앉았습니다.`;
      gNext.hidden = false; gNext.textContent = i < 4 ? '다음 지방회' : `다섯 중 ${score} · 다시 하기`;
    }));
    gNext.addEventListener('click', () => { if (i < 4) { i++; ask(); } else start(); });
    start();
  }
  /* 영상관 */
  const screen = $('#screen');
  $$('#reel button').forEach(b => b.addEventListener('click', () => {
    $$('#reel button').forEach(x => x.classList.toggle('on', x === b));
    const f = document.createElement('iframe');
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.title = b.querySelector('span').textContent;
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    screen.innerHTML = ''; screen.appendChild(f);
    if (innerWidth < 900) screen.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
})();
