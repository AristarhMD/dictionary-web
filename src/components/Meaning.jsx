export default function Meaning({ data }) {
  return (
    <div className="flex flex-col gap-8 md:gap-10 w-full">
      <p className="preset-4-m md:preset-2  text-n8n0 relative after:absolute after:content-[''] after:h-px after:w-[81%] after:md:w-[89.25%] after:bg-neutral-700 after:top-1/2 after:translate-y-1/2 after:right-0 after:-z-1">
        {data.partOfSpeech}
      </p>

      <div className="flex flex-col gap-6 ">
        <p className="preset-5-regular md:preset-3-regular text-neutral-500">
          Meaning
        </p>
        <ul className="preset-6 md:preset-4-regular text-n8n0 flex flex-col items-start gap-3 ">
          {data.definitions.map((def, idx) => (
            <li
              key={idx}
              className="relative pl-6 before:content-[''] before:absolute before:size-1.25 before:rounded-full before:bg-purple-600 before:left-0 before:top-2.5"
            >
              {def.definition} <br />
              {def.example && (
                <p className="mt-3 preset-6 text-neutral-500">
                  “{def.example}”
                </p>
              )}
            </li>
          ))}
        </ul>
        {data.partOfSpeech === "noun" && data.synonyms.length > 0 && (
          <p className="preset-5-regular text-neutral-500 flex gap-6">
            Synonyms
            <span className="preset-5-bold text-purple-500">
              {data.synonyms.map((synonym) => synonym).join(", ")}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
