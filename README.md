# Bubble Guard V.0

A content blocker UI/UX prototype built with vanilla HTML, CSS, and JavaScript. This is a functional simulation of a blocking application—the interface and state management are fully operational, but the actual blocking functionality is not implemented.

## About

Bubble Guard V.0 is a functional UI/UX simulation that explores the core mechanics of a content blocker: creating blocking groups ("bubbles"), managing blocked URLs, toggling blockers on/off, and persisting data locally. This is a proof of concept to validate the user experience and interaction patterns before scaling to a full mobile or desktop application.

**Important:** This is a simulation—no content is actually blocked. The app focuses entirely on the UI, state management, and data persistence.

## Features

- **Create Bubbles** : Create named blocking groups to organize your blocked content
- **Manage URLs** : Add, view, and delete URLs within each bubble
- **Bulk Selection** : Select/deselect multiple URLs at once with a dropdown menu
- **Toggle State** : Enable or disable each bubble with an animated toggle switch
- **Edit Bubbles** : Modify bubble names and their blocked URL lists
- **Delete Bubbles** : Remove bubbles with confirmation
- **Data Persistence** : All bubbles and settings are saved to localStorage
- **URL Validation** : Basic validation to ensure URLs are in a valid format
- **Responsive Design** : Works smoothly on desktop, tablet, and mobile devices

## Tech Stack

- **HTML5** : Semantic markup with accessibility considerations (ARIA attributes, role attributes)
- **CSS3** : Modern layout with flexbox, CSS variables, responsive design, and smooth animations
- **JavaScript (Vanilla)** : No frameworks—pure ES6+ for state management, DOM manipulation, and event handling

## Project Structure

```
Bubble Guard V.0/
├── index.html          # Main HTML file with hero section and app layout
├── style.css           # All styling (reset, typography, components, responsive)
├── scripts/
│   └── app.js          # Complete app logic (state, UI, event handlers)
└── README.md           # This file
```

### File Breakdown

**index.html**
- Hero section with app branding
- Main app container with bubble list
- Modal popup for creating/editing bubbles
- Form for managing blocked URLs

**style.css**
- CSS reset and base styles
- Typography with fluid scaling (clamp)
- Component styles (buttons, forms, bubbles, toggle switch)
- Responsive breakpoints for mobile, tablet, desktop
- Smooth transitions and animations

**scripts/app.js**
- Global state management (bubbles array, selected URLs, editing mode)
- Popup UI logic (open, close, reset)
- Bubble CRUD operations (create, read, update, delete)
- URL list management (add, delete, select/deselect)
- Event listeners and handlers
- localStorage integration for data persistence

## Installation & Usage

### Quick Start

1. Clone or download this repository
2. Open `index.html` in your browser
3. Start creating bubbles and adding URLs

No build process, no dependencies—just open and use.

### How to Use

**Note:** The interface is currently in French. Button labels and UI text are in French, but the functionality is straightforward.

1. **Create a Bubble** : Click "Nouvelle bulle +" button
2. **Name Your Bubble** : Enter a name (max 30 characters)
3. **Add URLs** : Type a URL (e.g., `youtube.com`) and click "Ajouter"
4. **Manage URLs** : 
   - Click a URL to select it
   - Use "Sélectionner ▾" dropdown to select/deselect all
   - Click "Supprimer la sélection" to remove selected URLs
5. **Save** : Click "Valider" to save your bubble
6. **Toggle** : Use the On/Off switch to enable/disable a bubble
7. **Edit** : Click a bubble name to edit it
8. **Delete** : Click the trash icon to remove a bubble

All data is automatically saved to your browser's localStorage.

## Technical Details

### State Management

The app uses a simple but effective state system:

- **`bubbles`** : Main array of bubble objects, persisted in localStorage
- **`arrBlockedValues`** : Set of URLs currently being edited in the popup
- **`selectedUrls`** : Set of URLs selected for deletion
- **`editingId`** : Tracks which bubble is being edited (null = create mode)
- **`isDirty`** : Flags whether changes have been made in edit mode

### Key Functions

**Popup Management**
- `openPopup()` / `closeAndResetPopup()` : Modal visibility
- `fillAndOpenEditPopup()` : Load bubble data for editing
- `resetForm()` : Clear all form state

**Bubble Operations**
- `saveBubble()` : Create new bubble
- `updateBubble()` : Modify existing bubble
- `bubbleDel()` : Delete bubble with confirmation
- `bubbleListRender()` : Render all bubbles to DOM

**URL Management**
- `addItemToList()` : Add URL to blocked list
- `delItemOfList()` : Remove selected URLs
- `selectItemToDel()` : Toggle URL selection
- `urlCheck()` : Validate URL format

**Utilities**
- `syncBtnStateToField()` : Enable/disable buttons based on input
- `sortAlph()` : Sort URLs alphabetically
- `cleanAndFocusField()` : Clear input and refocus

### Data Structure

Each bubble object looks like this:

```javascript
{
  id: 1234567890.123,           // Unique timestamp-based ID
  nameOfBubble: "Social Media", // User-defined name
  blockedEl: ["facebook.com", "twitter.com"], // Array of URLs
  state: true                   // On/Off toggle state
}
```

### localStorage

All bubbles are stored as a JSON string under the key `'bubbles'`. The app loads this on page load and updates it whenever changes are made.

## Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript
- CSS Flexbox
- localStorage API
- CSS Grid (for responsive layouts)

**Tested on:** Chrome

The app should work on Firefox, Safari, and Edge as well, but has only been verified on Chrome.

## Future Enhancements

While this is V.0, potential improvements for future versions could include:

- Actual content blocking functionality
- Browser extension integration
- Cloud sync across devices
- Advanced URL pattern matching (wildcards, regex)
- Scheduling (block during specific times)
- Statistics and analytics
- Dark mode
- Import/export bubble configurations

## License

MIT License - Feel free to use, modify, and distribute this project.

---

**Author:** likma-dev

**Status:** V.0 - Prototype/Learning Project

If you have questions or suggestions, feel free to open an issue or reach out!
