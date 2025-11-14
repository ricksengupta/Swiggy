const Contact = () => {
    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="contact-hero-content">
                    <h1 className="contact-title">Get in Touch</h1>
                    <p className="contact-subtitle">We'd love to hear from you. Send us a message!</p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="contact-content">
                <div className="contact-container">
                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        <form className="contact-form">
                            <h2>Send us a Message</h2>
                            
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" name="name" placeholder="John Doe" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" name="email" placeholder="john@example.com" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input type="tel" id="phone" name="phone" placeholder="+1 (555) 123-4567" />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input type="text" id="subject" name="subject" placeholder="How can we help?" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" rows="5" placeholder="Tell us more about your inquiry..." required></textarea>
                            </div>

                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="contact-info-wrapper">
                        <div className="info-card">
                            <h2>Contact Information</h2>
                            
                            <div className="info-item">
                                <div className="info-icon">📍</div>
                                <div className="info-content">
                                    <h3>Address</h3>
                                    <p>123 Food Street, Curry Lane<br />New Delhi, India 110001</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">📞</div>
                                <div className="info-content">
                                    <h3>Phone</h3>
                                    <p>+91 (11) 2345-6789<br />+91 9876-543-210</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">✉️</div>
                                <div className="info-content">
                                    <h3>Email</h3>
                                    <p>support@namaste.com<br />info@namaste.com</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">⏰</div>
                                <div className="info-content">
                                    <h3>Hours</h3>
                                    <p>Mon - Sun: 10:00 AM - 11:00 PM<br />24/7 Customer Support Available</p>
                                </div>
                            </div>

                            <div className="social-links">
                                <h3>Follow Us</h3>
                                <div className="social-icons">
                                    <a href="#" className="social-icon" title="Facebook">f</a>
                                    <a href="#" className="social-icon" title="Twitter">𝕏</a>
                                    <a href="#" className="social-icon" title="Instagram">📷</a>
                                    <a href="#" className="social-icon" title="LinkedIn">in</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs Section */}
            <section className="contact-faqs">
                <h2>Frequently Asked Questions</h2>
                <div className="faqs-grid">
                    <div className="faq-item">
                        <h3>❓ What are your delivery times?</h3>
                        <p>We typically deliver within 30-45 minutes. During peak hours, it may take up to 60 minutes.</p>
                    </div>
                    <div className="faq-item">
                        <h3>💳 What payment methods do you accept?</h3>
                        <p>We accept all major credit/debit cards, digital wallets, UPI, and cash on delivery.</p>
                    </div>
                    <div className="faq-item">
                        <h3>🔄 Can I modify my order?</h3>
                        <p>Orders can be modified within 2 minutes of placing them. Please contact support immediately.</p>
                    </div>
                    <div className="faq-item">
                        <h3>🚚 Do you have a minimum order value?</h3>
                        <p>The minimum order is ₹150. Free delivery on orders above ₹300.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;