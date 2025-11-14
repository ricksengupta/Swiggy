import User from "./User";

const About = () => {
	return (
		<div className="about-page">
			{/* Hero Section */}
			<section className="about-hero">
				<div className="about-hero-content">
					<h1 className="about-title">About</h1>
					<p className="about-subtitle">Bringing delicious food to your doorstep</p>
				</div>
			</section>

			{/* Main Content */}
			<section className="about-content">
				<div className="about-container">
					{/* Mission */}
					<div className="about-section">
						<div className="section-icon">🎯</div>
						<h2>Our Mission</h2>
						<p>
							We are committed to revolutionizing the way people order and enjoy food. Our mission is to connect hungry customers with their favorite restaurants, delivering quality meals quickly and reliably.
						</p>
					</div>

					{/* Vision */}
					<div className="about-section">
						<div className="section-icon">🌟</div>
						<h2>Our Vision</h2>
						<p>
							To become the most trusted food delivery platform, where every order is handled with care, every restaurant is valued, and every customer receives exceptional service.
						</p>
					</div>

					{/* Values */}
					<div className="about-section">
						<div className="section-icon">❤️</div>
						<h2>Our Values</h2>
						<ul className="values-list">
							<li><strong>Quality:</strong> Only the best restaurants and freshest food</li>
							<li><strong>Speed:</strong> Fast and reliable delivery every time</li>
							<li><strong>Trust:</strong> Transparent pricing and honest dealings</li>
							<li><strong>Innovation:</strong> Continuously improving your experience</li>
						</ul>
					</div>
				</div>

				{/* Features Grid */}
				<div className="about-features">
					<h2 className="features-title">Why Choose Us?</h2>
					<div className="features-grid">
						<div className="feature-card">
							<div className="feature-icon">⚡</div>
							<h3>Fast Delivery</h3>
							<p>Quick and efficient delivery right to your door</p>
						</div>
						<div className="feature-card">
							<div className="feature-icon">🍽️</div>
							<h3>Variety</h3>
							<p>Access to hundreds of restaurants and cuisines</p>
						</div>
						<div className="feature-card">
							<div className="feature-icon">💰</div>
							<h3>Great Deals</h3>
							<p>Exclusive offers and discounts every day</p>
						</div>
						<div className="feature-card">
							<div className="feature-icon">🔒</div>
							<h3>Secure Payment</h3>
							<p>Safe and encrypted payment methods</p>
						</div>
					</div>
				</div>
			</section>

			{/* Team Section */}
			<section className="about-team">
				<h2>Meet Our Team</h2>
				<User />
			</section>
		</div>
	);
};

export default About;
