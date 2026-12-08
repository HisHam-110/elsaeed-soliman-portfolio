// Subtle Web Audio API synthesizer for playful portrait interactions (muted by default)

let audioCtx: AudioContext | null = null;
let soundEnabled = false;

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  if (enabled && !audioCtx && typeof window !== 'undefined') {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (enabled && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playTone(
  type: OscillatorType,
  frequencies: [number, number][],
  duration: number,
  volume = 0.09,
  offset = 0
) {
  if (!soundEnabled || !audioCtx) return;
  try {
    const now = audioCtx.currentTime + offset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;

    frequencies.forEach(([t, freq], i) => {
      if (i === 0) {
        osc.frequency.setValueAtTime(freq, now + t);
      } else {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq), now + t);
      }
    });

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors
  }
}

export function playPortraitSound(
  kind: 'pull' | 'release' | 'glasses' | 'wake' | 'pop',
  intensity = 0.5
) {
  if (!soundEnabled) return;
  if (kind === 'pop') {
    playTone('sine', [[0, 320], [0.09, 540]], 0.11, 0.08);
  } else if (kind === 'release') {
    const peak = 260 + intensity * 260;
    playTone('sine', [[0, peak * 0.7], [0.08, peak * 1.35], [0.22, 220]], 0.25, 0.1);
  } else if (kind === 'glasses') {
    playTone('triangle', [[0, 880], [0.04, 520]], 0.06, 0.08);
    playTone('sine', [[0, 1180], [0.16, 1560]], 0.18, 0.07, 0.03);
  } else if (kind === 'wake') {
    playTone('sine', [[0, 260], [0.12, 420]], 0.13, 0.08);
    playTone('sine', [[0, 480], [0.14, 680]], 0.15, 0.08, 0.08);
  } else if (kind === 'pull') {
    playTone('sine', [[0, 190 + intensity * 180], [0.06, 220 + intensity * 210]], 0.07, 0.035);
  }
}
