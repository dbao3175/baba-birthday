// Warm felt-piano & music-box birthday loop composed for Baba's birthday card.
// Run with Node; zero external audio dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const sampleRate = 22050;
const beat = 0.56; // Unhurried cozy 3/4 waltz (~107 BPM)
const bar = beat * 3;
const totalBars = 20; // 12-bar birthday melody + 8-bar cozy music-box interlude
const duration = totalBars * bar; // 33.6s seamless loop
const totalSamples = Math.round(sampleRate * duration);
const samples = new Float64Array(totalSamples);

const midiToHz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function feltPiano(midi, start, length, velocity) {
  const f0 = midiToHz(midi);
  const count = Math.ceil((length + 1.9) * sampleRate);
  const harmonics = [1, 0.32, 0.11, 0.045, 0.018];
  for (let i = 0; i < count; i++) {
    const t = i / sampleRate;
    const attack = 1 - Math.exp(-t * 90);
    const release = t > length ? Math.exp(-(t - length) * 3.4) : 1;
    let voice = 0;
    for (let h = 1; h <= harmonics.length; h++) {
      const decay = Math.exp(-t * (0.8 + h * 0.45));
      const hz = f0 * h * Math.sqrt(1 + 0.00005 * h * h);
      voice +=
        harmonics[h - 1] *
        decay *
        (Math.sin(2 * Math.PI * hz * t) + 0.15 * Math.sin(2 * Math.PI * hz * 1.0012 * t));
    }
    const v = velocity * attack * release * voice;
    const at = (Math.round(start * sampleRate) + i + totalSamples) % totalSamples;
    samples[at] += v;
    samples[(at + Math.round(0.143 * sampleRate)) % totalSamples] += v * 0.085;
    samples[(at + Math.round(0.307 * sampleRate)) % totalSamples] += v * 0.048;
  }
}

function musicBox(midi, start, length, velocity) {
  const f0 = midiToHz(midi);
  const count = Math.ceil((length + 1.5) * sampleRate);
  const harmonics = [1, 0.38, 0.14, 0.05];
  for (let i = 0; i < count; i++) {
    const t = i / sampleRate;
    const attack = 1 - Math.exp(-t * 190);
    const release = t > length ? Math.exp(-(t - length) * 3.8) : 1;
    let voice = 0;
    for (let h = 1; h <= harmonics.length; h++) {
      const decay = Math.exp(-t * (1.05 + h * 0.65));
      voice += harmonics[h - 1] * decay * Math.sin(2 * Math.PI * f0 * h * t);
    }
    const v = velocity * attack * release * voice;
    const at = (Math.round(start * sampleRate) + i + totalSamples) % totalSamples;
    samples[at] += v;
    samples[(at + Math.round(0.173 * sampleRate)) % totalSamples] += v * 0.095;
    samples[(at + Math.round(0.347 * sampleRate)) % totalSamples] += v * 0.05;
  }
}

// Gentle 3/4 chord accompaniment (F major warm palette)
// Bars 0..11: Happy Birthday | Bars 12..19: Cozy pentatonic music-box interlude
const chords = [
  // Pickup bar 0 (soft F pad lead-in)
  [53, 57, 60, 65],
  // Bar 1: D C F (F)
  [53, 57, 60, 65],
  // Bar 2: E (C7)
  [48, 55, 58, 64],
  // Bar 3: C C -> D C G (C7)
  [48, 55, 58, 64],
  // Bar 4: F (F)
  [53, 57, 60, 65],
  // Bar 5: C6 A F (F7)
  [53, 57, 60, 63],
  // Bar 6: E D (Bb)
  [46, 53, 58, 62],
  // Bar 7: Bb Bb -> A F G (F/C -> C7)
  [48, 53, 57, 60],
  // Bar 8: G -> F resolve (C7)
  [48, 55, 58, 64],
  // Bar 9: F hold (Fmaj7)
  [53, 57, 60, 64],
  // Bar 10: Warm echo (Bb/F)
  [53, 58, 62, 65],
  // Bar 11: Return home (F)
  [53, 57, 60, 65],

  // Cozy 8-bar pentatonic interlude
  [50, 57, 60, 65], // Dm7
  [46, 53, 57, 62], // Bbmaj7
  [48, 55, 60, 64], // C
  [53, 57, 60, 64], // Fmaj7
  [43, 55, 58, 62], // Gm7
  [48, 55, 58, 64], // C7
  [53, 57, 60, 65], // F
  [48, 55, 58, 62], // C9sus4 -> loops smoothly to bar 0 pickup!
];

