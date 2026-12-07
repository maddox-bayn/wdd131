# Otukpo Tech Hub

A three-page school project for aspiring developers in Otukpo and the wider Benue region. The project uses plain HTML, CSS, and JavaScript. The sample events recur weekly and use West Africa Time. Bookmarks, resource submissions, and RSVPs belong to the browser where you save them.

## Run the project

1. Extract the ZIP and open the folder containing index.html in VS Code.
2. Open the VS Code terminal. On Ubuntu or WSL, run `python3 -m http.server 8000 --bind 127.0.0.1`. On Windows with the Python launcher, use `py -m http.server 8000 --bind 127.0.0.1`.
3. Visit http://127.0.0.1:8000/ in your browser. Keep the terminal open during the demonstration. Press Ctrl+C to stop.
4. If you already use the VS Code Live Server extension, you can open index.html with Live Server instead. Use the same address and port on future visits so your saved items remain available.

## Find your way around the code

| File | What it controls |
| --- | --- |
| index.html | Mission, links, session preview, and weekly spotlight |
| resources.html | Category and skill-level selectors, bookmark filter, and results area |
| community.html | Session schedule, RSVP form, and resource submission form |
| styles/site.css | Shared colours, layout, cards, focus indicators, and responsive media queries |
| scripts/data.js | Eight starter resources and three weekly session definitions |
| scripts/site.js | Rendering, filtering, form events, date calculations, and storage |
| images/ | Two original, optimised WebP illustrations bundled with the site |

## Follow one feature from click to screen

Imagine a learner wants a beginner Python course.

1. The learner chooses **Backend/Python** and **Beginner** on the Resources page. A `change` event fires each time a selection changes.
2. In site.js, `setupDirectory()` attaches the event listener to the filter form. The browser runs `renderDirectory()`.
3. Each resource is an object with a title, category, level, address, and description. The `filter()` method goes through the array and keeps entries that meet every active condition. With the starter data, CS50’s Python course matches both choices.
4. The `map()` method passes each match to `resourceCard()`. That function creates HTML elements. Then `replaceChildren()` replaces the previous cards with the new results. The surrounding page stays in place.
5. Clicking **Bookmark** saves the course ID. Clicking it again removes the ID. After refreshing, select **Bookmarked only** to see the saved selection.

## Key implementation choices

### Accessible HTML and forms

The header, navigation, main content, and footer have semantic HTML elements. Each page has one main heading. Every form field has a label, and a keyboard user can jump to the main content with the skip link. The current navigation item has aria-current="page". Status messages use role="status" so screen readers can announce changes.

The RSVP dropdown requires a session. The resource form uses required fields and a URL input. The submit handler calls preventDefault() to keep the page open while it validates and saves the entry. It trims whitespace, accepts HTTP and HTTPS links, checks for a duplicate address, and displays the result. User text is inserted through textContent, so typed markup appears as ordinary text.

### Responsive CSS and PARC

CSS Grid arranges the home page and community columns. Flexbox places navigation items and buttons next to each other. The media queries at 52rem and 36rem stack panels and filters as space gets tighter. The resource directory uses auto-fit so its cards adapt between those breakpoints as well.

- **Proximity** groups each label with its input and each resource with its actions.
- **Alignment** uses a shared page width so headings, navigation, and panels follow consistent edges.
- **Repetition** reuses the same colours, buttons, and card styles across all three pages.
- **Contrast** uses dark body text, a dark primary button, and a visible focus outline against a light background.

### Arrays, functions, and conditional branching

nextSessions() calculates the next occurrence of each session and sorts the results by time. The home page uses slice(0, 2) for a short preview. The community page shows all three sessions. renderSpotlight() selects a resource by week number, so the featured item stays consistent throughout the week.

registerRsvp() checks whether the selected session occurrence is already saved. An if branch shows an existing-RSVP message. The other branch stores the new RSVP and displays a confirmation.

### Template literals and browser storage

The resource submission handler builds a confirmation using backticks and an expression:

```js
status.textContent = `Added “${title}” to your directory on this device.`;
```

The browser substitutes the submitted title for `${title}`. The project uses template literals when assembling output strings.

localStorage stores strings. saveList() uses JSON.stringify() to convert an array to text. readList() uses JSON.parse() to convert it back. Bookmarks, submissions, and RSVPs each have their own key. Clearing the site's browser data removes those entries. Publishing submissions to all visitors would require a shared backend.

### Image performance

Both illustrations are local WebP files with explicit width and height so the browser can reserve their space. The main illustration loads immediately. The lower spotlight image uses loading="lazy", which lets the browser defer its download until it approaches the viewport.

## Short classroom demonstration

1. On Home, point out the weekly spotlight and the two upcoming sessions.
2. On Resources, filter to Backend/Python and Beginner. Bookmark the CS50 course, refresh, and turn on Bookmarked only.
3. On Community, save an RSVP twice. Explain the different confirmation messages.
4. Add a new resource with a unique address, then open the directory and find it. Refresh to show that it persists.
5. Narrow the browser window to phone width. Tab through the navigation and form fields to show the responsive layout and keyboard focus.
