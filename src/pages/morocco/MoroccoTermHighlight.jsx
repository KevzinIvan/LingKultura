const moroccoTerms = [
  "Hassan II Mosque",
  "Koutoubia Mosque",
  "Aït Benhaddou",
  "Chefchaouen",
  "Merzouga",
  "Sahara",
  "Moroccan Arabic",
  "Darija",
  "Amazigh",
  "Tamazight",
  "Tarifit",
  "Tachelhit",
  "Tagine",
  "Couscous",
  "Mint tea",
  "Tbourida",
  "Fantasia",
  "Gnaoua",
  "Jemaa el-Fnaa",
  "Moussem",
  "Fez",
].sort((left, right) => right.length - left.length);

const moroccoTermSet = new Set(moroccoTerms.map((term) => term.toLowerCase()));
const moroccoTermPattern = new RegExp(
  `(${moroccoTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "gi",
);

function MoroccoTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  return children.split(moroccoTermPattern).map((part, index) =>
    moroccoTermSet.has(part.toLowerCase()) ? (
      <span className="morocco-term-highlight" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default MoroccoTermHighlight;
