const COLORS = ["#ff2e88", "#22b8ff", "#ffe600", "#ff5a1f", "#ffffff", "#a25cff", "#ff2e88", "#00e0b8"];
const PIECES = 34;

export function popConfetti(host: HTMLElement) {
  if (document.hidden || !host.isConnected) return;

  for (let i = 0; i < PIECES; i++) {
    const color = COLORS[i % COLORS.length];
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.background = color;
    piece.style.boxShadow = `0 0 8px ${color}`;
    if (i % 3 === 0) piece.style.borderRadius = "50%";
    if (i % 4 === 1) {
      piece.style.width = "5px";
      piece.style.height = "13px";
    }
    host.appendChild(piece);

    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4; // mostly an upward fan
    const distance = 55 + Math.random() * 75;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const spin = (Math.random() - 0.5) * 720;
    const at = (dx: number, dy: number) => `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;

    piece.animate(
      [
        { transform: `${at(0, 0)} rotate(0deg) scale(.4)`, opacity: 1 },
        { transform: `${at(x, y)} rotate(${spin / 2}deg) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `${at(x * 1.25, y + 55)} rotate(${spin}deg) scale(.8)`, opacity: 0 },
      ],
      { duration: 1000 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" },
    ).onfinish = () => piece.remove();
  }
}
