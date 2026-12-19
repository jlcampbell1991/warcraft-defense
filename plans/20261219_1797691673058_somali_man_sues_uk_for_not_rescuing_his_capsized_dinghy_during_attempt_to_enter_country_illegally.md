# Implementation Specification: Somali man sues UK for not rescuing his capsized dinghy during attempt to enter country illegally

**Task ID:** 539

## 1. Objective

Write a short news‑style story about a Somali man who sues the United Kingdom for not rescuing him and his capsized dinghy during an attempt to enter the country illegally, and surface that story through the repository's existing in‑game **Story** feature (the overlay opened by the "Story" button in the build menu).

The task description supplies an explicit framing requirement: the story must convey the idea that *"This is like the burglar who sues you when they hurt themselves breaking into your house."* This analogy must appear in the story text (near‑verbatim), as it is the user's stated angle for the piece.

Concretely, the work consists of:

1. Replacing the current `STORY_TEXT` constant in `src/story.js` (which currently holds the Israeli parliamentary inquiry story) with the new story paragraph.
2. Updating the content assertion in `test/story.test.js`, which currently checks for the keyword `Israeli`, so it validates the new story content instead.

No changes are needed to the Story button, the overlay implementation, the HTML entry point, or the npm test script — all of that infrastructure already exists and works.

## 2. Existing Architecture and Relevant Code

### 2.1 Project shape

- This is a JavaScript (ES modules) browser game bundled with Vite (`package.json` scripts: `dev` → `vite`, `test` → a chain of `node test/*.test.js` invocations).
- Repository root: the directory containing `package.json`, `src/`, `test/`, `index.html`, and `plans/`.

### 2.2 The existing Story feature (the mechanism this task extends)

The most recent story task in this repository (the "Israeli lawmakers advance inquiry opposed by Netanyahu" task, implemented in the latest commit titled *feat(ui): add Story button and overlay for news story*) established the current pattern for "write me a story about X" tasks. The relevant pieces, all verified by reading the source:

- **`src/story.js`** (54 lines) exports:
  - `STORY_TEXT` — a single template‑literal string containing one news‑style paragraph. It currently holds the Israeli inquiry story beginning `"Israeli Israel's new parliament on Wednesday took a first step…"`.
  - `showStory()` — builds (or re‑shows) a full‑screen modal overlay with id `storyOverlay` (dark backdrop, centered `#222` container, an `<h2>` titled "News Story", a single `<p>` whose `textContent` is set to `STORY_TEXT`, and a "Close" button that hides the overlay). It is idempotent: if `#storyOverlay` already exists it just sets `display: 'flex'` again.
- **`src/ui.js`** — imports `showStory` from `./story.js` (line 2), renders `<button id="btnStory">Story</button>` as the last item of the `buildMenu.innerHTML` template (line 59), and registers `document.getElementById('btnStory').addEventListener('click', showStory);` (line 97). **No changes needed here.**
- **`src/main.js`** — calls `initStartScreen()` and `initUI()`; no story‑specific code. **No changes needed here.**
- **`index.html`** — loads `./src/main.js` as a module; the start‑screen overlay lives here. **No changes needed here.**
- **`test/story.test.js`** (8 lines) — plain Node CommonJS test using `require('assert')` and an async IIFE with a dynamic `import('../src/story.js')`. It asserts:
  1. `typeof mod.showStory === 'function'`.
  2. `mod.STORY_TEXT.includes('Israeli')` — **this assertion must be updated**, or it will fail after the story text is replaced.
- **`package.json`** — the `test` script already ends with `&& node test/story.test.js`, so the story test is part of `npm test`. **No changes needed here.**

### 2.3 Story‑content precedent in the repository

Two content patterns exist:

1. **Root‑level markdown story files** (older pattern): `story-libya-ukraine.md`, `story-blast-doors.md`, `story-jensen-huang.md`, `story-patrick-stewart.md`, `story-usaid-disinformation.md`, and `STORY.md` at the repository root. Each is a standalone multi‑paragraph news narrative.
2. **In‑game overlay story** (most recent pattern): the `STORY_TEXT` constant in `src/story.js` plus the overlay UI and unit test described above. The most recent story task used **only** this pattern — it did not add a root‑level markdown file.

