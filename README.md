# Count Runs

Bit string → runs of consecutive bits.

## Setup

```bash
npm install
```

## Test

```bash
npm test
```

Runs `vitest run` once and prints the results.

## How it works

**src/count-runs.ts**

Exports `countRuns(bits: string)`, which returns an array of `{ bit: string; count: number }`. Scans the string from left to right, keeping track of the current bit and how many times it has appeared consecutively. A run can be a single bit.

```ts
countRuns("111001");
// [{ bit: '1', count: 3 }, { bit: '0', count: 2 }, { bit: '1', count: 1 }]
```

**src/tests/count-runs.test.ts**

One test per behavior, each named after what it checks:

| Input      | Expected result                              |
| ---------- | -------------------------------------------- |
| `"111001"` | 1 × 3, 0 × 2, 1 × 1, in input order          |
| `"0000"`   | `[{ bit: "0", count: 4 }]`                   |
| `"1010"`   | Four runs of length one, in order 1, 0, 1, 0 |
| `"1"`      | `[{ bit: "1", count: 1 }]`                   |
| `""`       | `[]`                                         |

## Notes

- Assumes the input contains only `0` and `1`
- An empty string returns an empty array

## References

- [Vitest](https://vitest.dev/guide/) - test runner
- [expect - Vitest](https://vitest.dev/api/expect) - `toBe`, `toEqual`, `toHaveLength`, `toThrow`
- [package.json - npm Docs](https://docs.npmjs.com/cli/configuring-npm/package-json) - scripts and devDependencies
- [package-lock.json - npm Docs](https://docs.npmjs.com/cli/configuring-npm/package-lock-json) - exact resolved versions
