# Frontend Mentor - Dictionary web app solution

This is a solution to the [Dictionary web app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/dictionary-web-app-h5wwnyuKFL). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Running locally](#running-locally)
  - [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Search for words using the input field
- See the Free Dictionary API's response for the searched word
- See a form validation message when trying to submit a blank form
- Play the audio file for a word if it's available
- Switch between serif, sans serif and monospace fonts
- Switch between light and dark themes
- Have the correct colour scheme chosen for them based on their computer preferences

### Features

- **Word search** – type a word and press <kbd>Enter</kbd> or the search icon. The word is trimmed and lowercased, then looked up in the Free Dictionary API.
- **Full entry** – the word, its phonetic spelling, and a section for every part of speech with its definitions, example sentences and synonyms, plus a link to the source.
- **Validation and empty states** – an empty search gets a red outline and "Whoops, can't be empty…". A word that isn't found shows a "No Definitions Found" message.
- **Pronunciation** – the play button finds the audio file on Wikimedia Commons from the entry's source link and plays it. It brightens on hover and while pressed.
- **Font switcher** – a dropdown with _Sans Serif_, _Serif_ and _Mono_. It changes the font of the whole app, with line heights tuned for each typeface, and the choice is remembered. The menu closes when you pick a font or click outside it.
- **Light and dark themes** – a toggle switch with a moon icon. The choice is remembered, and on a first visit the app follows the system setting.
- **Responsive layout** – the layout and text sizes adapt from mobile to tablet and desktop.
- **Focus states** – a shared focus ring (a purple ring with an offset) on every interactive element.

### Screenshot

![Desktop view, light theme, with a definition](./preview/desk-light-data.png)
![Tablet view, light theme, with a definition](./preview/tab-light-data.png)
![Mobile view, light theme](./preview/mob-light.png)
![Mobile view, light theme, with a definition](./preview/mob-light-data.png)
![Mobile view, light theme, empty search error](./preview/mob-light-empty.png)
![Mobile view, light theme, word not found](./preview/mob-light-notfound.png)
![Mobile view, light theme, font menu](./preview/mob-light-font.png)
![Mobile view, dark theme](./preview/mob-dark.png)
![Mobile view, dark theme, with a definition](./preview/mob-dark-data.png)
![Mobile view, dark theme, empty search error](./preview/mob-dark-empty.png)
![Mobile view, dark theme, word not found](./preview/mob-dark-notfound.png)
![Mobile view, dark theme, font menu](./preview/mob-dark-font.png)

### Links

- Solution URL: [on GitHub](https://github.com/AristarhMD/dictionary-web.git)
- Live Site URL: [on Netlify](https://dictionary-web-vn.netlify.app)

### Running locally

No API key is needed. The [Free Dictionary API](https://dictionaryapi.dev/) and the Wikimedia Commons API are both called without one.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# lint the code
npm run lint

# create a production build in dist/
npm run build

# preview the production build
npm run preview
```

### Project structure

```
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── preview                        # Screenshots used in this README
├── public
│   └── images                     # Favicon and icon files
└── src
    ├── main.jsx                   # App entry point
    ├── App.jsx                    # State, API request, header (font and theme toggles), search form, results
    ├── index.css                  # Tailwind import, theme and per-font tokens, text presets
    ├── assets                     # Default Vite template files (not used)
    └── components
        ├── AudioButton.jsx        # Pronunciation button
        └── Meaning.jsx            # One part of speech: definitions, examples, synonyms
```

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library (`useState`, `useEffect` and `useRef`)
- [Vite](https://vite.dev/) - Dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) - Utility-first styling with design tokens defined in CSS
- CSS custom properties - Font-specific line heights and letter spacing
- CSS `light-dark()` - One set of colour tokens for both themes
- Fetch API with `async` / `await`
- `HTMLAudioElement` - Playing the pronunciation
- `localStorage` - Remembering the theme and the font
- Flexbox
- Mobile-first workflow
- [ESLint](https://eslint.org/) - Flat config with the React Hooks and React Refresh rules
- [Inter](https://fonts.google.com/specimen/Inter), [Lora](https://fonts.google.com/specimen/Lora) and [Inconsolata](https://fonts.google.com/specimen/Inconsolata) - Typefaces from Google Fonts
- APIs: [Free Dictionary API](https://dictionaryapi.dev/) (entries) and the [Wikimedia Commons API](https://www.mediawiki.org/wiki/API:Main_page) (audio files)

### What I learned

**Switching fonts with a data attribute and CSS variables.** Each font has a block of variables: the font family, plus line heights and letter spacing tuned for that typeface. The text presets only read the variables, and the app switches font by changing one `data-font` attribute on `<html>`:

```css
[data-font="sans"] {
  --font-app: var(--font-sans);
  --lh-1: 120%;
  --lh-7-r: 120%;
}

[data-font="mono"] {
  --font-app: var(--font-mono);
  --lh-1: 105%;
  --lh-7-r: 107%;
  --ls-6: -0.25px;
}

@utility preset-1 {
  font-family: var(--font-app);
  font-weight: 700;
  font-size: 4rem;
  line-height: var(--lh-1);
}
```

```jsx
useEffect(() => {
  document.documentElement.setAttribute("data-font", font);
  localStorage.setItem(FONT_KEY, font);
}, [font]);
```

**Choosing the starting theme.** The initial state is a function, so it runs only once. It prefers the saved choice, then the system setting, then a default. The colours themselves come from `light-dark()` tokens, so components never need `dark:` variants:

```jsx
function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  if (window.matchMedia?.("(prefers-color-scheme:dark)").matches) {
    return "dark";
  }

  return DEFAULT_THEME;
}

const [theme, setTheme] = useState(initialTheme);
```

```css
@theme {
  --color-n8n0: light-dark(var(--color-neutral-800), var(--color-neutral-0));
  --color-n1n9: light-dark(var(--color-neutral-100), var(--color-neutral-900));
}
```

**Fetching data and handling failures.** `fetch` doesn't reject on a 404, so the response is checked with `res.ok` and turned into an error with a friendly message. The `catch` block stores the message, which is what the "No Definitions Found" view displays:

```jsx
const res = await fetch(
  `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
);

if (!res.ok) {
  throw new Error(
    "Sorry pal, we couldn't find definitions for the word you were looking for. You can try the search again at later time or head to the web instead.",
  );
}

const data = await res.json();
setDefinition(data[0]);
```

**Finding an audio file through a second API.** Each phonetic entry links to a Wikimedia Commons page with a `curid` query parameter. That id is sent to the Wikimedia API (with `origin: "*"` to allow the cross-origin request) to get the real file URL, which is then played with an `Audio` object kept in a ref:

```jsx
const pageId = new URL(sourceUrl).searchParams.get("curid");

const params = new URLSearchParams({
  action: "query",
  pageids: pageId,
  prop: "imageinfo",
  iiprop: "url",
  format: "json",
  origin: "*",
});

const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
const data = await res.json();
return data.query.pages[pageId]?.imageinfo?.[0]?.url;
```

**A custom toggle that's still a real checkbox.** The switch is a visually hidden `<input type="checkbox">` plus a styled `<label>`. The `peer` modifiers slide the knob when it's checked and show the focus ring when the hidden input has focus, so it keeps keyboard support and checkbox semantics:

```jsx
<input
  type="checkbox"
  id="themeToggler"
  className="peer opacity-0 absolute -z-1 cursor-pointer"
  checked={theme === "dark"}
  onChange={handleToggleTheme}
/>

<label
  htmlFor="themeToggler"
  className="w-10 h-5 p-0.75 rounded-10 bg-n5p5 cursor-pointer relative after:toggler peer-checked:after:translate-x-5 peer-focus:focus-ring"
></label>
```

### Continued development

- **Request handling**
  - There's no loading state, and no `AbortController`, so a slow earlier response can overwrite a newer one.
  - The word isn't passed through `encodeURIComponent` before it goes into the URL.
  - Only the first entry (`data[0]`) is displayed, although the API can return several entries for the same word.
  - `sourceUrls` is an array but is used directly as the link's `href` and text. That works for one URL; `sourceUrls[0]` or a `map` is safer.

- **Code structure** – `App.jsx` holds the header, both toggles, the search form and the results. Splitting out `FontMenu`, `ThemeToggle` and `SearchForm`, and moving the storage and fetch logic into hooks like `useLocalStorageState` and `useDictionary`, would make it easier to follow.

### Useful resources

- [React documentation](https://react.dev/) - Reference for state, effects and refs.
- [Free Dictionary API](https://dictionaryapi.dev/) - The entries API and its response format.
- [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Main_page) - Querying Wikimedia Commons for file information.
- [MDN: prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) - Detecting the system theme.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) - Covers the v4 CSS-first setup with `@theme` and `@utility`.

## Author

- GitHub - [@Victor Nani](https://github.com/AristarhMD)
- Frontend Mentor - [@Victor Nani](https://www.frontendmentor.io/profile/AristarhMD)
- LinkedIn - [@Victor Nani](https://www.linkedin.com/in/victor-nani-4b7a13179/)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge, the design and the starter assets, and to the Free Dictionary API and Wikimedia Commons for the data and the audio.
