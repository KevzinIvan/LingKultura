const frenchTerms = [
  "Cathédrale Notre-Dame de Paris",
  "Île de la Cité",
  "Fête nationale",
  "Fête de la Musique",
  "Cannes Film Festival",
  "Festival de Cannes",
  "Fête nationale française",
  "Beaujolais Nouveau",
  "Crème brûlée",
  "Île-de-France",
  "Hauts-de-France",
  "Côte d’Azur",
  "Normandy",
  "Normandie",
  "Picard",
  "Norman",
  "Normand",
  "Français parisien",
  "Alsacien",
  "Breton",
  "Occitan",
  "Corse",
  "Provençal",
  "Güete Morge",
  "Ch'est biau",
  "Bonghjornu",
  "Demat",
  "Bonjorn",
  "Boujou",
  "Adiéu",
  "Ça va ?",
  "Mont-Saint-Michel",
  "Tour Eiffel",
  "Château de Versailles",
  "Cathédrale Notre-Dame de Paris",
  "Musée du Louvre",
  "Musée du Louvre",
  "Château de Versailles",
  "Feu d'artifice",
  "Bastille Day",
  "Notre-Dame",
  "Tour Eiffel",
  "Fêtes de village",
  "galettes",
  "macarons",
  "croissant",
  "baguette",
  "Rhône",
  "Bretagne",
  "Breton",
  "Occitan",
  "Alsatian",
  "Corsican",
  "Basque",
  "crêpes",
  "crêpe",
  "galette",
  "terroir",
  "ratatouille",
  "bouillabaisse",
  "Provence",
  "Alsace",
].sort((left, right) => right.length - left.length);

const frenchTermSet = new Set(frenchTerms.map((term) => term.toLowerCase()));
const frenchTermPattern = new RegExp(
  `(${frenchTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "gi",
);

function FranceTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  return children.split(frenchTermPattern).map((part, index) =>
    frenchTermSet.has(part.toLowerCase()) ? (
      <span className="france-term-highlight" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default FranceTermHighlight;
