import { useState, useEffect, useRef } from "react";
import Meaning from "./components/Meaning";

const THEME_KEY = "theme";
const FONT_KEY = "font";
const DEFAULT_THEME = "light";

function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  if (window.matchMedia?.("(prefers-color-scheme:dark)").matches) {
    return "dark";
  }

  return DEFAULT_THEME;
}

function initialFont() {
  const saved = localStorage.getItem(FONT_KEY);

  return saved ? saved : "sans";
}

function App() {
  const dropdownRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
  const [font, setFont] = useState(initialFont);
  const [word, setWord] = useState(null);
  const [definition, setDefinition] = useState(null);
  const [errorFetch, setErrorFetch] = useState("");
  const [errrForm, setErrorForm] = useState(false);

  // Change of the theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Change of the font
  useEffect(() => {
    document.documentElement.setAttribute("data-font", font);
    localStorage.setItem(FONT_KEY, font);
  }, [font]);

  // Pressing of the dropdown menu
  useEffect(() => {
    function handleClickOuside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setOpenMenu(false);
    }

    document.addEventListener("mousedown", handleClickOuside);

    return () => document.removeEventListener("mousedown", handleClickOuside);
  });

  // Fetching data from the API
  useEffect(() => {
    if (!word) return;

    const gettingDeff = async (word) => {
      try {
        setErrorFetch("");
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
      } catch (error) {
        setErrorFetch(error.message || "Something went wrong.");
        setDefinition(null);
      }
    };

    gettingDeff(word);
  }, [word]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handlerTogglerFonts = (e) => {
    const font = e.target.dataset.font;
    setFont(font);
    setOpenMenu(false);
  };

  const handleSubmitting = (e) => {
    e.preventDefault();
    const value = e.target.word.value.trim().toLowerCase();
    if (value === "") {
      setErrorForm(true);
      e.target.word.value = "";
      return;
    }

    if (value === word) return;

    e.target.word.value = "";
    setErrorForm(false);
    setWord(value);
  };

  return (
    <main className="w-[87.2%] md:w-[89.71%] max-w-184 mx-auto mt-6 md:mt-14.5 mb-16.5 md:mb-26">
      <header className="flex items-center gap-4 md:gap-6 mb-6 md:mb-14">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="34"
          height="38"
          viewBox="0 0 34 38"
        >
          <g
            fill="none"
            fillRule="evenodd"
            stroke="#838383"
            strokeLinecap="round"
            strokeWidth="1.5"
          >
            <path d="M1 33V5a4 4 0 0 1 4-4h26.8A1.2 1.2 0 0 1 33 2.2v26.228M5 29h28M5 37h28" />
            <path strokeLinejoin="round" d="M5 37a4 4 0 1 1 0-8" />
            <path d="M11 9h12" />
          </g>
        </svg>

        {/* Font toggler */}
        <div className="relative ml-auto " ref={dropdownRef}>
          <button
            className="cursor-pointer flex items-center gap-4 text-n8n0 preset-7-bold md:preset-4-bold focus:focus-ring focus:rounded-xs "
            onClick={() => setOpenMenu((prev) => !prev)}
          >
            {font === "sans"
              ? "Sans Serif"
              : font === "serif"
                ? "Serif"
                : "Mono"}
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="8"
                viewBox="0 0 14 8"
                className="stroke-purple-500"
              >
                <path fill="none" strokeWidth="1.5" d="m1 1 6 6 6-6" />
              </svg>
            </span>
          </button>
          {/* Hidden menu for font toggler */}
          {openMenu && (
            <div
              className="absolute z-1 group-hover:block w-full h-full"
              aria-label="Drop down"
              aria-description="Drop down menu for fonts"
              aria-expanded={openMenu}
              aria-live="assertive"
            >
              <div className="absolute z-1 flex flex-col items-start gap-4 py-6 px-4 md:p-6 w-30.5 md:w-45.75 bg-n0n9 shadow-font rounded-16 right-0 top-0 mt-2.5 preset-7-bold md:preset-4-bold">
                <button
                  className="cursoir-pointer hover:text-purple-500 active:text-purple-500 font-sans focus:focus-ring focus:rounded-xs focus:ring-offset-n0n9"
                  data-font="sans"
                  onClick={handlerTogglerFonts}
                >
                  Sans Serif
                </button>
                <button
                  className="cursoir-pointer hover:text-purple-500 active:text-purple-500 font-serif focus:focus-ring focus:rounded-xs focus:ring-offset-n0n9"
                  data-font="serif"
                  onClick={handlerTogglerFonts}
                >
                  Serif
                </button>
                <button
                  className="cursoir-pointer hover:text-purple-500 active:text-purple-500 font-mono focus:focus-ring focus:rounded-xs focus:ring-offset-n0n9"
                  data-font="mono"
                  onClick={handlerTogglerFonts}
                >
                  Mono
                </button>
              </div>
            </div>
          )}
        </div>
        {/* Divider */}
        <span className="w-px h-8 bg-neutral-200"></span>

        {/* Theme Toggler */}
        <div className=" flex items-center gap-2.5 md:gap-5">
          <input
            type="checkbox"
            name="themeToggler"
            id="themeToggler"
            className="peer opacity-0 absolute -z-1 cursor-pointer"
            checked={theme === "dark"}
            onChange={handleToggleTheme}
          />

          <label
            htmlFor="themeToggler"
            className=" w-10 h-5 p-0.75 rounded-10 bg-n5p5 cursor-pointer relative after:toggler  peer-checked:after:translate-x-5 peer-focus:focus-ring"
          ></label>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            className={`${theme === "light" ? "stroke-neutral-500" : "stroke-purple-500"}`}
          >
            <path
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M1 10.449a10.544 10.544 0 0 0 19.993 4.686C11.544 15.135 6.858 10.448 6.858 1A10.545 10.545 0 0 0 1 10.449Z"
            />
          </svg>
        </div>
      </header>

      <form
        className="cursor-pointer relative flex flex-col gap-2 mb-5.5 md:mb-12"
        onSubmit={handleSubmitting}
      >
        <input
          type="text"
          name="word"
          id="word"
          aria-invalid={errrForm}
          className="peer w-full h-12 md:h-16.5 rounded-16 py-4 md:py-5 pl-6 pr-11 bg-n1n9 text-n8n0 preset-5-bold md:preset-3-bold placeholder:opacity-25 ring-inset ring-1 ring-wd active:ring-purple-500 focus:outline-none focus:ring-purple-500  aria-invalid:ring-red-500"
          placeholder="Search for any word…"
        />
        {errrForm && (
          <span className="preset-7-regular md:preset-3-regular text-red-500">
            Whoops, can’t be empty…
          </span>
        )}
        {/* Search button */}
        <button className="absolute top-4 md:top-5.5 right-6 focus:focus-ring focus:rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
          >
            <path
              fill="none"
              stroke="#A445ED"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m12.663 12.663 3.887 3.887M1 7.664a6.665 6.665 0 1 0 13.33 0 6.665 6.665 0 0 0-13.33 0Z"
            />
          </svg>
        </button>
      </form>
      {errorFetch && (
        <section className="mt-16 md:mt-32">
          <div className="text-center">
            <p className="mb-5 md:mb-12 text-6xl">😕</p>
            <p className="preset-3-bold text-n8n0 mb-3 md:mb-5">
              No Definitions Found
            </p>
            <p className="preset-4-regular text-neutral-500">{errorFetch}</p>
          </div>
        </section>
      )}

      {definition && (
        <>
          <section className="flex justify-between items-center">
            <p className="preset-1-m md:preset-1 text-n8n0 flex flex-col gap-2">
              {definition.word}
              <span className="preset-4-regular font-sans md:preset-2-sans  text-purple-500">
                {definition.phonetic}
              </span>
            </p>
            <button className="group cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="75"
                height="75"
                viewBox="0 0 75 75"
              >
                <g fillRule="evenodd">
                  <circle
                    className="fill-purple-500 group-hover:opacity-100
                group-active:opacity-100"
                    cx="37.5"
                    cy="37.5"
                    r="37.5"
                    opacity=".25"
                  />
                  <path
                    className="fill-purple-500 group-hover:fill-neutral-0
                group-active:fill-neutral-0"
                    d="M29 27v21l21-10.5z"
                  />
                </g>
              </svg>
            </button>
          </section>

          <section className="mt-7 md:mt-10 flex flex-col items-start gap-8 md:gap-10">
            {definition.meanings.map((meaning, idx) => (
              <Meaning key={idx} data={meaning} />
            ))}
          </section>

          <section className="pt-8 md:pt-5 mt-8 md:mt-12 border-t border-n2n7">
            <a
              className="flex flex-col md:flex-row gap-1.5 md:gap-5 preset-7-regular underline text-neutral-500 focus:focus-ring focus:rounded-10"
              href={definition.sourceUrls}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source
              <span className="text-n8n0 flex items-center gap-2.5">
                {definition.sourceUrls}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                >
                  <path
                    fill="none"
                    stroke="#838383"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M6.09 3.545H2.456A1.455 1.455 0 0 0 1 5v6.545A1.455 1.455 0 0 0 2.455 13H9a1.455 1.455 0 0 0 1.455-1.455V7.91m-5.091.727 7.272-7.272m0 0H9m3.636 0V5"
                  />
                </svg>
              </span>
            </a>
          </section>
        </>
      )}
    </main>
  );
}

export default App;
