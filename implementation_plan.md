# Implementation Plan

**Objective:** Refactor the SHIFT // STILLS portfolio website to properly separate HTML, CSS, and JavaScript into their respective files, eliminating duplication and following standard web project structure.

The current codebase has CSS styles and JavaScript logic duplicated between inline `<style>`/`<script>` blocks in `index.html` and the external files `visual.css` and `animation.js`. Additionally, `index.html` does not link to either external file, meaning the external files are unused. The Tailwind config is also inline. This refactoring consolidates all CSS into `visual.css`, all JS into `animation.js`, and configures the HTML to properly reference them via `<link>` and `<script src>` tags. The Tailwind CDN script and its config remain in the HTML as they require CDN loading.

[Types]
No new types, interfaces, or data structures are being introduced. This is a refactoring task with zero changes to functionality, logic, or visual output.

[Files]

**Files to be modified:**
1. `e:\ai\portofolio website\visual.css` - Replace existing fragment with the complete consolidated CSS (migrating all inline `<style>` content from `index.html` into this file).
2. `e:\ai\portofolio website\animation.js` - Replace existing fragment with the complete consolidated JS (migrating all inline `<script>` content from `index.html` into this file).
3. `e:\ai\portofolio website\index.html` - Remove the inline `<style>` block (lines 102-125) and the inline `<script>` block (lines 357-397), then add `<link>` to `visual.css` and `<script src>` to `animation.js`. The Tailwind CDN `<script>` and its inline config block must remain in the HTML.

**Files to be deleted:**
- None. All three existing files are retained and updated.

**Files to be created:**
- None. The external files already exist.

[Functions]

No new functions. Functions to be moved:
- `filterPortfolio(category, button)` - Currently duplicated in both `animation.js` and inline `<script>` in `index.html`. Will exist only in `animation.js` after refactoring.
- Anonymous mousedown/mouseup handler on `button, a` elements - Currently duplicated. Will exist only in `animation.js`.

[Classes]

No class modifications.

[Dependencies]

No dependency changes. Tailwind CSS remains loaded via CDN in the HTML head. Google Fonts remain loaded via CDN in the HTML head. Material Symbols remain loaded via CDN in the HTML head.

[Testing]

After refactoring, verify by opening `index.html` in a browser:
- All styles appear identical to before (dark theme, layout, animations, scrollbar, filter transitions)
- Tab filtering (All, Track, Commercial, Video, Grading) works correctly
- Button micro-interactions (scale on press) work correctly
- Navigation and hero section display properly
- Scrollbar styling is applied
- No console errors related to missing styles or scripts

[Implementation Order]

Single-step atomic change. All three files can be updated independently and then verified as a whole.
1. Write consolidated `visual.css` with all CSS from the inline `<style>` block plus the existing `visual.css` content.
2. Write consolidated `animation.js` with all JS from the inline `<script>` block plus the existing `animation.js` content.
3. Update `index.html` to remove inline `<style>` and `<script>` blocks, and add `<link>`/`<script src>` references to the external files.
4. Open `index.html` in browser and verify all functionality and styling remains intact.