// [barIndex, beatOffset, beatLength, midi]
const melodyNotes = [
  // Phrase 1: "Happy birthday to you"
  [0, 2.0, 0.72, 72], [0, 2.75, 0.25, 72],
  [1, 0.0, 0.95, 74], [1, 1.0, 0.95, 72], [1, 2.0, 0.95, 77],
  [2, 0.0, 1.85, 76],

  // Phrase 2: "Happy birthday to you"
  [2, 2.0, 0.72, 72], [2, 2.75, 0.25, 72],
  [3, 0.0, 0.95, 74], [3, 1.0, 0.95, 72], [3, 2.0, 0.95, 79],
  [4, 0.0, 1.85, 77],

  // Phrase 3: "Happy birthday dear 饼子"
  [4, 2.0, 0.72, 72], [4, 2.75, 0.25, 72],
  [5, 0.0, 0.95, 84], [5, 1.0, 0.95, 81], [5, 2.0, 0.95, 77],
  [6, 0.0, 0.95, 76], [6, 1.0, 1.4, 74],

  // Phrase 4: "Happy birthday to you"
  [6, 2.25, 0.52, 82], [6, 2.78, 0.22, 82],
  [7, 0.0, 0.95, 81], [7, 1.0, 0.95, 77], [7, 2.0, 0.95, 79],
  [8, 0.0, 0.95, 79], [8, 1.0, 1.6, 76],
  [9, 0.0, 2.5, 77],

  // Twinkling birthday sparkle tag
  [10, 0.0, 0.85, 81], [10, 1.0, 0.85, 84], [10, 2.0, 0.9, 86],
  [11, 0.0, 2.3, 84],

  // Cozy 8-bar pentatonic music-box interlude
  [12, 0.0, 1.0, 81], [12, 1.0, 0.9, 79], [12, 2.0, 0.95, 77],
  [13, 0.0, 1.4, 74], [13, 1.5, 1.2, 77],
  [14, 0.0, 1.0, 79], [14, 1.0, 0.9, 81], [14, 2.0, 0.95, 79],
  [15, 0.0, 2.4, 77],
  [16, 0.0, 1.0, 74], [16, 1.0, 0.9, 77], [16, 2.0, 0.95, 79],
  [17, 0.0, 1.4, 81], [17, 1.5, 1.1, 79],
  [18, 0.0, 2.4, 77],
  [19, 0.0, 1.4, 76], [19, 1.5, 0.9, 74],
];

for (let b = 0; b < totalBars; b++) {
  const t0 = b * bar;
  const [bass, mid1, mid2, top] = chords[b];
  feltPiano(bass, t0, beat * 2.5, 0.13);
  feltPiano(mid1, t0 + beat * 0.95, beat * 1.3, 0.068);
  feltPiano(mid2, t0 + beat * 1.45, beat * 1.2, 0.06);
  feltPiano(top, t0 + beat * 2.0, beat * 1.1, 0.055);
}

for (const [b, offset, len, midi] of melodyNotes) {
  const start = b * bar + offset * beat;
  musicBox(midi, start, len * beat, 0.16);
  // Subtle lower octave felt warmth on downbeats
  if (offset === 0) {
    feltPiano(midi - 12, start, len * beat * 0.9, 0.05);
  }
}

let sum = 0;
for (let i = 0; i < totalSamples; i++) sum += samples[i];
const mean = sum / totalSamples;

let peak = 0;
for (let i = 0; i < totalSamples; i++) {
  samples[i] -= mean;
  const a = Math.abs(samples[i]);
  if (a > peak) peak = a;
}

const pcm = Buffer.alloc(totalSamples * 2);
for (let i = 0; i < totalSamples; i++) {
  const val = Math.max(-1, Math.min(1, (samples[i] / peak) * 0.68));
  pcm.writeInt16LE(Math.round(val * 32767), i * 2);
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVEfmt ", 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(sampleRate, 24);
header.writeUInt32LE(sampleRate * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);

const outDir = fileURLToPath(new URL("../public/audio/", import.meta.url));
const outFile = fileURLToPath(new URL("../public/audio/baba-birthday-loop.wav", import.meta.url));
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, Buffer.concat([header, pcm]));
console.log(`Generated ${duration.toFixed(1)}s birthday melody loop: ${outFile} (${44 + pcm.length} bytes)`);
