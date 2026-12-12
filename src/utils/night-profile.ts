// Local hours for the walkthrough, independent of the observer's clock and GPS.
// Keep the three Flutter onboarding examples intact at 20:00, 22:00 and 00:00.
// Other hours illustrate how conditions might change before and after them.
export const hours = [
  { score: 22, cloud: 86 },
  { score: 37, cloud: 71 },
  { score: 58, cloud: 47 },
  { score: 81, cloud: 18 },
  { score: 92, cloud: 6 },
  { score: 87, cloud: 13 },
  { score: 76, cloud: 25 },
  { score: 59, cloud: 44 },
  { score: 63, cloud: 38 },
  { score: 78, cloud: 21 },
  { score: 70, cloud: 31 },
  { score: 49, cloud: 56 },
  { score: 24, cloud: 81 },
];
export const duration = hours.length - 1;
export const peak = hours.reduce((best, h, i) => h.score > hours[best]!.score ? i : best, 0);

// Monotone cubic interpolation keeps the marker on the line and preserves
// each observed maximum and minimum. Both chart and readouts share it.
function series(field: 'score' | 'cloud') {
  const values = hours.map(h => h[field]);
  const slopes = values.map((v, i) => {
    const left = v - (values[i - 1] ?? v);
    const right = (values[i + 1] ?? v) - v;
    return left * right > 0 ? 2 * left * right / (left + right) : 0;
  });
  return (time: number) => {
    const i = Math.min(Math.floor(time), duration - 1);
    const x = time - i;
    const a = values[i]!;
    const b = values[i + 1]!;
    return a + (b - a) * x * x * (3 - 2*x) +
      x * (1 - x) * ((1 - x) * slopes[i]! - x * slopes[i + 1]!);
  };
}
export const scoreAt = series('score');
export const cloudAt = series('cloud');
export const clockTime = (time: number) => {
  const minutes = (18 * 60 + Math.round(time * 60)) % 1440;
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
};
// Same grade thresholds as WeatherCard._compactGrade.
export const gradeAt = (score: number) => score >= 90 ? 0 : score >= 75 ? 1 : score >= 60 ? 2 : score >= 40 ? 3 : 4;
export const moonlightAt = (time: number) => time < 3 ? 0 : time < 5.75 ? 1 : 2;
