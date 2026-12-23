/* Gallery movement and video playback. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Plays or pauses the video in a box, if it has one. Videos loop for as long as they're on screen. */
  function playVideo(box, on) {
    const video = box.querySelector('video');
    if (!video) return;
    if (on && !still && video.paused) video.play().catch(() => {});
    if (!on && !video.paused) video.pause();
  }

  /* Projects page and project posts: play videos while they're on screen. */
  document.querySelectorAll('[data-autoplay]').forEach(box => {
    new IntersectionObserver(e => playVideo(box, e[e.length - 1].isIntersecting)).observe(box);
  });

  /* Home gallery. pos is a decimal project number; a spring pulls it to target.
     Every panel's place comes from how far it is from pos, so dragging,
     clicking and the timer all move the same thing. */
  const root = document.querySelector('.gallery');
  if (!root) return;
  const stage = root.querySelector('.stage');
  const panels = [...stage.querySelectorAll('.panel')].map(el => ({
    el, cap: el.querySelector('.cap'), side: el.querySelector('.side'), box: el.querySelector('.media'),
    link: el.querySelector('.cap a')
  }));
  const n = panels.length, wait = (+root.dataset.seconds || 7);
  const mod = (a, m) => ((a % m) + m) % m;
  let pos = 0, vel = 0, target = 0, clock = 0, last = 0, current = -1;
  let paused = still, seen = true, drag = null, moved = -1e9, xs = [0], open = 0, gap = 8;

  function measure() {
    const W = stage.clientWidth, small = W < 700;
    if (!W) return;
    gap = small ? 6 : 8;
    const count = Math.max(1, Math.min(small ? 1 : 4, n - 2));
    let widths = (small ? [.13] : count < 3 ? [.13, .09].slice(0, count) : [.1, .075, .055, .04].slice(0, count)).map(f => W * f);
    open = W - widths.reduce((a, b) => a + b + gap, 0);
    xs = [0, open + gap];
    widths.forEach(w => xs.push(xs[xs.length - 1] + w + gap));
    stage.style.setProperty('--open', open + 'px');
    panels.forEach(p => { p.box.style.width = open + 'px'; });
    place();
  }
  const edge = d => {
    if (d <= 0) return d * (open + gap);
    const i = Math.floor(d), f = d - i, end = xs.length - 1;
    if (i >= end) return xs[end] + (d - end) * 40;
    return xs[i] + (xs[i + 1] - xs[i]) * f;
  };
  function place() {
    panels.forEach((p, i) => {
      let d = mod(i - pos, n);
      if (d > n - 1) d -= n;                       // the one leaving on the left
      const x = edge(d), w = d <= 0 ? open : edge(d + 1) - x - gap;
      p.d = d; p.shown = x < stage.clientWidth && x + w > 0;
      p.el.style.visibility = p.shown ? 'visible' : 'hidden';
      p.el.style.transform = `translate3d(${x}px,0,0)`;
      p.el.style.width = Math.max(0, w) + 'px';
      p.cap.style.opacity = clamp(1 - Math.abs(d) * 2.4, 0, 1);
      p.side.style.opacity = clamp((d - .55) * 2.6, 0, 1) * (w > 26 ? 1 : 0);
    });
    const now = mod(Math.round(pos), n);
    if (now !== current) {
      current = now;
      panels.forEach((p, i) => { p.cap.inert = i !== now; });
    }
  }
  function go(to) { target = to; clock = 0; if (still) { pos = to; vel = 0; place(); } }
  function pick(i) {                                // shortest way round
    let d = mod(i - target, n); if (d > n / 2) d -= n; go(target + d);
  }

  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(.04, (now - last) / 1000 || 0); last = now;
    if (!seen || !stage.clientWidth) return;
    const busy = drag || now - moved < 2500 || root.querySelector(':focus-visible');
    if (!paused && !busy) { clock += dt; if (clock > wait) go(target + 1); }
    if (!drag && (Math.abs(target - pos) > 1e-4 || Math.abs(vel) > 1e-3)) {
      for (let k = 0; k < 2; k++) { vel += (62 * (target - pos) - 14.5 * vel) * dt / 2; pos += vel * dt / 2; }
      if (Math.abs(target - pos) < 2e-4 && Math.abs(vel) < 2e-3) { pos = target; vel = 0; }
      place();
    }
  }

  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') moved = performance.now(); });
  stage.addEventListener('pointerleave', () => { moved = -1e9; });
  stage.addEventListener('pointerdown', e => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, pos, far: 0, id: e.pointerId, lx: e.clientX, lt: e.timeStamp, v: 0 };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.abs(dx));
    if (drag.far < 6) return;
    stage.classList.add('drag');
    const step = Math.max(1, e.timeStamp - drag.lt);
    drag.v = .6 * drag.v + .4 * (-(e.clientX - drag.lx) / (open * .7) / step * 1000);
    drag.lx = e.clientX; drag.lt = e.timeStamp;
    pos = drag.pos - dx / (open * .7); place();
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; stage.classList.remove('drag');
    if (d.far < 6) {
      if (e.type === 'pointercancel') return;
      const hit = panels.find(p => { const r = p.el.getBoundingClientRect(); return p.shown && e.clientX >= r.left && e.clientX <= r.right; });
      if (!hit) return;
      if (Math.abs(hit.d) < .3) { if (!e.target.closest('a')) hit.link.click(); } else pick(panels.indexOf(hit));
      return;
    }
    if (e.type === 'pointercancel') { go(Math.round(pos)); return; }
    vel = clamp(d.v, -6, 6);
    const from = Math.round(d.pos);
    let to = Math.round(pos + vel * .22);
    if (to === from && Math.abs(pos - from) > .12) to = from + Math.sign(pos - from);
    go(to);
    stage.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); }, { capture: true, once: true });
    setTimeout(() => stage.dispatchEvent(new Event('click')), 0); // clears the guard if no click followed
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  stage.addEventListener('dragstart', e => e.preventDefault());
  panels.forEach(p => p.link.addEventListener('click', () => {
    panels.forEach(q => { q.el.style.viewTransitionName = q === p ? 'stage' : 'none'; });
  }));

  const act = { prev: () => go(target - 1), next: () => go(target + 1), play: () => { paused = !paused; clock = 0; show(); } };
  const show = () => {
    root.classList.toggle('paused', paused);
    root.querySelector('[data-do=play]').setAttribute('aria-label', paused ? 'Play the gallery' : 'Pause the gallery');
  };
  root.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => act[b.dataset.do]()));
  addEventListener('keydown', e => {
    if (!seen || !stage.clientWidth || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') act.prev(); if (e.key === 'ArrowRight') act.next();
  });
  new ResizeObserver(measure).observe(stage);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; panels.forEach(p => playVideo(p.box, seen)); }).observe(stage);
  show(); measure(); requestAnimationFrame(loop);
})();

// Open outside links and PDFs in a new tab
document.querySelectorAll('a[href^="http"], a[href$=".pdf"]').forEach(a => {
  a.target = '_blank';
  a.rel = 'noopener';
});
