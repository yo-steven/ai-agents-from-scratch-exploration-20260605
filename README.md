# ai-agents-from-scratch-exploration-20260605

This repo is a learning experiment by Steven Li based on [pguso/ai-agents-from-scratch](https://github.com/pguso/ai-agents-from-scratch).

It is not affiliated with the original project. It records one day's experiment with the codebase.

## What's different from upstream

- Changed the hardcoded model path in `examples/07_simple-agent/simple-agent.js` from `Qwen3-1.7B-Q8_0.gguf` to `hf_Qwen_Qwen3-1.7B.Q8_0.gguf`. (1 line)
- Changed the same hardcoded model path in `examples/08_simple-agent-with-memory/simple-agent-with-memory.js` to the same corrected filename. (1 line)
- Added a new file `tests/model-path.test.js` that reads both modified source files and asserts they contain the new filename and no longer contain the old one. (~45 lines)
- Total: 3 files changed, roughly +45 lines (mostly the new test).

## Status

This repo is not maintained. Issues filed here will not be addressed. If you want the maintained version of the project, use [the upstream repo](https://github.com/pguso/ai-agents-from-scratch).

If something here is useful, port it upstream yourself or open an issue on the upstream repo with a link to this work.



## License

No upstream license file was detected.

## Upstream attribution

Original project: pguso/ai-agents-from-scratch
Upstream commit at fork time: 656ad9ff2dd571b71bf999c8887841fbe6c5becb
