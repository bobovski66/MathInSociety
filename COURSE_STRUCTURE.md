# Course presentation structure

The course homepage is the source of the weekly resource links and assessment configuration. Preserve those URLs, assessment IDs, storage keys and the mathematical code when making presentation changes.

## Shared assets

- `assets/course/tokens.css`: common light palette; the homepage retains its independent explicit dark-theme option.
- `assets/course/base.css`: common page typography, cards, navigation, forms, tables, responsive and print styles.
- `assets/weekN/weekN.css`: imports the base theme and contains only week-specific additions.
- `assets/course/explorer.css`: the shared desktop control rail and output workspace. Use `course-explorer` on the main container, `course-workspace` on each interactive experiment, `course-rail` on the controls, and `course-stage` on the results. Below 900px, the columns stack. Keep labels, input IDs and JavaScript hooks stable.
- `assets/course/responses.js`: fallback for expanding written responses when native CSS field sizing is unavailable. Existing answer-saving logic remains separate.
- `assets/course/legacy.css`: compatibility for the custom Week 8 and 9 templates; retain their specialized diagrams and interactions.
- `assets/course/atlas.css` and `assets/week5/history.css`: palette/navigation adaptations for the specialist lecture atlas and history timeline. Their visualization-specific layouts remain intact.
- `assets/capstone/`: concluding module presentation, model and response logic, kept separate from the weekly grading system.

## New pages

Reuse the existing header, module navigation, main wrapper and hero from a current course page. Mark the current resource with `aria-current="page"`. Use the shared stylesheet; add only styles specific to a mathematical visualization or activity. Keep controls labelled and accessible by keyboard, and provide a mobile layout and printable tables where already supported.

Do not change question wording, answers, model equations, defaults, grading, required work, or saved-response keys in a structural pass. Verify all of these separately when editing content in a later term.
