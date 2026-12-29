# College Attendance & Bunk Calculator

A simple, zero-dependency web app to calculate your current attendance percentage and see how many classes you can safely miss—or need to attend in a row—to hit a target threshold[cite: 4, 5, 6].

## Features

- **Attendance Percentage:** Calculates your current attendance percentage from total classes held and attended[cite: 4, 5].
- **Bunk Planner:** Shows how many classes you can safely skip while staying above your required percentage (including a `0%` target edge case)[cite: 4, 5].
- **Recovery Planner:** Calculates how many consecutive classes you need to attend to recover a deficit, and flags when `100%` is no longer mathematically possible[cite: 5].
- **Input Validation & Feedback:** Guards against negative/non-integer counts, attended classes exceeding total classes, and zero total classes, with accessible `aria-live` status updates[cite: 4, 5, 6].

## Project Structure

- `index.html` — Form layout and result container[cite: 4]
- `script.js` — Validation, attendance math, and DOM updates[cite: 5]
- `style.css` — Card styling, status colors, and responsive layout[cite: 6]

## Getting Started

No build step or dependencies are required[cite: 4, 5, 6]. Keep `index.html`, `script.js`, and `style.css` in the same folder and open `index.html` in any modern browser[cite: 4, 5, 6].
