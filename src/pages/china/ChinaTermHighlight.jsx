const chinaTerms = [
  "Qin Shi Huang",
  "Forbidden City",
  "Dragon Boat Festival",
  "Lunar New Year",
  "Potala Palace",
  "Terracotta Army",
  "The Great Wall",
  "Huangpu River",
  "temple fairs",
  "tangyuan",
  "Sichuan",
  "Renminbi",
  "dumplings",
  "jiaozi",
  "zongzi",
  "yum cha",
].sort((left, right) => right.length - left.length);

const chinaTermSet = new Set(chinaTerms.map((term) => term.toLowerCase()));
const chinaTermPattern = new RegExp(`\\b(${chinaTerms.join("|")})\\b`, "gi");

function ChinaTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  return children.split(chinaTermPattern).map((part, index) =>
    chinaTermSet.has(part.toLowerCase()) ? (
      <span className="china-term-highlight" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default ChinaTermHighlight;
