# PR Description — Task 539

## Summary

Replaces the in-game news story with a new story about a Somali man suing the UK government for failing to rescue him and his capsized dinghy during an attempt to enter the country illegally via the English Channel. The story includes the requested framing analogy ("It is like the burglar who sues you when they hurt themselves breaking into your house"), presented as commentary from legal commentators within the story's journalistic tone.

## Changes

### `src/story.js`
- Replaced the value of the exported `STORY_TEXT` template literal with the new single-paragraph story. The previous Israeli parliamentary-inquiry text is superseded (the Story feature is single-story by design).
- `showStory()` and the rest of the file are untouched; the module still exports both `STORY_TEXT` and `showStory`, so the existing Story button/overlay wiring in `src/ui.js` is unaffected.

### `test/story.test.js`
- Removed the now-stale `STORY_TEXT.includes('Israeli')` assertion.
- Added three keyword assertions covering the new story's required elements: `Somali` (the plaintiff), `dinghy` (the capsized dinghy), and `burglar` (the required analogy).
- Preserved existing test conventions (CommonJS `require('assert')`, async IIFE, dynamic `import()`, trailing success log).

## Why

The Story feature (Story button in the build menu → full-screen overlay rendering `STORY_TEXT`) already exists and works; swapping the story constant is the established mechanism for presenting a new story in the game (matching the most recent story task's pattern). The test update keeps the suite green and encodes the task's hard requirements.

## Verification

- `npm test` — full suite passes end-to-end (14 test files, including `story module test passed`).
- Final diff contains exactly the two files above; no files were created, deleted, staged, or committed.
- Manual browser verification (`npm run dev` → Start Game → Story button) was not performed in this environment; the change only swaps a string constant rendered via `paragraph.textContent = STORY_TEXT`, and the module parses and imports cleanly under the test run.

## Notes

- The story uses generic references (no named real individuals, courts, dates, or verbatim quotes attributed to real parties), per the spec's content caution.
- The story is a single paragraph of plain prose containing no backticks or `${` sequences, safe for the template literal and for single-`<p>` rendering.
