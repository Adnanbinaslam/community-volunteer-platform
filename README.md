# Kindred — beginner React version

**For learning React.** Your main `frontend` folder is unchanged.

## What is different here?

| We avoid (hard when new) | We use instead (easier) |
|--------------------------|-------------------------|
| `cn()` helper | `className="one long string"` or `className={"a " + "b"}` |
| `data-testid={\`status-${status}\`}` | No test ids (not needed to learn UI) |
| `const s = colors[status] \|\| colors.DRAFT` | `if / else if` to pick colors |
| `.map()` everywhere | Still use `.map()` sometimes, but also `for` loops |
| Spread `{...s, task}` | Build lists step by step in a `for` loop |
| `styles.js` shared file | Constants at top of each file: `const CARD = "..."` |
| CSS modules / `StaggerFade` | Plain `<div>` |

## Run

```bash
npm install
npm run dev
```

## Read this first

Open **`LEARN.md`** in this folder — short notes on each pattern.

## Files to start reading

1. `src/App.jsx` — routes
2. `src/components/Layout.jsx` — header and footer
3. `src/components/TaskCard.jsx` — props and `if/else`
4. `src/pages/Landing.jsx` — full page example
5. `src/pages/Browse.jsx` — `useState` and filters
