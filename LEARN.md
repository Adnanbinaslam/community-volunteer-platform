# Learning notes (beginner version)

## Why not `data-testid={\`status-${status}\`}`?

That pattern is for **automated tests** (robots clicking the app). It builds a string like `status-APPROVED` from a variable.

When you are learning React, you can skip `data-testid` entirely. It does not change how the page looks.

## Why `if / else` instead of `statusColor[status]`?

Both work. A lookup object is shorter but harder to read at first.

In `TaskCard.jsx` we wrote:

```javascript
function getStatusStyle(status) {
  let label = "Draft";
  let background = "#E8E5DC";

  if (status === "APPROVED") {
    label = "Public";
    background = "#E5EBE2";
  } else if (status === "PENDING") {
    // ...
  }

  return { label, background, color };
}
```

You can see each case in plain English.

## Props — `function TaskCard(props)`

Inside the component:

- `props.task` is the task object passed from the parent
- We could also write `function TaskCard({ task })` later — that is called "destructuring"

## `useState` — memory for the screen

```javascript
const [searchText, setSearchText] = React.useState("");
```

- `searchText` is the current value
- `setSearchText("hello")` updates it and re-renders the page

## Tailwind

Classes like `rounded-lg bg-[#4A6741] px-4 py-2` are utility classes:

- `rounded-lg` — rounded corners
- `bg-[#4A6741]` — green background
- `px-4 py-2` — padding

We store repeated groups in constants at the top of the file:

```javascript
const BTN_GREEN = "rounded-lg bg-[#4A6741] px-4 py-2 text-white";
```

Then: `<button className={BTN_GREEN}>Click</button>`

## String links without template literals

```javascript
const taskUrl = "/task/" + task.id;
```

Same as `` `/task/${task.id}` `` but easier when you are new to JavaScript.

## Other folders

| Folder | Best for |
|--------|----------|
| `frontend` | Your real project |
| `frontend-react-simple` | Plain class names, no `cn()` |
| **frontend-react-beginner** (here) | Easiest to read |
