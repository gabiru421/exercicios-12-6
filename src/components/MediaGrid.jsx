import "./MediaGrid.css";

export default function MediaGrid({ results }) {
  return (
    <div className="media-grid">
      {results.map((item) => (
        <div className="card" key={item.id}>
          <img
            src={item.url}
            alt={item.title}
          />

          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}