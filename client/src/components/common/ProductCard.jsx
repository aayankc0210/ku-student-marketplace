const css = `
.pcard { display: flex; flex-direction: column; width: 100%; max-width: 280px; border: 1px solid #e3e7e5; border-radius: 10px; overflow: hidden; background: #fff; color: #1c2321; font-family: system-ui, sans-serif; }
.pcard * { box-sizing: border-box; }
.pcard-media { position: relative; aspect-ratio: 4 / 3; background: #eef1ef; }
.pcard-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pcard-empty { height: 100%; display: grid; place-items: center; color: #66706c; font-size: 14px; }
.pcard-condition { position: absolute; top: 10px; left: 10px; padding: 4px 8px; border-radius: 6px; background: #fff; font-size: 12px; font-weight: 600; }
.pcard-body { padding: 14px; display: flex; flex-direction: column; gap: 6px; }
.pcard-category { color: #66706c; font-size: 13px; }
.pcard-title { margin: 0; font-size: 16px; line-height: 1.35; min-height: 2.7em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.pcard-price { font-size: 18px; font-weight: 700; color: #1f5c4a; font-variant-numeric: tabular-nums; }
`;

export default function ProductCard({
  image,
  title = "Casio fx-991ES Plus calculator",
  price = 1200,
  category = "Electronics",
  condition = "Like new",
}) {
  return (
    <article className="pcard">
      <style>{css}</style>
      <div className="pcard-media">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="pcard-empty">No image</div>
        )}
        {condition && <span className="pcard-condition">{condition}</span>}
      </div>
      <div className="pcard-body">
        {category && <span className="pcard-category">{category}</span>}
        <h3 className="pcard-title">{title}</h3>
        <span className="pcard-price">Rs {Number(price).toLocaleString("en-IN")}</span>
      </div>
    </article>
  );
}
