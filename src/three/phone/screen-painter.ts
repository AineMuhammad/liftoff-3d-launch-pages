import type { PhoneScreen } from "@/content/schema";

export const SCREEN_WIDTH = 540;
export const SCREEN_HEIGHT = 1150;
const PAD = 40;
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

/**
 * Draws a simple app UI for one phone screen onto a 2D canvas. The drawings are self-made mockups,
 * driven by the `screens` array in the mobile app content file.
 */
export function paintScreen(ctx: CanvasRenderingContext2D, screen: PhoneScreen) {
  const { accent } = screen;
  ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, 56);
  ctx.clip();

  ctx.fillStyle = "#f7f8fa";
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

  // Status bar and camera cut-out.
  ctx.fillStyle = "#111318";
  ctx.font = `600 26px ${FONT}`;
  ctx.fillText("9:41", PAD, 62);
  ctx.fillRect(SCREEN_WIDTH - PAD - 44, 44, 40, 20);
  ctx.beginPath();
  ctx.roundRect(SCREEN_WIDTH / 2 - 70, 30, 140, 40, 20);
  ctx.fill();

  ctx.font = `700 52px ${FONT}`;
  ctx.fillText(screen.title, PAD, 170);
  ctx.fillStyle = "#4a5160";
  ctx.font = `500 28px ${FONT}`;
  ctx.fillText(screen.headline, PAD, 218);

  const painters = { home: paintHome, stats: paintStats, goals: paintGoals, social: paintSocial } as const;
  painters[screen.kind](ctx, screen.items, accent);

  // Tab bar.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, SCREEN_HEIGHT - 120, SCREEN_WIDTH, 120);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 0 ? accent : "#c4c8d0";
    ctx.beginPath();
    ctx.arc(PAD + 40 + i * ((SCREEN_WIDTH - PAD * 2 - 80) / 3), SCREEN_HEIGHT - 62, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function card(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill = "#ffffff") {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 28);
  ctx.fill();
}

function paintHome(ctx: CanvasRenderingContext2D, items: string[], accent: string) {
  card(ctx, PAD, 260, SCREEN_WIDTH - PAD * 2, 220, accent);
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 26px ${FONT}`;
  ctx.fillText("Budget used", PAD + 32, 318);
  ctx.globalAlpha = 0.3;
  card(ctx, PAD + 32, 360, SCREEN_WIDTH - PAD * 2 - 64, 24, "#ffffff");
  ctx.globalAlpha = 1;
  card(ctx, PAD + 32, 360, (SCREEN_WIDTH - PAD * 2 - 64) * 0.62, 24, "#ffffff");
  ctx.font = `500 24px ${FONT}`;
  ctx.fillText("62% of $6,400", PAD + 32, 440);

  items.forEach((item, index) => {
    const y = 520 + index * 110;
    card(ctx, PAD, y, SCREEN_WIDTH - PAD * 2, 92);
    const [label = item, amount = ""] = item.split(/\s{2,}/);
    ctx.fillStyle = "#111318";
    ctx.font = `600 26px ${FONT}`;
    ctx.fillText(label, PAD + 28, y + 56);
    ctx.fillStyle = amount.startsWith("+") ? accent : "#4a5160";
    ctx.textAlign = "right";
    ctx.fillText(amount, SCREEN_WIDTH - PAD - 28, y + 56);
    ctx.textAlign = "left";
  });
}

function paintStats(ctx: CanvasRenderingContext2D, items: string[], accent: string) {
  card(ctx, PAD, 260, SCREEN_WIDTH - PAD * 2, 520);
  const heights = [0.55, 0.8, 0.4, 0.95, 0.65, 0.5];
  const slot = (SCREEN_WIDTH - PAD * 2 - 64) / items.length;
  items.forEach((label, index) => {
    const h = (heights[index % heights.length] ?? 0.5) * 340;
    const x = PAD + 32 + index * slot + slot * 0.2;
    ctx.fillStyle = index === 3 ? accent : "#d5d9e0";
    ctx.beginPath();
    ctx.roundRect(x, 680 - h, slot * 0.6, h, 14);
    ctx.fill();
    ctx.fillStyle = "#4a5160";
    ctx.font = `500 22px ${FONT}`;
    ctx.fillText(label, x, 730);
  });
  ["Groceries", "Transport", "Eating out"].forEach((label, index) => {
    const y = 820 + index * 70;
    ctx.fillStyle = [accent, "#9aa3b2", "#c4c8d0"][index]!;
    ctx.beginPath();
    ctx.arc(PAD + 14, y - 8, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111318";
    ctx.font = `500 26px ${FONT}`;
    ctx.fillText(label, PAD + 44, y);
  });
}

function paintGoals(ctx: CanvasRenderingContext2D, items: string[], accent: string) {
  const ratios = [0.72, 0.45, 0.88, 0.3, 0.6];
  items.forEach((label, index) => {
    const y = 260 + index * 230;
    card(ctx, PAD, y, SCREEN_WIDTH - PAD * 2, 200);
    const cx = PAD + 100;
    const cy = y + 100;
    ctx.lineWidth = 18;
    ctx.strokeStyle = "#e3e6eb";
    ctx.beginPath();
    ctx.arc(cx, cy, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, 58, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (ratios[index] ?? 0.5));
    ctx.stroke();
    ctx.fillStyle = "#111318";
    ctx.font = `600 28px ${FONT}`;
    ctx.fillText(label, cx + 100, cy - 6);
    ctx.fillStyle = "#4a5160";
    ctx.font = `500 24px ${FONT}`;
    ctx.fillText(`${Math.round((ratios[index] ?? 0.5) * 100)}% saved`, cx + 100, cy + 32);
  });
}

function paintSocial(ctx: CanvasRenderingContext2D, items: string[], accent: string) {
  items.forEach((label, index) => {
    const y = 260 + index * 150;
    card(ctx, PAD, y, SCREEN_WIDTH - PAD * 2, 126);
    ctx.fillStyle = index % 2 === 0 ? accent : "#9aa3b2";
    ctx.beginPath();
    ctx.arc(PAD + 64, y + 63, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111318";
    ctx.font = `600 26px ${FONT}`;
    ctx.fillText(label, PAD + 120, y + 56);
    ctx.fillStyle = "#4a5160";
    ctx.font = `500 22px ${FONT}`;
    ctx.fillText(`${index + 1}h ago`, PAD + 120, y + 92);
  });
  card(ctx, PAD, 260 + items.length * 150, SCREEN_WIDTH - PAD * 2, 96, accent);
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 28px ${FONT}`;
  ctx.textAlign = "center";
  ctx.fillText("Invite someone", SCREEN_WIDTH / 2, 260 + items.length * 150 + 58);
  ctx.textAlign = "left";
}
