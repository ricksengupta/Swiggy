import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const RestaurantCategory = (props) => {
  // Assuming the prop is passed as `menu`: <RestaurantCategory menu={restaurant.menu} />
  const { menu } = props;

  // Handle case where menu data might not be available yet
  if (!menu || menu.length === 0) {
    return <div className="menu-empty">No menu items available.</div>;
  }

  return (
    <div className="menu-root">
      <h2 className="menu-heading">Menu</h2>

      {/* Map over menu categories */}
      {menu.map((category) => (
        <section className="menu-category" key={category.categoryTitle}>
          <div className="menu-category-header">
            <h3 className="menu-category-title">{category.categoryTitle}</h3>
            <span className="menu-category-count">{category.items.length}</span>
          </div>

          <div className="menu-items">
            {category.items.map((item) => (
              <MenuItem key={item.itemId} itemData={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

/* Small presentational MenuItem component */
const MenuItem = ({ itemData }) => {
  const dispatch = useDispatch();

  const { name, description, price, imageUrl, isVeg, isBestseller, itemId } = itemData;

  const handleAddItem = () => {
    dispatch(addItem(itemData));
  };

  return (
    <article className="menu-item">
      <div className="menu-item-media">
        <img src={imageUrl} alt={name} />
      </div>

      <div className="menu-item-body">
        <div className="menu-item-top">
          <h4 className="menu-item-name">{name}</h4>
          <div className="menu-item-flags">
            <span className={`veg-dot ${isVeg ? 'veg' : 'non-veg'}`} aria-hidden></span>
            {isBestseller && <span className="bestseller-badge">Bestseller</span>}
          </div>
        </div>

        <p className="menu-item-desc">{description}</p>
        <div className="menu-item-footer">
          <div className="menu-item-price">{price}</div>
          <button className="add-item-btn" onClick={handleAddItem}>Add</button>
        </div>
      </div>
    </article>
  );
};

export default RestaurantCategory;