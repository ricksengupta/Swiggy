import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import UserContext from "../utils/UserContext";

const Header = () => {
	const [btnNameReact, setBtnNameReact] = useState("Login");

	const {loggedInUser} = useContext(UserContext);
	
	// Get cart items count from Redux
	const cartItems = useSelector((store) => store.cart.items);

	return (
		<div className="header">
			<div className="logo-container">
				<img src="https://i.pinimg.com/564x/a2/4c/bc/a24cbca8d20caeb51b9df95eeff79a5f.jpg" className="logo" />
			</div>

			<div className="nav-items">
				<ul>
					<li> <Link to="/"> Home</Link></li>
					<li> <Link to="/about">About</Link></li>
					<li> <Link to="/contact">Contact</Link></li>
					<li className="cart-nav">
						<Link to="/cart">
							Cart
							{cartItems.length > 0 && (
								<span className="cart-badge">{cartItems.length}</span>
							)}
						</Link>
					</li>
					<li> <Link to="/grocery">Grocery</Link></li>
					<button
						className="login"
						onClick={() => {
							if (btnNameReact === "Logout") {
								setBtnNameReact("Login");
							} else {
								setBtnNameReact("Logout");
							}
						}}
					>
						{btnNameReact}
					</button>
					<li className="logged-in-user"> {loggedInUser} </li>
				</ul>
			</div>
		</div>
	);
};

export default Header;
