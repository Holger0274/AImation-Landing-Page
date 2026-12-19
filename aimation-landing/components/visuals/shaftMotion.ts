// SVG layers use a common coordinate system. Never stretch an individual
// diameter, move the nominal dimensions or substitute a measured CAD model.
export function mountShaft(scene: SVGSVGElement) {
  const part = (id: string) => scene.querySelector<SVGElement>('#shaft-' + id)!;
  const camera = part('camera'), iso = part('iso'), cut = part('cut');
  const scan = part('scan'), sheet = part('sheet'), result = part('result'), grid = part('grid');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = scene.closest('section')!;
  const ease = (x: number) => {
    const f = Math.max(0, Math.min(1, x));
    return f * f * (3 - 2 * f);
  };
  let frame = 0, start = 0, intro = 0;
  function draw(now: number) {
    frame = 0;
    if (!start) start = now;
    const rect = hero.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= window.innerHeight || document.hidden) {
      intro = 1;
      return;
    }
    const progress = Math.max(0, -rect.top / rect.height);
    intro = motion.matches ? 1 : Math.min(1, Math.max(intro, (now - start) / 4750, progress / .18));
    const settle = ease((intro - .14) / .53);
    const zoom = motion.matches ? 0 : ease(progress / .33);
    const detail = ease((zoom - .26) / .59);
    const edge = 48 + 1104 * ease((intro - .52) / .46);
    iso.setAttribute('transform', `translate(${600+354*settle} ${430-320*settle}) rotate(${-24+11*settle}) scale(${1.16-.78*settle})`);
    iso.style.opacity = String(1 - ease(zoom * 3));
    grid.setAttribute('transform', `translate(600 430) rotate(${(settle-1)*12}) scale(${1+.38*zoom}) translate(-600 -430)`);
    camera.setAttribute('transform', `translate(600 430) scale(${.91+.09*settle+1.12*zoom}) translate(${-600-100*zoom} -430)`);
    cut.setAttribute('width', String(edge-48));
    scan.setAttribute('transform', `translate(${edge} 0)`);
    scan.style.opacity = String(ease((intro-.53)*14) * (1-ease((intro-.9)*12)));
    sheet.style.opacity = String((.16 + .84*ease((intro-.34)/.35)) * (1-detail));
    result.style.opacity = String(detail);
    const follow = motion.matches || window.innerWidth <= 760 ? 0 : Math.min(.25, progress * .75);
    scene.style.transform = `translateY(${follow*rect.height}px)`;
    if (intro < 1) frame = requestAnimationFrame(draw);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  window.addEventListener('scroll', schedule, { passive:true });
  window.addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  schedule();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    motion.removeEventListener('change', schedule);
    document.removeEventListener('visibilitychange', schedule);
  };
}
