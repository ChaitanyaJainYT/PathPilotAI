export type SfxName = "click" | "toggle" | "send" | "receive";

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  freq: number,
  delay: number,
  dur: number,
  type: OscillatorType = "sine",
  vol = 0.05
) {
  // t0 = absolute time on the audio clock. currentTime is added ONCE here.
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playSfx(name: SfxName) {
  const c = getCtx();
  if (!c) return;
  switch (name) {
    case "click":
      tone(c, 520, 0, 0.07, "sine", 0.04);
      break;
    case "toggle":
      tone(c, 440, 0, 0.05, "triangle", 0.05);
      tone(c, 660, 0.045, 0.06, "triangle", 0.05);
      break;
    case "send":
      tone(c, 520, 0, 0.06, "sine", 0.05);
      tone(c, 780, 0.06, 0.09, "sine", 0.05);
      break;
    case "receive":
      tone(c, 660, 0, 0.07, "sine", 0.05);
      tone(c, 440, 0.07, 0.1, "sine", 0.04);
      break;
  }
}