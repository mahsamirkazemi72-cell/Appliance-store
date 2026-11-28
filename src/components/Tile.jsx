import Art from "./Art";

export default function Tile({ kind, c, badge }) {
  return (
    <div className="tile" style={{ "--c": c }}>
      <Art kind={kind} c={c} />
      {badge ? <span className="badge">{badge}</span> : null}
    </div>
  );
}
