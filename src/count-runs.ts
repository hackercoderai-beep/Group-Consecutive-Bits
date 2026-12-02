export type Run = { bit: string; count: number };

export function countRuns(bits: string): Run[] {
  const runs: Run[] = [];

  for (const bit of bits) {
    const last = runs.at(-1);

    if (last && last.bit === bit) {
      last.count++;
    } else {
      runs.push({ bit, count: 1 });
    }
  }

  return runs;
}
