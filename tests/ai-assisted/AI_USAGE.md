# AI usage record — Phase 3

## Disclosure (independence)

These suites were produced in the **same Cursor agent conversation** that already had access to the Part 1 baseline case tables and failing `clamp` smoke results.  
They are **not** independently generated in a clean chat that saw only the public contracts. This disclosure is required so the comparison is not falsely claimed as independent.

Tool / model: Cursor agent (Composer). Exact underlying model slug not separately confirmed in-session.

## Prompts used (adapted from course examples)

### clamp

> Generate Vitest unit tests for a JavaScript clamp(number, lower, upper) utility that restricts a value to inclusive bounds. Use the supplied documented contract to justify expected outputs. Explore normal, boundary and special inputs. Identify unspecified behavior rather than inventing expectations. Do not derive expected outputs from the implementation under test.

Supplied contract source: JSDoc and examples in `src/clamp.js` (inclusive bounds; examples `clamp(-10, -5, 5) => -5`, `clamp(10, -5, 5) => 5`).

### toNumber

> Generate Vitest unit tests for the supplied JavaScript toNumber(value) contract. Explore numeric conversions, special values, data types, string representations and invalid inputs where supported by the contract. Explain each expected result and identify assumptions. Do not derive expected outputs from the implementation under test.

Supplied contract source: JSDoc and examples in `src/toNumber.js`.

## Design choices after review (agent + intended student review)

### Included

**clamp (`tests/ai-assisted/clamp.test.js`)**
- Both documented examples (AI-C-01, AI-C-02)
- Interior value, both inclusive boundaries
- Degenerate equal bounds at 0
- Lower-bound zero in-range
- NaN number argument

**toNumber (`tests/ai-assisted/toNumber.test.js`)**
- All four documented examples
- `-Infinity` as finite-number-category special value
- Empty string, booleans, `null`, `undefined` labeled as JS ToNumber-style assumptions
- Object with numeric `valueOf`, `Symbol` → NaN assumptions consistent with Lodash-like lang helpers

### Excluded / deferred (unspecified or too easy to invent)

| Candidate | Reason excluded |
|---|---|
| `clamp` with `lower > upper` | Contract assumes ordered bounds; behavior unspecified |
| Non-numeric `clamp` args (strings/objects) | Params typed as `number`; coercion not specified in public contract |
| Swapped-bound “auto-correct” expectations | Would invent product behavior |
| Hex/binary/octal strings in AI `toNumber` suite | Already covered heavily in Part 1 baseline; avoided optimizing AI suite to copy baseline |
| `Date` / array object conversions | Ambiguous without stronger contract text |
| Price/currency validation scenarios | Out of scope for `toNumber` |

### Corrections applied before execution

- Assert documented `clamp` examples even though Phase 1 already showed implementation mismatch — keep contract oracle.
- Label ToNumber-style cases explicitly as assumptions in test titles.
- Avoid duplicating Part 1 case IDs; use `AI-C-*` / `AI-N-*`.
- Did **not** change expectations to match current buggy `clamp` output.

## Human effort

Not supplied by the student in this session (left blank for the student to fill if needed).
