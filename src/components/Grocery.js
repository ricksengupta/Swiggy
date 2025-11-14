import { useState } from "react";
import { useDispatch } from "react-redux";
import mockGroceries from "../utils/mockGrocery.js";
import { addItem } from "../utils/cartSlice.js";

const Grocery = () => {
  const [items] = useState(mockGroceries);
  const dispatch = useDispatch();

  const handleAddToCart = (item) => {
    // Format the item to match cart structure
    const cartItem = {
      itemId: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
      description: item.category,
      isVeg: true, // Grocery items are typically vegetarian
      isBestseller: false,
    };
    dispatch(addItem(cartItem));
  };

  return (
    <section className="grocery-section">
      <div className="grocery-header">
        <h2>Grocery & Essentials</h2>
        <p className="muted">Everyday essentials delivered to your door</p>
      </div>

      <div className="grocery-container">
        {items.map((it) => (
          <article className="grocery-card" key={it.id}>
            <div className="grocery-media">
              <img src={it.imageUrl} alt={it.name} />
            </div>
            <div className="grocery-body">
              <h3 className="grocery-name">{it.name}</h3>
              <div className="grocery-meta">
                <span className="grocery-price">{it.price}</span>
                <span className="grocery-rating">{it.rating} ★</span>
              </div>
            </div>
            <div className="grocery-actions">
              <button className="add-btn" onClick={() => handleAddToCart(it)}>
                Add
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Grocery;
