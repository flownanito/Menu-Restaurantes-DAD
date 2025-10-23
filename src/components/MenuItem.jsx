import "./MenuItem.css";

function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <img src={item.thumb} alt={item.name} className="meal-thumb" />
      <h3>{item.name}</h3>
      <p className="category">{item.category}</p>
      <p className="price">${item.price}</p>
    </div>
  );
}

export default MenuItem;