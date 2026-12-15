import { useState, useEffect } from "react";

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
  const [theme, setTheme] = useState(initialTheme);
  const [font, setFont] = useState(initialFont);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font", font);
    localStorage.setItem(FONT_KEY, font);
  }, [font]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handlerTogglerFonts = (e) => {
    const font = e.target.dataset.font;
    setFont(font);
  };

  return (
    <main className="w-[87.2%] md:w-[89.71%] max-w-184 mx-auto mt-6 mb-16.5">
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
        <div className="relative ml-auto cursor-pointer group ">
          <p className="flex items-center gap-4 text-n8n0 preset-7-bold md:preset-4-bold ">
            Sans Serif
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
          </p>
          {/* Hidden menu for font toggler */}
          <div className="absolute hidden group-hover:block w-full h-full">
            <div className="absolute flex flex-col gap-4 py-6 px-4 md:p-6 w-30.5 md:w-45.75 bg-n0n9 shadow-font rounded-16 right-0 top-0 mt-2.5 preset-7-bold md:preset-4-bold">
              <p
                className="cursoir-pointer hover:text-purple-500 font-sans"
                data-font="sans"
                onClick={handlerTogglerFonts}
              >
                Sans Serif
              </p>
              <p
                className="cursoir-pointer hover:text-purple-500 font-serif"
                data-font="serif"
                onClick={handlerTogglerFonts}
              >
                Serif
              </p>
              <p
                className="cursoir-pointer hover:text-purple-500 font-mono"
                data-font="mono"
                onClick={handlerTogglerFonts}
              >
                Mono
              </p>
            </div>
          </div>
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
            className=" w-10 h-5 p-0.75 rounded-10 bg-n5p5 cursor-pointer relative after:toggler  peer-checked:after:translate-x-5 peer-focus:ring-offset-2 
            peer-focus:ring-offset-wd peer-focus:ring-2 peer-focus:ring-n5p5 peer-focus:outline-none"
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
    </main>
  );
}

export default App;