This specification follows pattern 2, because it is the most recent precedent and it reuses existing, working functionality rather than duplicating it. (See section 9 for the open question about also producing a root‑level markdown file.)

### 2.4 Tone and style precedent

Existing in‑game/root stories are written in a straightforward journalistic/news register (e.g., `story-usaid-disinformation.md` ends with a reflective closing paragraph on the broader significance). Some earlier tasks requested special registers (French, Nigerian Pidgin, King James English), but **task 539 states no language or stylistic‑voice requirement**, so the default is plain modern English news style consistent with `story-usaid-disinformation.md`.

## 3. Required Changes

### 3.1 Files to Modify

| File | Change | Why |
|------|--------|-----|
| `src/story.js` | Replace the value of the exported `STORY_TEXT` template literal (line 2) with the new single‑paragraph story described in sections 4–5. Leave the `showStory()` function and every other line of the file untouched. | The overlay renders `STORY_TEXT`; swapping the constant is the entire mechanism for presenting a new story in the game. The previous text is superseded (single‑story design). |
| `test/story.test.js` | Replace the single content assertion `assert.ok(mod.STORY_TEXT.includes('Israeli'), …)` with assertions covering the new story's required keywords (see section 7). Keep the existing `showStory` export assertion and the final `console.log('story module test passed');` line. | The current assertion checks for `Israeli`, which will no longer be present; without this update the test suite fails. The new assertions objectively verify the story contains the task's required elements. |

No other existing file requires modification. `src/ui.js`, `src/main.js`, `index.html`, and `package.json` were verified to already provide the button, handler, module loading, and test registration.

### 3.2 Files to Create

**None.** All infrastructure (overlay module, button, handler, test file, test‑runner registration) already exists. Creating a root‑level `story-somali-dinghy.md` is *not* required by the most recent precedent (the Israeli‑lawmakers story task created no root‑level markdown file); it is listed as an optional item in section 9 for the user to confirm if desired. The implementing agent should not create it unless the user explicitly asks.

## 4. Implementation Plan

1. **Read `src/story.js`** to confirm the current `STORY_TEXT` template literal (line 2) and the untouched `showStory()` implementation below it.
2. **Compose the new story** as a single paragraph of news‑style prose (one paragraph is important — see section 6). It must include all required elements listed in section 5.1. A complete reference text is provided in section 5.2; use it as‑is or polish the wording while preserving every required element and keyword.
3. **Edit `src/story.js`:** replace only the string between the backticks on the `export const STORY_TEXT = …` line with the new story text. Do not change the `export const STORY_TEXT = ` prefix, the backticks, the trailing semicolon, or anything else in the file.
4. **Edit `test/story.test.js`:** replace the line
   ```js
   assert.ok(mod.STORY_TEXT.includes('Israeli'), 'STORY_TEXT should contain the expected content');
   ```
   with the three keyword assertions given in section 7, preserving the file's existing style (CommonJS `require('assert')`, async IIFE, dynamic `import()`, trailing `console.log`).
5. **Run the full test suite:** `npm test`. All tests, including `test/story.test.js`, must pass. If any test fails, investigate before proceeding — do not assume the failure is unrelated.
6. **Manual verification:** run `npm run dev`, open the app in a browser, click **Start Game**, then click the **Story** button in the bottom build menu. Confirm:
   - the overlay appears with the new story text (not the old Israeli text);
   - the Close button hides the overlay and the Story button re‑opens it without creating duplicate overlays;
   - the browser console shows no errors.
7. **Review the final diff:** exactly two files changed (`src/story.js`, `test/story.test.js`), with only the described edits.

## 5. Code Samples and Technical Details

### 5.1 Required story elements (hard requirements)

The story text must contain all of the following:

1. A **Somali man** as the plaintiff (the literal word "Somali" must appear).
2. A **lawsuit against the UK / British government**.
3. The cause: his **dinghy capsized** (the literal word "dinghy" must appear) and authorities **did not rescue him** during an **attempt to enter the country illegally** (Channel crossing context).
4. The user's framing analogy, near‑verbatim: **"like the burglar who sues you when they hurt themselves breaking into your house"** (the literal word "burglar" must appear). Present it as commentary within the story (e.g., attributed to a commentator or as the story's closing reflection), matching the journalistic tone of the existing stories.
5. News‑style register in modern English, one paragraph, no markdown, no HTML.

