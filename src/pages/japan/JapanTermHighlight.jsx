const japaneseTerms = [
  "Sugawara Michizane",
  "Nebuta bayashi",
  "Nakamise-dori",
  "Daigyoretsu",
  "okonomiyaki",
  "Hokan-ji",
  "Senso-ji",
  "takoyaki",
  "Yamahoko",
  "mikoshi",
  "hanami",
  "haneto",
  "Rassera",
  "kabuki",
  "nigiri",
  "maki",
  "nori",
  "ramen",
  "soba",
  "gyudon",
  "mirin",
  "dashi",
  "dango",
  "taiko",
  "Shinto",
  "sumo",
  "sushi",
  "Edo-period",
].sort((left, right) => right.length - left.length);

const japaneseTermSet = new Set(
  japaneseTerms.map((term) => term.toLowerCase()),
);
const japaneseTermPattern = new RegExp(
  `\\b(${japaneseTerms.join("|")})\\b`,
  "gi",
);

function JapanTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  return children.split(japaneseTermPattern).map((part, index) =>
    japaneseTermSet.has(part.toLowerCase()) ? (
      <span className="japan-term-highlight" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default JapanTermHighlight;
