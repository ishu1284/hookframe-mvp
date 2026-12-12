const state = {
  format: "16:9",
  hook: "STOP BUYING STALE COFFEE",
  badge: "ROASTED 24H AGO",
  bgColor: "#2B1B17",
  accentColor: "#D96236",
  textColor: "#FAF6F0",
  fontVibe: "impact",
  subjectScale: 0.95,
  subjectOffsetY: 0,
  subjectImg: null
};

const FONT_STACKS = {
  impact: "'Arial Black', Impact, 'Segoe UI', sans-serif",
  editorial: "Georgia, 'Times New Roman', serif",
  modern: "'Segoe UI', Inter, Helvetica, Arial, sans-serif"
};

// Elements
const imageInput = document.getElementById("imageInput");
const uploadBox = document.getElementById("uploadBox");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const hookInput = document.getElementById("hookInput");
const subBadgeInput = document.getElementById("subBadgeInput");
const bgColorInput = document.getElementById("bgColorInput");
const accentColorInput = document.getElementById("accentColorInput");
const textColorInput = document.getElementById("textColorInput");
const fontVibeSelect = document.getElementById("fontVibeSelect");
const subjectScaleInput = document.getElementById("subjectScale");
const subjectOffsetYInput = document.getElementById("subjectOffsetY");
const mobileScaleToggle = document.getElementById("mobileScaleToggle");
const variantsGrid = document.getElementById("variantsGrid");

// Generate built-in vector-style sample product image so testers can try immediately
function createSampleSubject() {
  const off = document.createElement("canvas");
  off.width = 520;
  off.height = 680;
  const ctx = off.getContext("2d");

  // Soft studio drop shadow
  ctx.fillStyle = "rgba(0,0,0,0.32)";
  ctx.beginPath();
  ctx.ellipse(260, 625, 135, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coffee Pouch / Can Body
  const grad = ctx.createLinearGradient(120, 80, 400, 610);
  grad.addColorStop(0, "#F5EFE6");
  grad.addColorStop(1, "#DDD0BE");
  ctx.fillStyle = grad;
  roundRect(ctx, 130, 90, 260, 520, 28);
  ctx.fill();

  // Top seal crimp
  ctx.fillStyle = "#C7B69F";
  roundRect(ctx, 130, 90, 260, 48, 16);
  ctx.fill();

  // Terracotta label band
  ctx.fillStyle = "#D96236";
  ctx.fillRect(130, 220, 260, 230);

  // Label typography
  ctx.fillStyle = "#FAF6F0";
  ctx.font = "900 42px 'Arial Black', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ROAM", 260, 295);
  ctx.font = "700 20px sans-serif";
  ctx.fillText("SINGLE ORIGIN", 260, 332);

  ctx.fillStyle = "#2B1B17";
  roundRect(ctx, 185, 365, 150, 44, 22);
  ctx.fill();
  ctx.fillStyle = "#FAF6F0";
  ctx.font = "700 17px sans-serif";
  ctx.fillText("DARK ROAST", 260, 393);

  const img = new Image();
  img.onload = () => {
    state.subjectImg = img;
    renderAll();
  };
  img.src = off.toDataURL("image/png");
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(ctx, text, maxWidth) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function drawSubject(ctx, cx, cy, maxW, maxH) {
  if (!state.subjectImg) return;
  const img = state.subjectImg;
  const ratio = Math.min(maxW / img.width, maxH / img.height) * state.subjectScale;
  const w = img.width * ratio;
  const h = img.height * ratio;
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 16;
  ctx.drawImage(img, cx - w / 2, cy - h / 2 + state.subjectOffsetY, w, h);
  ctx.restore();
}

function drawBadge(ctx, x, y, text, bg, fg) {
  if (!text.trim()) return;
  ctx.save();
  ctx.font = "800 24px sans-serif";
  const padX = 22;
  const w = ctx.measureText(text).width + padX * 2;
  const h = 48;
  ctx.fillStyle = bg;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text.toUpperCase(), x + padX, y + h / 2 + 1);
  ctx.restore();
}

// VARIANT A: Curiosity Gap (Left Heavy Typography + Directional Pointer + Right Hero Subject)
function renderVariantA(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const isWide = state.format === "16:9";

  // Rich radial studio backdrop
  const grad = ctx.createRadialGradient(W * 0.72, H * 0.5, 60, W * 0.5, H * 0.5, W * 0.85);
  grad.addColorStop(0, state.accentColor);
  grad.addColorStop(0.55, state.bgColor);
  grad.addColorStop(1, "#120B09");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle grid texture
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }

  const font = FONT_STACKS[state.fontVibe];
  if (isWide) {
    drawBadge(ctx, 68, 72, state.badge, state.accentColor, "#FFFFFF");
    ctx.fillStyle = state.textColor;
    ctx.font = `900 84px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, 620);
    lines.forEach((line, i) => ctx.fillText(line, 68, 155 + i * 94));

    // Curved attention arrow pointing to product
    ctx.strokeStyle = state.accentColor;
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(520, 560);
    ctx.quadraticCurveTo(670, 590, 770, 490);
    ctx.stroke();

    drawSubject(ctx, W * 0.76, H * 0.53, 460, 580);
  } else {
    drawBadge(ctx, 64, 64, state.badge, state.accentColor, "#FFFFFF");
    ctx.fillStyle = state.textColor;
    ctx.font = `900 86px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, W - 128);
    lines.forEach((line, i) => ctx.fillText(line, 64, 140 + i * 94));

    drawSubject(ctx, W * 0.5, H * 0.69, 580, 660);
  }
}

