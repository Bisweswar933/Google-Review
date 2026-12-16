// Flying emoji animations (plain browser animation, no library needed).
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, a, b) => Math.min(Math.max(n, a), b);

function make(char, size = 30) {
  const el = document.createElement('span');
  el.textContent = char;
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, { position: 'fixed', left: '0', top: '0', fontSize: `${size}px`, lineHeight: '1', pointerEvents: 'none', zIndex: '60', willChange: 'transform' });
  document.body.appendChild(el);
  return el;
}

// An emoji flies from the tapped option into the draft box.
export function flyEmoji(char, fromEl, toEl) {
  if (!fromEl || !toEl || reduced() || !Element.prototype.animate) return;
  const a = fromEl.getBoundingClientRect();
  const b = toEl.getBoundingClientRect();
  const x0 = a.left + a.width / 2 - 15, y0 = a.top + a.height / 2 - 15;
  const x1 = clamp(b.left + 36, 16, window.innerWidth - 46), y1 = clamp(b.top + b.height / 2, 30, window.innerHeight - 46);
  const el = make(char);
  const move = el.animate(
    [
      { transform: `translate(${x0}px, ${y0}px) scale(1) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 110}px) scale(2) rotate(-14deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${x1}px, ${y1}px) scale(0.7) rotate(8deg)`, opacity: 0.95 },
    ],
    { duration: 800, easing: 'cubic-bezier(0.45, 0, 0.3, 1)' },
  );
  move.onfinish = () => {
    el.remove();
    toEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 380 });
  };
}

// Emojis burst out of the Copy button and fly away.
export function burstEmoji(chars, fromEl) {
  if (!chars.length || !fromEl || reduced() || !Element.prototype.animate) return;
  const a = fromEl.getBoundingClientRect();
  const x0 = a.left + a.width / 2 - 14, y0 = a.top + a.height / 2 - 14;
  for (let i = 0; i < 16; i++) {
    const el = make(chars[i % chars.length], 22 + Math.random() * 16);
    const dx = (Math.random() - 0.5) * 300, dy = -(140 + Math.random() * 260), turn = (Math.random() - 0.5) * 540;
    const fly = el.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) scale(0.4) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x0 + dx * 0.6}px, ${y0 + dy * 0.7}px) scale(1.3) rotate(${turn * 0.6}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x0 + dx}px, ${y0 + dy}px) scale(0.8) rotate(${turn}deg)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 700, delay: i * 40, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)', fill: 'backwards' },
    );
    fly.onfinish = () => el.remove();
  }
}
