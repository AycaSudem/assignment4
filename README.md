\# Dynamic Task Dashboard — Assignment 4



\## 📁 File Organization

\- `index.html`: Basic structure with button, status, and task container.

\- `styles.css`: Minimal styling for tasks and buttons.

\- `taskManager.js`: Defines `Task` (immutable `id`, toggle returns new instance) and `TaskManager` (immutable array operations).

\- `api.js`: Simulates async API call with `setTimeout`.

\- `main.js`: Orchestrates loading, JSON handling, DOM rendering, and event binding.



\## 🧠 Challenges Faced

1\. \*\*Immutability discipline\*\* — Ensuring no array/object mutation required careful use of spread operators and `map`/`filter`.

2\. \*\*Task ID immutability\*\* — Used `Object.defineProperty` correctly to lock `id`.

3\. \*\*JSON round-trip\*\* — Had to remember to `stringify` and `parse` \*before\* creating `Task` instances, as required.

4\. \*\*Event delegation vs. per-element listeners\*\* — Chose direct per-element listeners (allowed) to keep logic simple and explicit.



✅ All requirements met using only vanilla ES6+ JavaScript and DOM APIs.