// VARIANT B: Authority & Social Proof (Clean Studio Card + Bottom/Side Callout Bar)
function renderVariantB(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const isWide = state.format === "16:9";

  ctx.fillStyle = state.bgColor;
  ctx.fillRect(0, 0, W, H);

  // Studio pedestal spotlight
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.beginPath();
  ctx.arc(isWide ? W * 0.28 : W * 0.5, isWide ? H * 0.52 : H * 0.62, isWide ? 310 : 340, 0, Math.PI * 2);
  ctx.fill();

  const font = FONT_STACKS[state.fontVibe];
  if (isWide) {
    drawSubject(ctx, W * 0.28, H * 0.52, 430, 560);

    // Right authority panel
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    roundRect(ctx, 600, 76, 610, H - 152, 24);
    ctx.fill();

    drawBadge(ctx, 644, 118, `★ ${state.badge}`, state.accentColor, "#FFFFFF");

    ctx.fillStyle = state.textColor;
    ctx.font = `900 72px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, 520);
    lines.forEach((line, i) => ctx.fillText(line, 644, 200 + i * 84));
  } else {
    drawBadge(ctx, 64, 64, `★ ${state.badge}`, state.accentColor, "#FFFFFF");
    ctx.fillStyle = state.textColor;
    ctx.font = `900 80px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, W - 128);
    lines.forEach((line, i) => ctx.fillText(line, 64, 142 + i * 88));

    drawSubject(ctx, W * 0.5, H * 0.67, 560, 640);
  }
}

// VARIANT C: Split Contrast (High-Tension Diagonal / Dual-Tone Split)
function renderVariantC(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const isWide = state.format === "16:9";

  ctx.fillStyle = state.bgColor;
  ctx.fillRect(0, 0, W, H);

  // High-contrast accent panel split
  ctx.fillStyle = state.accentColor;
  if (isWide) {
    ctx.beginPath();
    ctx.moveTo(W * 0.54, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, H);
    ctx.lineTo(W * 0.44, H);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillRect(0, H * 0.46, W, H * 0.54);
  }

  const font = FONT_STACKS[state.fontVibe];
  if (isWide) {
    drawBadge(ctx, 60, 70, state.badge, "#FFFFFF", state.bgColor);
    ctx.fillStyle = state.textColor;
    ctx.font = `900 76px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, 520);
    lines.forEach((line, i) => ctx.fillText(line, 60, 155 + i * 86));

    drawSubject(ctx, W * 0.74, H * 0.52, 450, 570);
  } else {
    drawBadge(ctx, 64, 60, state.badge, state.accentColor, "#FFFFFF");
    ctx.fillStyle = state.textColor;
    ctx.font = `900 82px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const lines = wrapTextLines(ctx, state.hook, W - 128);
    lines.forEach((line, i) => ctx.fillText(line, 64, 138 + i * 90));

    drawSubject(ctx, W * 0.5, H * 0.68, 560, 640);
  }
}

// VARIANT D: Depth Layer Hero (Oversized Typography Tucked Behind Subject Cutout)
function renderVariantD(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const isWide = state.format === "16:9";

  ctx.fillStyle = state.bgColor;
  ctx.fillRect(0, 0, W, H);

  // Accent frame border
  ctx.strokeStyle = state.accentColor;
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  const font = FONT_STACKS[state.fontVibe];
  ctx.fillStyle = state.textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = isWide ? `900 108px ${font}` : `900 98px ${font}`;

  const lines = wrapTextLines(ctx, state.hook, W - 140);
  lines.forEach((line, i) => {
    ctx.fillText(line, W / 2, (isWide ? 74 : 96) + i * (isWide ? 112 : 104));
  });

  // Draw product overlapping the oversized text for 3D depth
  drawSubject(ctx, W * 0.5, isWide ? H * 0.64 : H * 0.68, isWide ? 430 : 580, isWide ? 500 : 650);

  // Bottom centered pill callout
  ctx.font = "800 24px sans-serif";
  const badgeText = state.badge.toUpperCase();
  const bw = ctx.measureText(badgeText).width + 48;
  ctx.fillStyle = state.accentColor;
  roundRect(ctx, W / 2 - bw / 2, H - 96, bw, 50, 25);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, W / 2, H - 70);
}

