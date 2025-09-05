# WordPress Shortcode Tester

A simple web app to test WordPress shortcodes for Latin text with glosses and grammar highlights.

## Files Included
- `index.html` - Main application file
- `styles.css` - Styling and layout
- `script.js` - JavaScript functionality

## How to Use

1. **Open `index.html`** in your web browser (Chrome, Firefox, Safari, Edge)
2. **Paste text with shortcodes** in the left pane
3. **Click bold words** in the middle pane to highlight glosses
4. **Use toggle switches** in the Grammar Highlights tab

## Shortcode Format

### Latin Glosses
```
[latin]word((gloss definition))[/latin]
```
Example: `[latin]amor((love))[/latin]`

### Grammar Highlights
```
[latin-highlight id="highlight1"]content to highlight[/latin-highlight]
```
Example: `[latin-highlight id="highlight1"]This will be highlighted[/latin-highlight]`

## Troubleshooting

If the layout appears broken:

1. **Make sure all files are in the same folder**
2. **Try refreshing the page** (Ctrl+F5 or Cmd+Shift+R)
3. **Check browser console** for any error messages (F12 → Console tab)
4. **Try a different browser** (Chrome, Firefox, Safari, Edge)

## Sample Text to Test

Copy and paste this into the left pane:

```
[latin]amor((love))[/latin] is a powerful emotion that drives many actions.
[latin-highlight id="highlight1"]This text will be highlighted[/latin-highlight] when you toggle the switch.
[latin]pax((peace))[/latin] is what we all seek.
[latin-highlight id="highlight2"]Another highlightable section[/latin-highlight] for testing.
```
