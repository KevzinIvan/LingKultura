const KOREAN_TERMS = [
  "hanbok",
  "hanok",
  "gochujang",
  "samgyeopsal",
  "bulgogi",
  "ssamjang",
  "kimchi",
  "banchan",
  "tteokbokki",
  "gimmari",
  "Yeondeunghoe",
  "Gyeongbokgung",
  "Changdeokgung",
  "Hallasan",
  "Silla",
  "Joseon",
];

const termPattern = new RegExp(`\\b(${KOREAN_TERMS.join("|")})\\b`, "gi");

function KoreaTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  const parts = children.split(termPattern);

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span className="korea-term-highlight" key={`${part}-${index}`}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default KoreaTermHighlight;