// Contrast calculation (WCAG 2.1)
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function luminance([r, g, b]) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrastRatio(hex1, hex2) {
  const l1 = luminance(hexToRgb(hex1));
  const l2 = luminance(hexToRgb(hex2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function updateAudit() {
  const words = state.hook.trim().split(/\s+/).filter(Boolean).length;
  const ratio = getContrastRatio(state.bgColor, state.textColor);

  document.getElementById("charCount").textContent = `${state.hook.length}/42`;
  const wordBadge = document.getElementById("wordCountBadge");
  const hookAudit = document.getElementById("hookAuditReadout");
  const contrastAudit = document.getElementById("contrastReadout");
  const mobileAudit = document.getElementById("mobileAuditReadout");
  const overallScore = document.getElementById("overallScore");

  let score = 100;

  if (words <= 5) {
    wordBadge.textContent = `${words} words · Optimal`;
    wordBadge.className = "badge badge-ok";
    hookAudit.textContent = `${words} words — scannable in 0.3s`;
    hookAudit.parentElement.className = "audit-item pass";
  } else {
    wordBadge.textContent = `${words} words · Trim to ≤5`;
    wordBadge.className = "badge badge-warn";
    hookAudit.textContent = `${words} words — risky on mobile feeds`;
    hookAudit.parentElement.className = "audit-item warn";
    score -= 16;
  }

  if (ratio >= 4.5) {
    contrastAudit.textContent = `${ratio.toFixed(1)}:1 (${ratio >= 7 ? "AAA" : "AA"} Pass)`;
    contrastAudit.parentElement.className = "audit-item pass";
  } else {
    contrastAudit.textContent = `${ratio.toFixed(1)}:1 (Low contrast!)`;
    contrastAudit.parentElement.className = "audit-item warn";
    score -= 22;
  }

  if (words <= 5 && ratio >= 4.5) {
    mobileAudit.textContent = "High legibility at 168px width";
    mobileAudit.parentElement.className = "audit-item pass";
  } else {
    mobileAudit.textContent = "Headline may blur at 168px width";
    mobileAudit.parentElement.className = "audit-item warn";
    score -= 8;
  }

  overallScore.textContent = Math.max(42, score);
}

function renderAll() {
  const width = state.format === "16:9" ? 1280 : 1080;
  const height = state.format === "16:9" ? 720 : 1350;
  document.getElementById("formatReadout").textContent = `${width} × ${height} (${state.format})`;

  ["canvasA", "canvasB", "canvasC", "canvasD"].forEach((id) => {
    const c = document.getElementById(id);
    c.width = width;
    c.height = height;
  });

  renderVariantA(document.getElementById("canvasA"));
  renderVariantB(document.getElementById("canvasB"));
  renderVariantC(document.getElementById("canvasC"));
  renderVariantD(document.getElementById("canvasD"));
  updateAudit();
}

// Event Listeners
uploadBox.addEventListener("click", () => imageInput.click());
uploadBox.addEventListener("dragover", (e) => {
  e.preventDefault();
});
uploadBox.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    handleImageFile(e.dataTransfer.files[0]);
  }
});

imageInput.addEventListener("change", (e) => {
  if (e.target.files && e.target.files[0]) {
    handleImageFile(e.target.files[0]);
  }
});

function handleImageFile(file) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      state.subjectImg = img;
      renderAll();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

loadSampleBtn.addEventListener("click", createSampleSubject);

hookInput.addEventListener("input", (e) => {
  state.hook = e.target.value;
  renderAll();
});

subBadgeInput.addEventListener("input", (e) => {
  state.badge = e.target.value;
  renderAll();
});

bgColorInput.addEventListener("input", (e) => {
  state.bgColor = e.target.value;
  document.getElementById("bgHexLabel").textContent = e.target.value.toUpperCase();
  renderAll();
});

accentColorInput.addEventListener("input", (e) => {
  state.accentColor = e.target.value;
  document.getElementById("accentHexLabel").textContent = e.target.value.toUpperCase();
  renderAll();
});

textColorInput.addEventListener("input", (e) => {
  state.textColor = e.target.value;
  document.getElementById("textHexLabel").textContent = e.target.value.toUpperCase();
  renderAll();
});

fontVibeSelect.addEventListener("change", (e) => {
  state.fontVibe = e.target.value;
  renderAll();
});

subjectScaleInput.addEventListener("input", (e) => {
  state.subjectScale = Number(e.target.value) / 100;
  document.getElementById("scaleVal").textContent = `${e.target.value}%`;
  renderAll();
});

subjectOffsetYInput.addEventListener("input", (e) => {
  state.subjectOffsetY = Number(e.target.value);
  document.getElementById("offsetYVal").textContent = `${e.target.value}px`;
  renderAll();
});

document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.format = btn.dataset.format;
    renderAll();
  });
});

mobileScaleToggle.addEventListener("change", (e) => {
  variantsGrid.classList.toggle("mobile-preview", e.target.checked);
});

document.querySelectorAll(".btn-export").forEach((btn) => {
  btn.addEventListener("click", () => {
    const canvas = document.getElementById(btn.dataset.canvas);
    const link = document.createElement("a");
    link.download = `hookframe-${btn.dataset.canvas}-${state.format.replace(":", "x")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

// Initialize with sample subject so the workspace is immediately interactive
createSampleSubject();
