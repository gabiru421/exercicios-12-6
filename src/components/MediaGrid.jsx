export default function MediaGrid({ items }) {
  // Retorno antecipado (Early return) caso não haja dados
  if (!items || items.length === 0) {
    return <p className="empty-state">Faça uma busca para ver os resultados.</p>;
  }

  return (
    <div className="media-grid">
      {items.map((item) => (
        <div className="media-card" key={item.id}>
          <img 
            src={item.url} 
            alt={`Imagem de ${item.title}`} 
            loading="lazy" 
          />
          <div className="card-info">
            <p>{item.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
