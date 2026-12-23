const snowflakes = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  style: {
    left: `${(index * 37) % 97}%`,
    width: `${3 + (index % 4)}px`,
    height: `${3 + (index % 4)}px`,
    opacity: 0.35 + (index % 5) * 0.12,
    animationDelay: `-${(index * 7) % 29}s`,
    animationDuration: `${17 + (index % 12)}s`,
    "--snow-drift": `${((index % 9) - 4) * 10}px`,
  },
}));

function AmericaSnowfall({ active }) {
  if (!active) return null;

  return (
    <div className="america-snowfall" aria-hidden="true">
      {snowflakes.map(({ id, style }) => (
        <span key={id} style={style} />
      ))}
    </div>
  );
}

export default AmericaSnowfall;
