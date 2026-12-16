import { useRef } from "react";

export default function AudioButton({ audioPath, word }) {
  const audioRef = useRef(null);

  // Getting sourceUrl from wiki
  const sourceUrl = audioPath.find((path) => path.sourceUrl)?.sourceUrl;

  // Guard check if we don't have audio, we don't have btn
  if (sourceUrl === "") return null;

  // Getting audio from the wikimedia page based on curid from sourceUrl
  const getWikiAudioUrl = async () => {
    const pageId = new URL(sourceUrl).searchParams.get("curid");

    if (!pageId) {
      throw new Error("Invalid Wikimedia source URL");
    }

    const params = new URLSearchParams({
      action: "query",
      pageids: pageId,
      prop: "imageinfo",
      iiprop: "url",
      format: "json",
      origin: "*",
    });

    const res = await fetch(
      `https://commons.wikimedia.org/w/api.php?${params}`,
    );

    if (!res.ok) {
      throw new Error("Failed to fetch the audio URL");
    }

    const data = await res.json();

    //   Return of the audio file
    return data.query.pages[pageId]?.imageinfo?.[0]?.url;
  };

  // Asing audio to the button for playing.
  const playAudi = async () => {
    try {
      const audioUrl = await getWikiAudioUrl();

      if (!audioUrl) {
        throw new Error("Audio file not found");
      }

      // Assign new audio to the button of play
      if (!audioRef.current) {
        audioRef.current = new Audio();
      }

      // Assign source of the file and time to begin with. Also waiting for all over fetch to end and then play audio.
      audioRef.current.src = audioUrl;
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  return (
    <button
      className="group cursor-pointer focus:focus-ring focus:rounded-full"
      onClick={playAudi}
      aria-label={`Play pronunciation of ${word}`}
    >
      <svg
        aria-hidden="true"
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
  );
}
