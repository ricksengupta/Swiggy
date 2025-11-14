import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import resList from "../utils/mockData"; // 👈 import your mock data
import Shimmer from "./Shimmer";
import RestaurantCategory from "./RestaurantCategory"; // optional shimmer component

const RestaurantDetail = () => {
  // 1️⃣ Get the restaurant id from the URL
  const { resId } = useParams();  // Changed from id to resId to match route parameter

  // 2️⃣ Create states for restaurant and loading
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  // 3️⃣ Simulate an API call using setTimeout
  useEffect(() => {
    const timer = setTimeout(() => {
      // Find the restaurant in mock data using resId
      const foundRes = resList.find((res) => res.id === resId);
      setRestaurant(foundRes || null);
      setLoading(false);
    }, 500); // 1s delay

    return () => clearTimeout(timer); // cleanup
  }, [resId]);

  // 4️⃣ If still loading, show shimmer
  if (loading) {
    return <Shimmer />;
  }

  // 5️⃣ If no restaurant found
  if (!restaurant) {
    return <h2>Restaurant not found!</h2>;
  }

  // 6️⃣ Destructure restaurant data
  const {
    name,
    imageUrl,
    rating,
    totalRatings,
    cuisines,
    deliveryTime,
    costForTwo,
    offers,
    isPureVeg,
    menu
  } = restaurant;

  // 7️⃣ Render restaurant details
  return (
    <div className="restaurant-menu">
      {/* Full-width Image Section */}
      <div className="restaurant-hero">
        <img src={imageUrl} alt={name} className="restaurant-image" />
      </div>

      {/* Restaurant Info Section */}
      <div className="restaurant-header">
        <div className="restaurant-info">
          <div className="info-main">
            <h1 className="restaurant-name">{name}</h1>
            <p className="restaurant-cuisines">{cuisines.join(", ")}</p>
            <div className="restaurant-meta">
              <div className="meta-item">
                <span className="rating-large">★ {rating}</span>
                <span className="meta-item-text">{totalRatings} ratings</span>
              </div>
              <div className="meta-separator">•</div>
              <div className="meta-item">
                <span className="meta-item-title">{deliveryTime}</span>
                <span className="meta-item-text">Delivery Time</span>
              </div>
              <div className="meta-separator">•</div>
              <div className="meta-item">
                <span className="meta-item-title">{costForTwo}</span>
                <span className="meta-item-text">Cost for two</span>
              </div>
            </div>
          </div>
        </div>

        {/* Veg/Non-veg indicator */}
        <div className="restaurant-type">
          {isPureVeg ? (
            <span className="pure-veg">
              <span className="veg-icon">🌱</span> Pure Veg
            </span>
          ) : (
            <span className="non-veg">
              <span className="non-veg-icon">�</span> Non Veg Available
            </span>
          )}
        </div>
      </div>

      {/* Offers Section */}
      {offers.length > 0 && (
        <div className="offers-section">
          <h2 className="section-title">Offers & Discounts</h2>
          <div className="offers-grid">
            {offers.map((offer, index) => (
              <div key={index} className="offer-card">
                <div className="offer-tag">%</div>
                <div className="offer-details">
                  <div className="offer-code">{offer.code}</div>
                  <div className="offer-text">{offer.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Menu Section */}
      <div className="menu-section">
        <RestaurantCategory menu={menu} />
      </div>
    </div>
       
    
  );
};

export default RestaurantDetail;
