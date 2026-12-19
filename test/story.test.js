// test/story.test.js
const assert = require('assert');
(async () => {
  const mod = await import('../src/story.js');
  assert.strictEqual(typeof mod.showStory, 'function', 'showStory should be exported');
  assert.ok(mod.STORY_TEXT.includes('Somali'), 'STORY_TEXT should mention the Somali plaintiff');
  assert.ok(mod.STORY_TEXT.includes('dinghy'), 'STORY_TEXT should mention the capsized dinghy');
  assert.ok(mod.STORY_TEXT.includes('burglar'), 'STORY_TEXT should include the burglar analogy');
  console.log('story module test passed');
})();