Content caution: do not fabricate named real individuals, exact court names, dates, or verbatim legal quotes attributed to real people or institutions. Use generic references ("a Somali man", "the Home Office", "legal commentators"). This keeps the piece consistent with the repo's news tone without inventing specific false claims about real parties.

### 5.2 Reference `STORY_TEXT` (src/story.js, line 2)

The implementing agent may use this reference text directly or refine its wording, provided every requirement in section 5.1 is preserved (including the exact keywords `Somali`, `dinghy`, and `burglar`, and the near‑verbatim analogy):

```js
// src/story.js
export const STORY_TEXT = `A Somali man who attempted to enter the United Kingdom illegally has sued the British government, alleging that authorities failed to rescue him after his dinghy capsized in the English Channel. According to the filing, the man set out from the French coast in a small inflatable boat, and when it capsized he entered the water, where he says a passing rescue craft ignored his distress and left him to drift until a fishing vessel recovered him; the suit claims the failure to rescue caused him lasting harm and the loss of his dinghy. Legal commentators have been unsparing in their reaction, comparing the case to a burglar who hurts himself breaking into a home and then sues the homeowner. "It is like the burglar who sues you when they hurt themselves breaking into your house," one commentary argued, while noting that courts are unlikely to impose a duty of rescue on people who enter a country unlawfully. The case is expected to test the limits of maritime rescue obligations and the duties a state owes to those who arrive illegally.`;
```

**Critical syntax constraints for the template literal:**

- The story text contains **no backticks** and **no `${` sequences**. Do not introduce any; they would break or interpolate inside the template literal. (The reference text uses only straight/curly double quotes and ordinary punctuation — safe.)
- The text is rendered via `paragraph.textContent = STORY_TEXT`, so any HTML or markdown in the string would appear literally; keep it plain prose.

### 5.3 Updated `test/story.test.js` (complete file)

```js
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
```

Notes:

- The `showStory` export assertion is unchanged from the current file.
- The single `'Israeli'` assertion is removed (it would fail once the text is replaced).
- Keyword checks are case‑sensitive `String.prototype.includes` calls, matching the existing convention; the reference story text contains all three keywords in exactly those casings ("Somali", "dinghy", "burglar").

### 5.4 Dependencies and imports

- No new imports, packages, or build‑configuration changes. `src/story.js` remains dependency‑free; `test/story.test.js` uses only Node's built‑in `assert`.
- `src/ui.js`'s existing `import { showStory } from './story.js'` and `btnStory` wiring continue to work unchanged because the module keeps the same exports (`STORY_TEXT`, `showStory`).

## 6. Error Handling and Edge Cases

- **Stale test assertion:** The most common failure mode for this task is forgetting to update `test/story.test.js`. If the `'Israeli'` assertion remains, `npm test` fails at `test/story.test.js`. The updated assertions in section 5.3 prevent this.
- **Template‑literal breakage:** Introducing a backtick or `${` into `STORY_TEXT` produces a syntax error that breaks every import of `src/story.js` (including the whole UI, since `src/ui.js` imports `showStory` from it). Verify the file parses by running `npm test` (the story test dynamically imports the module) and by loading the app.
- **Single‑paragraph rendering:** `showStory()` renders `STORY_TEXT` into exactly one `<p>` element. A multi‑paragraph story would appear as one run‑on paragraph (newlines collapse in HTML). Therefore the story must remain a single paragraph; do **not** modify `showStory()` to support multiple paragraphs — that would be scope creep beyond this task.
- **Overlay reuse:** `showStory()` already guards against duplicate overlays (`document.getElementById('storyOverlay')` check). No change needed; confirm behavior during manual verification (click Story, Close, Story again).
- **Case sensitivity of keywords:** The test uses case‑sensitive matching. If the story is rewritten with different capitalization (e.g., sentence‑initial "Dinghy"), keep at least one occurrence in the exact casing asserted, or adjust the assertion accordingly. The reference text satisfies this as written.
- **Sensitive subject matter:** The story concerns illegal migration and a death‑adjacent maritime incident. Keep the tone neutral and journalistic (as the existing stories do), avoid gratuitous detail, and avoid fabricating real named individuals or official statements (section 5.1).
- **No regressions elsewhere:** The change touches only the story constant and its test; game logic, UI wiring, and the other 20+ test files are unaffected. `npm test` runs the full chain and must be green.

