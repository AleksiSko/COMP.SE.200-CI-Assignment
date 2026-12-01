# GitHub Issue drafts (Phase 7)

Status: **drafts only** — not published to GitHub yet (publish only when authorized).  
Environment for all drafts: Node.js v22.14.0, npm 10.9.2, Vitest 5.1.2, `@vitest/coverage-v8` 5.1.2, OS Windows 10 / CI Ubuntu.  
Evidence commit for CI: `067bf7d` (Actions run below). Latest `main` tip at drafting: `4a0076b`.  
Classification: all items below are **confirmed library defects** (contract/JSDoc oracle vs implementation), not test bugs or environment issues. Library source was not modified.

CI evidence (shared): https://github.com/AleksiSko/COMP.SE.200-CI-Assignment/actions/runs/46631712534

---

## Draft 1 — `clamp` inverted bound comparisons

**Title:** `clamp` returns wrong bounds (comparisons appear inverted vs JSDoc)

**Source / function:** `src/clamp.js` — `clamp(number, lower, upper)`

**Related scenario(s):** SC-01 (product search / filtering / pagination — numeric bound clamping)

**Reproduction**

```bash
npm ci
npx vitest run tests/manual/clamp.test.js tests/smoke/clamp.smoke.test.js
```

Example inputs:

| Input | Expected (JSDoc / inclusive clamp) | Actual |
|---|---:|---:|
| `clamp(10, -5, 5)` | `5` | `-5` |
| `clamp(5, 1, 10)` | `5` | `1` |
| `clamp(15, 1, 10)` | `10` | `1` |

**Oracle:** Documented contract: restrict to inclusive lower/upper; JSDoc examples `clamp(-10,-5,5) => -5`, `clamp(10,-5,5) => 5`.

**Failing tests:** smoke; Part 1 UT-1-01/03/05/07; AI-assisted AI-C-02/03/05.

**Severity / priority:** High (critical for any UI that trusts clamp for quantities, prices, or page bounds).  
**Status:** Open / unresolved (no source fix in assignment scope).

---

## Draft 2 — `filter` empty result is `[[]]` instead of `[]`

**Title:** `filter` returns `[[]]` when there are no matches or input is empty

**Source / function:** `src/filter.js` — `filter(array, predicate)`

**Related scenario(s):** SC-01 (product search and filtering)

**Reproduction**

```bash
npx vitest run tests/other/filter.test.js
```

| Input | Expected | Actual |
|---|---|---|
| `filter([1,3,5], n => n % 2 === 0)` | `[]` | `[[]]` |
| `filter([], () => true)` | `[]` | `[[]]` |

**Oracle:** JSDoc: returns a new array of elements for which predicate is truthy; empty selection should be an empty array.

**Likely cause:** `const result = [[]]` instead of `[]`.

**Failing tests:** OT-F-03, OT-F-04.

**Severity / priority:** High (empty search results become a nested empty array; consumers iterating products can mis-handle).  
**Status:** Open / unresolved.

---

## Draft 3 — `chunk` overwrites first slot (`resIndex` never increments)

**Title:** `chunk` fails to produce multiple chunks (index not advanced)

**Source / function:** `src/chunk.js` — `chunk(array, size)`

**Related scenario(s):** SC-01 (pagination / grouping of product lists)

**Reproduction**

```bash
npx vitest run tests/other/chunk.test.js
```

| Input | Expected | Actual (observed) |
|---|---|---|
| `chunk(['a','b','c','d'], 2)` | `[['a','b'],['c','d']]` | `[['c','d'], undefined]` |
| `chunk(['a','b','c','d'], 3)` | `[['a','b','c'],['d']]` | malformed / holes |
| `chunk(['a','b'])` (size 1) | `[['a'],['b']]` | `[['b'], undefined]` |

**Oracle:** JSDoc examples for even split and remainder chunk.

**Likely cause:** loop writes `result[resIndex] = ...` but never increments `resIndex` (depends on `slice`/`toInteger`, but failure is in `chunk` itself).

**Failing tests:** OT-K-01, OT-K-02, OT-K-04.

**Severity / priority:** High (pagination/grouping silently wrong).  
**Status:** Open / unresolved.

---

## Draft 4 — `defaultTo` does not treat `NaN` as a fallback trigger

**Title:** `defaultTo(NaN, defaultValue)` returns `NaN` despite documented contract

**Source / function:** `src/defaultTo.js` — `defaultTo(value, defaultValue)`

**Related scenario(s):** SC-03 (producer adds a product — defaulting missing/invalid numeric fields)

**Reproduction**

```bash
npx vitest run tests/other/defaultTo.test.js
```

| Input | Expected (JSDoc) | Actual |
|---|---:|---:|
| `defaultTo(NaN, 10)` | `10` | `NaN` |

**Oracle:** JSDoc: default is returned if value is `NaN`, `null`, or `undefined`.

**Likely cause:** implementation is only `value == null ? defaultValue : value` (misses `NaN`).

**Failing tests:** OT-D-04.

**Severity / priority:** Medium (null/undefined path works; NaN path breaks documented defaults for invalid numbers).  
**Status:** Open / unresolved.

---

## Not filed as defects

| Item | Classification |
|---|---|
| Part 1 / AI tests that pass against `toNumber`, `reduce`, `isEmpty`, `slice`, `toInteger`, `upperFirst` | No defect evidenced for exercised cases |
| Red CI workflow | Environmental/process outcome of retained failing tests — not a CI misconfiguration |
| AI suite generated in baseline-aware chat | Provenance limitation, not a product defect |
