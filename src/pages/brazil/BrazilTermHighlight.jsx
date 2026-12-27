const brazilTerms = [
  "Catedral Metropolitana Nossa Senhora Aparecida",
  "Lençóis Maranhenses",
  "Christ the Redeemer",
  "Cristo Redentor",
  "Iguazu Falls",
  "Cataratas do Iguaçu",
  "Teatro Amazonas",
  "Amazon Theatre",
  "Brasília Cathedral",
  "Festa Junina",
  "Festival de Parintins",
  "Independence Day",
  "Brazilian Portuguese",
  "Pão de queijo",
  "Festa do Divino",
  "Feijoada",
  "Moqueca",
  "Acarajé",
  "Brigadeiro",
  "Réveillon",
  "Carnaval",
  "Capoeira",
  "Samba",
  "Caipira",
  "Carioca",
  "Amazônia",
].sort((left, right) => right.length - left.length);

const brazilTermSet = new Set(brazilTerms.map((term) => term.toLowerCase()));
const brazilTermPattern = new RegExp(
  `(${brazilTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "gi",
);

function BrazilTermHighlight({ children }) {
  if (typeof children !== "string") return children;

  return children.split(brazilTermPattern).map((part, index) =>
    brazilTermSet.has(part.toLowerCase()) ? (
      <span className="brazil-term-highlight" key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default BrazilTermHighlight;
