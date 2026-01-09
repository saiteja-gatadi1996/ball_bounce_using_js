// Problem Statement: 

// "Design a ball and make it bounce using JavaScript. Ball should bounce in 2 seconds, 300px height, at 30fps." 

const ball = document.getElementById('ball');

// Requirements
const FPS = 30;
const FRAME_MS = 1000 / FPS; // 33.33ms
const DURATION_MS = 2000; // full up+down bounce cycle
const HEIGHT_PX = 300; // peak height

// Timing state
let lastFrameTime = 0; // last time we actually rendered a 30fps frame
let startTime = 0; // time when the animation started (for cycle position)

// Gravity-ish bounce curve (parabolic up/down)
// t is 0..1
function bounceY(t) {
  // split into up/down halves
  if (t < 0.5) {
    // Up: ease-out (fast at start, slow near top)
    const p = t / 0.5; // 0..1
    return -HEIGHT_PX * (1 - (1 - p) * (1 - p));
  } else {
    // Down: ease-in (slow at start, fast near ground)
    const p = (t - 0.5) / 0.5; // 0..1
    return -HEIGHT_PX * (1 - p * p);
  }
}

function loop(now) {
  // Initialize start timestamps
  if (!startTime) startTime = now;

  const elapsedSinceRender = now - lastFrameTime;

  // Throttle: only render if we've passed the 30fps interval
  if (elapsedSinceRender >= FRAME_MS) {
    // Keep timing stable by "consuming" only whole frame intervals (prevents drift)
    lastFrameTime = now - (elapsedSinceRender % FRAME_MS);

    // Normalize time into 0..1 for a repeating cycle every 2s
    const cycleElapsed = (now - startTime) % DURATION_MS;
    const t = cycleElapsed / DURATION_MS;

    const y = bounceY(t);

    // Use transform (compositor-friendly) instead of top/bottom
    ball.style.transform = `translateY(${y}px)`;
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
