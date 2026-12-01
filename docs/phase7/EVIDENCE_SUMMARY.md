# Part 2 implementation / evidence summary

Transferable into the separate Google Docs test report.  
Do **not** treat this as the student’s personal Assignment feedback & Learning reflection (that section must be written unaided).

Date drafted: 2026-12-01

## 1. Repository and environment

| Item | Value |
|---|---|
| Repository | https://github.com/AleksiSko/COMP.SE.200-CI-Assignment |
| Latest `main` tip (drafting) | `4a0076b` |
| CI-inspected commit | `067bf7d` |
| Node.js | v22.14.0 |
| npm | 10.9.2 |
| Vitest | 5.1.2 |
| `@vitest/coverage-v8` | 5.1.2 |
| vite (peer) | 8.4.0 |
| Module format | ESM (`"type": "module"`) |
| Install | `npm ci` (lockfile committed) |
| Test | `npm test` → `vitest run` |
| Coverage | `npm run test:coverage` → `vitest run --coverage` |
| Workflow | `.github/workflows/ci.yml` |
| Coverage config | `vitest.config.js` — provider `v8`, reporters `text`+`lcov`, `reportOnFailure: true`, include 10 public files, exclude `src/.internal/**` |
| LCOV path | `coverage/lcov.info` |

### Deviations from Part 1 (noted)

- Vite peer dependency required for Vitest 5 and was installed explicitly.
- Coverage uses selected-file include list (not whole library).
- CI remains red while contract-failing tests are retained (by design).
- AI-assisted clamp/toNumber suites were generated in a **baseline-aware** Cursor chat (disclosed; not clean-room independent).

## 2. Test counts by suite

Full local/CI suite total (last full coverage run): **77 passed / 14 failed / 91 total**.

| Suite | Location | Passed | Failed | Skipped |
|---|---|---:|---:|---:|
| clamp — smoke | `tests/smoke/` | 0 | 1 | 0 |
| clamp — Part 1 planned (baseline) | `tests/manual/clamp.test.js` | 4 | 4 | 0 |
| toNumber — Part 1 planned (baseline) | `tests/manual/toNumber.test.js` | 8 | 0 | 0 |
| clamp — AI-assisted | `tests/ai-assisted/clamp.test.js` | 5 | 3 | 0 |
| toNumber — AI-assisted | `tests/ai-assisted/toNumber.test.js` | 12 | 0 | 0 |
| reduce — additional | `tests/other/reduce.test.js` | 5 | 0 | 0 |
| filter — additional | `tests/other/filter.test.js` | 3 | 2 | 0 |
| isEmpty — additional | `tests/other/isEmpty.test.js` | 11 | 0 | 0 |
| slice — additional | `tests/other/slice.test.js` | 8 | 0 | 0 |
| toInteger — additional | `tests/other/toInteger.test.js` | 7 | 0 | 0 |
| upperFirst — additional | `tests/other/upperFirst.test.js` | 5 | 0 | 0 |
| chunk — additional | `tests/other/chunk.test.js` | 3 | 3 | 0 |
| defaultTo — additional | `tests/other/defaultTo.test.js` | 6 | 1 | 0 |

Baseline vs AI (clamp/toNumber only): see Phase 3 comparison in local `TEST_RESULTS.md` and `tests/ai-assisted/AI_USAGE.md`.

## 3. Coverage (selected files only)

**Scope:** ten public sources listed in Part 1 priority table. **Not** whole-library coverage.

| Metric (Vitest V8, selected files) | Value |
|---|---|
| Statements | 100% (84/84) |
| Branches | 84.52% (71/84) |
| Functions | 100% (9/9) |
| Lines | 100% (84/84) |

**Quality-gate metric used:** statement/line coverage of the ten selected files (≥80% target).  
Coveralls UI aggregate ~92.26% (includes branch contribution in their aggregate); lines 100%, branches 84.52%; **10 files**; no `.internal`.

## 4. Confirmed defects and scenario impact

Issue URLs: **not published yet** — drafts in [`ISSUE_DRAFTS.md`](ISSUE_DRAFTS.md).

| Defect | Severity | Unresolved | SC-01 | SC-02 | SC-03 |
|---|---|---|---|---|---|
| `clamp` inverted comparisons | High | Yes | High risk (bounds) | Possible cart qty bounds | Possible numeric field bounds |
| `filter` empty → `[[]]` | High | Yes | High risk (search/filter) | Low/indirect | Low |
| `chunk` broken multi-chunk | High | Yes | High risk (pagination) | Low | Low |
| `defaultTo` ignores `NaN` | Medium | Yes | Low | Possible totals/defaults | Medium (product defaults) |

Unresolved severity counts: **High: 3**, **Medium: 1**, **Critical filed as GitHub issues: 0** (drafts only).  
No ambiguous-contract items were reclassified as pass; failing oracles kept.

## 5. AI usage (summary)

- Part 1 baseline **cases**: student design; **code** implementation AI-assisted (Cursor).
- Phase 3 AI suites: prompts + disclosure in `tests/ai-assisted/AI_USAGE.md` (same-chat baseline awareness).
- Phase 4 `tests/other`: AI-assisted design/implementation (`tests/other/README.md`).
- Comparison finding: AI suite reconfirmed `clamp` defect via JSDoc examples; baseline better for radix strings; AI broader on `toNumber` types.

## 6. CI and Coveralls evidence

| Evidence | URL / status |
|---|---|
| Actions run | https://github.com/AleksiSko/COMP.SE.200-CI-Assignment/actions/runs/46631712534 — **failure** (tests) |
| Coveralls report | https://coveralls.io/github/AleksiSko/COMP.SE.200-CI-Assignment — **available** |
| Badge | in `README.md`; SVG https://coveralls.io/repos/github/AleksiSko/COMP.SE.200-CI-Assignment/badge.svg?branch=main |

Screenshots: request from student if the course PDF requires images; do not fabricate.

## 7. Part 1 quality targets — actual status

| Target | Actual status |
|---|---|
| 100% selected test pass rate | **Not met** (14/91 failing; failures retained as defect evidence) |
| ≥80% coverage of selected applicable files | **Met** (100% lines/statements; also ≥80% branches) — metric clarified as selected-file line/statement coverage |
| Zero unresolved critical/high defects | **Not met** (3 high + 1 medium open; issues not closed/fixed) |
| Successful GitHub Actions run | **Not met as green CI** — workflow runs correctly but concludes **failure** due to failing tests |
| Available Coveralls report | **Met** |

Targets were not lowered retroactively.

## 8. Reuse in the hypothetical store

Exercised helpers such as `toNumber`, `reduce`, `isEmpty`, `slice`, `toInteger`, and `upperFirst` behaved as documented for the tested cases and can support limited reuse **with caution**.

`clamp`, `filter`, `chunk`, and `defaultTo` (NaN path) are **not safe** to rely on for SC-01–SC-03 without fixes or wrappers.

Remaining risks: untested branches (e.g. buffers/typed arrays in `isEmpty`), dependency correctness outside selected files, no UI/backend/payment/E2E coverage.

**This does not make an e-commerce application production-ready.** UI, backend, payment, and end-to-end store behavior were outside executable scope.

## 9. Submission reminders (student)

- Final PDF: Part 2 report + appended Part 1 plan + real screenshots/links.
- ZIP naming: `groupnumber_studentnumber1_studentnumber2_2026_part2.zip` (confirm real group IDs).
- ZIP must **not** contain source/test scripts (those stay on GitHub).
- Personal reflection: write without AI.
