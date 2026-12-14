import { useState, useEffect, useRef } from "react";

const THEME_KEY = "theme";
const DEFAULT_THEME = "light";

function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;

  console.log(window.matchMedia?.("(prefers-color-scheme:dark)").matches);
  if (window.matchMedia?.("(prefers-color-scheme:dark)").matches) {
    return "dark";
  }

  return DEFAULT_THEME;
}

function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const handleToggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      localStorage.setItem(DEFAULT_THEME, "light");
    } else {
      setTheme("dark");
      localStorage.setItem(DEFAULT_THEME, "dark");
    }
  };

  return (
    <main className="w-[87.2%] mx-auto mt-6 mb-16.5">
      <header className="flex items-center gap-4">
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

        <div className="relative ml-auto cursor-pointer group ">
          <p className="flex items-center gap-4">
            Sans Serif
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="8"
                viewBox="0 0 14 8"
                className={`${theme === "dark" ? "stroke-purple-500" : "stroke-neutral-500"} `}
              >
                <path fill="none" strokeWidth="1.5" d="m1 1 6 6 6-6" />
              </svg>
            </span>
          </p>
          <div className="absolute hidden group-hover:flex flex-col gap-4 py-6 px-4 w-30.5 bg-n0n9 shadow-font rounded-16 right-0 top-full">
            <p className="cursoir-pointer hover:text-purple-500">Sans Serif</p>
            <p className="cursoir-pointer hover:text-purple-500">Serif</p>
            <p className="cursoir-pointer hover:text-purple-500">Mono</p>
          </div>
        </div>

        <span className="w-px h-8 bg-neutral-200"></span>

        <div className=" flex items-center gap-2.5">
          <label
            htmlFor="themeToggler"
            className=" w-10 h-5 p-0.75 rounded-10 bg-n5p5 cursor-pointer relative after:toggler"
          >
            <input
              type="checkbox"
              name="themeToggler"
              id="themeToggler"
              className="opacity-0 absolute -z-1 cursor-pointer"
              onClick={handleToggleTheme}
            />
          </label>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 22 22"
          >
            <path
              fill="none"
              stroke="#838383"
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
