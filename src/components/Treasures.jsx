const NAMES = [
  "Emem", "Jinyl", "Yasmin", "Marie", "Cham", "Ate Jhanna",
  "Chai", "Belle", "Jerik", "Vanah", "Darlyn", "Kate",
  "Khaye", "Zoe", "Rebecca", "Momay", "Kylie", "Kyrk/Pia",
];
const ROT = [-4, 3, -2, 5, -5, 2, 4, -3, 3, -6, 2, -3, 5, -4, 3, -2, 4, -5];
const STICKERS = ["★", "🖤", "💀", "🧷", "⛓", "✦"];

export default function Treasures() {
  return (
    <section className="paperpink glitter treasures">
      <StarRow />
      <h2 className="grunge th">MY <span className="chrome">18</span> TREASURES</h2>
      <p className="hand scribble">18 special people, 18 meaningful gifts, and memories to treasure forever.</p>
      <ul className="tlist">
        {NAMES.map((name, i) => (
          <li
            key={name}
            className={`tag t${i % 5}`}
            style={{ "--r": `${ROT[i]}deg`, "--y": `${((i * 7) % 5 - 2) * 9}px` }}
          >
            <b>{String(i + 1).padStart(2, "0")}</b>
            <span>{name}</span>
            <i aria-hidden="true">{STICKERS[i % STICKERS.length]}</i>
          </li>
        ))}
      </ul>
      <div className="chain" />
    </section>
  );
}

function StarRow() {
  return <div className="starband">{[0, 1, 2, 3, 4].map((i) => <span key={i}>★</span>)}</div>;
}
