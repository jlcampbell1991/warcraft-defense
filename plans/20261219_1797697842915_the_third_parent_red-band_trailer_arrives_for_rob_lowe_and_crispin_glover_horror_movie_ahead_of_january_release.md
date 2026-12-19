# Implementation Specification: The Third Parent: red‑band trailer arrives for Rob Lowe and Crispin Glover horror movie ahead of January release

## 1. Objective
Replace the placeholder “Somali‑man” news story with the actual **The Third Parent** trailer article text, and update the accompanying unit test so that it validates the new story content. The story must be displayed via the existing `showStory()` overlay when the **Story** button is clicked.

## 2. Existing Architecture and Relevant Code
| File | Role |
|------|------|
| `src/story.js` | Exports a `STORY_TEXT` string and a `showStory()` function that creates an overlay and inserts `STORY_TEXT` into the DOM. |
| `src/ui.js` | Imports `showStory` and attaches it to the **Story** button (`#btnStory`). |
| `test/story.test.js` | Unit‑test that checks `showStory` exists and asserts that `STORY_TEXT` contains three hard‑coded substrings from the old Somali‑man story. |
| `src/ui.js` (line 59) | Adds the **Story** button to the build menu. |
| `test/**/*.test.js` | All tests are executed via `npm test`. The project has no linting/formatting configuration, but existing code follows standard ES‑module style.

The overlay implementation already handles creation, display, and closing of the story window; only the textual content and its verification need to change.

## 3. Required Changes

### 3.1 Files to Modify
| File | Change | Reason |
|------|--------|--------|
| `src/story.js` | Replace the current `STORY_TEXT` constant with the full article text (see **Code Sample** below). The text should be a plain‑text string (no HTML tags) suitable for insertion into a `<p>` element. | Provides the correct story to the user. |
| `test/story.test.js` | Update the three assertions to check for substrings that uniquely identify the new article (e.g., “The Third Parent”, “Rob Lowe”, “Crispin Glover”). Remove the old Somali‑man checks. | Ensures the test validates the new content. |
| *(optional)* `src/story.js` – keep the export of `STORY_TEXT` unchanged (just the value changes). No other files require modification. |

### 3.2 Files to Create
None. All required functionality can be satisfied by editing the two files above.

## 4. Implementation Plan
1. **Edit `src/story.js`**  
   - Replace the multiline template literal starting at line 2 with the new article text.  
   - Preserve the export name `STORY_TEXT`.  
   - Keep the surrounding code unchanged; the overlay will automatically display the new text.

2. **Edit `test/story.test.js`**  
   - Change the three `assert.ok` checks to look for distinct phrases from the new article:  
     - `"The Third Parent"` (title mention)  
     - `"Rob Lowe"` (actor mention)  
     - `"Crispin Glover"` (actor mention)  
   - Ensure the test still verifies that `showStory` is a function.

3. **Run verification**  
   - Execute `npm test` to confirm that all existing tests (including the updated story test) pass.  
   - Manually run the app (`npm run dev`) and click the **Story** button to confirm the overlay shows the new article text.

4. **Commit the changes** (outside the scope of this specification).  

## 5. Code Samples and Technical Details

### 5.1 New `STORY_TEXT` value (to replace the existing one)
```js
export const STORY_TEXT = `A new red‑band trailer has arrived for The Third Parent, the upcoming horror film starring Crispin Glover, Rob Lowe, and Roselyn Sanchez. Based on the viral creepypasta stories by writer Elias Witherow, the film brings one of the internet’s most disturbing horror creations to the big screen, with Glover taking on the role of the sinister Tommy Taffy. The Third Parent will receive a nationwide theatrical release on January 22, 2027, through Bleecker Street.

The movie marks the feature directorial debut of producer David Michaels, who also wrote the screenplay. Bleecker Street acquired the North American distribution rights from Walters Media Group.

The Third Parent takes place amidst a Fourth of July celebration when a disturbing figure named Tommy Taffy emerges, disguising himself as a human to infiltrate a suburban neighborhood and impose authoritarian rule over an unsuspecting family.

Gary Michael Walters is producing the film for Walters Media Group, which retains ownership of the intellectual property. Lowe is producing with Spencer Young for Enfant Terrible, alongside Jonathan Halperyn and Daniel Kresmery for Hero Squared. Executive producers include Jack Roberts for Lesnik Entertainment, Drake Dowd and Kristen Gilot‑Dowd for Dowd Films, and Andrew Karpen and Kent Sanderson for Bleecker Street.

When the film was first announced, Bleecker Street’s Andrew Karpen and Kent Sanderson shared their enthusiasm for the project, saying, “Crispin Glover’s Tommy Taffy will be the next great horror villain. With Gary’s incredible track record as a producer and David’s strong vision, anchored by Rob Lowe and Roselyn Sanchez’ compelling performances, we believe this will be a singular and terrifying theatrical experience.”`;
```
*Notes*  
- The string is a **template literal** (back‑ticks) to allow multiline formatting.  
- No HTML markup; the overlay already wraps the text in a `<p>` element.  
- Preserve the existing `export const STORY_TEXT = …;` line.

### 5.2 Updated `test/story.test.js`
```js
// test/story.test.js
const assert = require('assert');
(async () => {
  const mod = await import('../src/story.js');
  assert.strictEqual(typeof mod.showStory, 'function', 'showStory should be exported');
  // Verify the new article content
  assert.ok(mod.STORY_TEXT.includes('The Third Parent'), 'STORY_TEXT should contain the film title');
  assert.ok(mod.STORY_TEXT.includes('Rob Lowe'), 'STORY_TEXT should mention Rob Lowe');
  assert.ok(mod.STORY_TEXT.includes('Crispin Glover'), 'STORY_TEXT should mention Crispin Glover');
  console.log('story module test passed');
})();
```

## 6. Error Handling and Edge Cases
- **Overflow in overlay:** The new story is longer than the previous one; the overlay already uses `maxWidth: 800px` and `overflow` is not explicitly set. If the text exceeds vertical space, the browser will scroll the page. No code changes needed.
- **Missing `STORY_TEXT` export:** The test will fail if the export name is altered; keep the name unchanged.
- **Encoding issues:** Ensure the file is saved with UTF‑8 encoding to preserve characters like the en‑dash and apostrophes.

## 7. Testing Requirements
| Test File | Requirement |
|-----------|-------------|
| `test/story.test.js` | Updated assertions as shown above; must pass. |
| All other existing tests | Must remain unchanged and continue to pass. |
| Manual verification | Run the dev server, click **Story**, and confirm the overlay displays the new article text without visual glitches. |

## 8. Acceptance Criteria
- [ ] `src/story.js` contains the new `STORY_TEXT` exactly as shown in the code sample.  
- [ ] `test/story.test.js` asserts the presence of “The Third Parent”, “Rob Lowe”, and “Crispin Glover”.  
- [ ] Running `npm test` results in **all** tests passing.  
- [ ] Launching the app (`npm run dev`) and clicking the **Story** button shows the new article text in the overlay.  
- [ ] No other files are modified or created.  

## 9. Outstanding Questions and Assumptions
- **Assumption:** The overlay’s current styling is sufficient for the longer article; no UI changes are required.  
- **Assumption:** No additional unit tests are required beyond the updated `story.test.js`.  
- **Question:** Should the article include a hyperlink to the original JoBlo post? The current UI displays plain text only, so links are omitted. If required, a future enhancement could add HTML parsing, but it is out of scope for this task.  

---  

**Task‑description.md has been written to the repository root and verified to contain the complete specification.**