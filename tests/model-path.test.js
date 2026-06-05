import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const filesToCheck = [
  'examples/07_simple-agent/simple-agent.js',
  'examples/08_simple-agent-with-memory/simple-agent-with-memory.js'
];

const expectedModelName = 'hf_Qwen_Qwen3-1.7B.Q8_0.gguf';

describe('Model path correctness', () => {
  for (const file of filesToCheck) {
    it(`${file} uses the correct model filename`, () => {
      const fullPath = path.join(root, file);
      const content = fs.readFileSync(fullPath, 'utf-8');
      // Ensure the file contains the expected model name and not the old one
      assert.ok(content.includes(expectedModelName),
        `Expected ${file} to contain model path with "${expectedModelName}"`);
      assert.ok(!content.includes('Qwen3-1.7B-Q8_0.gguf'),
        `Expected ${file} to NOT contain old model name`);
    });
  }
});
