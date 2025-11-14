import {Link} from "react-router-dom";

const RestaurantCard = (props) => {
  console.log(props);
  const {resData} = props;


  const { id, name, cuisines, imageUrl, rating, deliveryTime } = resData;

  return (<div className="res-card">
    <img src={imageUrl} alt="res-logo" className="res-logo" />

    <h3>{name}</h3>
    <p>{cuisines.join(", ")}</p>
    <div className="card-meta">
      <span className="rating-pill">{rating} ★</span>
      <span className="time-pill">{deliveryTime}</span>
    </div>
    <Link to={`/restaurant/${id}`} className="view-details">View Details</Link>


  </div>);
};


export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="restaurant-card-container">
        <label className="promoted-label">Promoted</label>
        <RestaurantCard {...props} />
      </div>
    );
  }
};

export default RestaurantCard;
