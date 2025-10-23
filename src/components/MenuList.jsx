import MenuItem from "./MenuItem";
import "./MenuList.css";

function MenuList({ items }) {
  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default MenuList;