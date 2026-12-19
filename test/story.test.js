// test/story.test.js
const assert = require('assert');
(async () => {
  const mod = await import('../src/story.js');
  assert.strictEqual(typeof mod.showStory, 'function', 'showStory should be exported');
  assert.ok(mod.STORY_TEXT.includes('The Third Parent'), 'STORY_TEXT should contain the film title');
  assert.ok(mod.STORY_TEXT.includes('Rob Lowe'), 'STORY_TEXT should mention Rob Lowe');
  assert.ok(mod.STORY_TEXT.includes('Crispin Glover'), 'STORY_TEXT should mention Crispin Glover');
  console.log('story module test passed');
})();