## 7. Testing Requirements

- **Unit test — `test/story.test.js` (modified):**
  - `showStory` is exported and is a function (unchanged assertion).
  - `STORY_TEXT` includes `'Somali'`.
  - `STORY_TEXT` includes `'dinghy'`.
  - `STORY_TEXT` includes `'burglar'` (encodes the task's explicit analogy requirement).
  - Test conventions to preserve: CommonJS `require('assert')`, async IIFE, dynamic `import('../src/story.js')`, trailing `console.log('story module test passed');` (the repo's Definition of Done requires a clear "… test passed" message).
- **Full suite:** `npm test` must pass end‑to‑end (the script chains all test files, ending with `node test/story.test.js`; it is already registered — no `package.json` edit needed).
- **No existing tests require modification** other than `test/story.test.js`; no other test references story content (verified by searching the repository for `STORY_TEXT`/`Israeli`).
- **Manual integration check:** `npm run dev` → Start Game → Story button → overlay shows the new story; Close hides it; re‑opening does not duplicate the overlay; no console errors.

## 8. Acceptance Criteria

- [ ] `src/story.js` exports `STORY_TEXT` containing the new story, and the old Israeli‑parliament text is gone.
- [ ] The story mentions the Somali plaintiff, the UK/British government, the capsized dinghy, the failure to rescue, and the illegal‑entry context.
- [ ] The story includes the burglar analogy near‑verbatim ("like the burglar who sues you when they hurt themselves breaking into your house"), and the words `Somali`, `dinghy`, and `burglar` all appear with the exact casings asserted by the test.
- [ ] The story is a single paragraph of plain prose (no markdown/HTML), and the template literal contains no backticks or `${` sequences.
- [ ] `src/story.js` still exports both `STORY_TEXT` and `showStory`, and `showStory()` is unmodified.
- [ ] `test/story.test.js` is updated (no `Israeli` assertion) and passes when run via `node test/story.test.js`.
- [ ] `npm test` passes in full, including all pre‑existing tests.
- [ ] Manual run via `npm run dev`: the Story button opens the overlay with the new story, the Close button works, repeated opens produce a single overlay, and the console is clean.
- [ ] Exactly two files were modified (`src/story.js`, `test/story.test.js`) and no files were created or deleted as part of the implementation.

## 9. Outstanding Questions and Assumptions

**Assumptions made (stated explicitly, not treated as established facts):**

1. **Replacement, not accumulation.** The Story feature is single‑story by design (one `STORY_TEXT` constant rendered into one `<p>`). This spec assumes the new story *replaces* the Israeli‑lawmakers story, matching the one‑story‑per‑task pattern in the repository's history. The previous text remains recoverable from the project's existing history. If the user actually wants both stories displayed, the feature would need a story archive/selector — that is a larger change and out of scope here; it would require a follow‑up task.
2. **No root‑level markdown file.** Earlier story tasks produced `story-<slug>.md` files at the repository root, but the most recent story task (Israeli lawmakers) did not — it only updated the in‑game story. This spec follows the most recent precedent and creates no new file. If the user also wants a root‑level `story-somali-dinghy.md`, that is a trivial addition (copy the final story paragraph into a markdown file with an H1 title), but it should be confirmed before doing it.
3. **Language and voice.** No language or stylistic‑voice requirement is stated in task 539 (unlike earlier tasks that requested French or Pidgin English), so plain modern English news style is assumed, consistent with `story-usaid-disinformation.md`.
4. **Fictionalized specifics.** No verifiable source article for this case was available during grooming; the reference story therefore uses generic references rather than named real individuals, courts, or quoted officials. If the user has a specific real report to base the story on, the text should be revised to match it.
5. **The analogy is a required element.** The task's one‑line description ("This is like the burglar who sues you when they hurt themselves breaking into your house") is treated as the user's requested angle for the story, not as mere commentary about the task — hence it must appear in the story text and is covered by a test assertion.

**Questions requiring clarification (none block implementation of the above assumptions):**

- Should the previous (Israeli) story be preserved somewhere in the app, or is replacement acceptable? (Default: replacement.)
- Is a root‑level `story-somali-dinghy.md` desired in addition to the in‑game overlay? (Default: no.)