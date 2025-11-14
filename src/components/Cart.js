import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearcart } from "../utils/cartSlice.js";

const Cart = () => {
	// Read cart items from Redux store
	const cartItems = useSelector((store) => store.cart.items);
	const dispatch = useDispatch();

	const handleRemoveItem = (itemId) => {
		dispatch(removeItem(itemId));
	};

	const handleClearCart = () => {
		dispatch(clearcart());
	};

	// Calculate total price
	const totalPrice = cartItems.reduce((sum, item) => {
		const price = parseInt(item.price?.replace("₹", "") || 0);
		return sum + price;
	}, 0);

	return (
		<div className="cart-container">
			<h1 className="cart-title">🛒 Your Cart</h1>

			{cartItems.length === 0 ? (
				<div className="cart-empty">
					<div className="empty-icon">🛍️</div>
					<h2>Your cart is empty</h2>
					<p>Add items from restaurants to get started!</p>
				</div>
			) : (
				<>
					<div className="cart-content">
						<div className="cart-items-section">
							<h2 className="items-heading">Items ({cartItems.length})</h2>
							<div className="cart-items-list">
								{cartItems.map((item, index) => (
									<div key={index} className="cart-item">
										<div className="item-image">
											<img src={item.imageUrl} alt={item.name} />
										</div>
										<div className="item-details">
											<h3 className="item-name">{item.name}</h3>
											<p className="item-description">{item.description}</p>
											<div className="item-meta">
												<span className="item-price">{item.price}</span>
												{item.isVeg && <span className="veg-badge">🌱 Veg</span>}
											</div>
										</div>
										<button
											className="item-remove-btn"
											onClick={() => handleRemoveItem(item.itemId)}
											title="Remove item"
										>
											✕
										</button>
									</div>
								))}
							</div>
						</div>

						<div className="cart-summary">
							<div className="summary-box">
								<h3 className="summary-title">Order Summary</h3>
								<div className="summary-row">
									<span>Items ({cartItems.length})</span>
									<span>₹{totalPrice}</span>
								</div>
								<div className="summary-row">
									<span>Delivery Fee</span>
									<span className="free-delivery">Free</span>
								</div>
								<div className="summary-row">
									<span>Tax & Charges</span>
									<span>₹{Math.round(totalPrice * 0.05)}</span>
								</div>
								<div className="summary-divider"></div>
								<div className="summary-total">
									<span>Total Price</span>
									<span className="total-amount">₹{totalPrice + Math.round(totalPrice * 0.05)}</span>
								</div>
								<button className="checkout-btn">Proceed to Checkout</button>
							</div>
						</div>
					</div>
				</>
			)}

			<div className="cart-footer-permanent">
				<button className="clear-cart-btn-permanent" onClick={handleClearCart}>
					Clear Cart
				</button>
			</div>
		</div>
	);
};

export default Cart;
