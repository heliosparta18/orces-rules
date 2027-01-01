# Benchmarks

Summary of internal isolated runs comparing `orces` against two lightweight coding-guideline baselines (**Baseline A** and **Baseline B**) and their combined usage (**A + B**). Machine-readable data lives in [`results.json`](results.json).

## Prompt Footprint (`chars / 4`)

| Skill | Lines | Characters | Est. Tokens |
|---|---:|---:|---:|
| Baseline A (lightweight guideline) | 67 | 2,585 | ~646 |
| **`orces` (`v2.0`)** | **33** | **3,981** | **~995** |
| Baseline B (workflow guideline) | 52 | 3,548 | ~887 |
| Combined (Baseline A + B) | 119 | 6,133 | ~1,533 |

## Observed Results

| Metric | Result |
|---|---|
| **File-read selectivity (39–52 file repos)** | **23%–36%** read vs **85%–100%** for baselines |
| **Large multi-domain speed & context** | Up to **28s / 6 turns** and **~27% lower context** on 52-file tasks |
| **Small backend vs combined (A + B)** | **138.9k vs 141.6k** context · **−7.2%** output tokens · **5 vs 6** tool calls |
| **Correctness** | **100% pass rate** across small, trapped backend, and multi-view UI runs |

## Methodology & Limitations

- Identical starter files, test suites, and model per run in fresh isolated contexts.
- Discovery prompts did not reveal target bug file names.
- All tests ran on synthetic repositories up to **52 files**; savings vary by model, host runtime, and prompt caching.
- Field validation on real **200+ file** production repositories (byte-stable `.orces/map.md` and max-1 sub-agent escalation) is still pending.
