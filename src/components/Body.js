import RestaurantCard ,{withPromotedLabel} from "./RestaurantCard";
import resList from "../utils/mockData";
import Shimmer from "./Shimmer";
import { useEffect, useState } from "react";
import {useOnlineStatus} from "../utils/useOnlineStatus.js"

const Body = () => {
  // full data (original)
  const [listOfRestaurants, setListOfRestaurants] = useState([]);

  // filtered data shown in UI
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  // loading state for shimmer
  const [loading, setLoading] = useState(true);

  // search input value
  const [searchText, setSearchText] = useState("");

  // top rated toggle state
  const [isTopRatedActive, setIsTopRatedActive] = useState(false);

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  // Simulate data fetch with delay (change 1000 → 2000 for 2s)
  useEffect(() => {
    const timer = setTimeout(() => {
      setListOfRestaurants(resList);        // original data
      setFilteredRestaurants(resList);      // show full list initially
      setLoading(false);                    // stop shimmer
    }, 1000);

    return () => clearTimeout(timer);
  }, []);


  const onlineStatus = useOnlineStatus();

  if(onlineStatus === false) return <h1>Looks like you're offline </h1>

  // Show shimmer while loading
  if (loading) {
    return <Shimmer />;
  }

  // Handle search
  const handleSearch = () => {
    const text = searchText.trim().toLowerCase();
    if (text === "") {
      setFilteredRestaurants(listOfRestaurants);
      return;
    }
    const results = listOfRestaurants.filter((res) =>
      res.name.toLowerCase().includes(text)
    );
    setFilteredRestaurants(results);
  };

  // Handle top-rated filter
  const handleTopRated = () => {
    if (isTopRatedActive) {
      // If already active, show all restaurants
      setFilteredRestaurants(listOfRestaurants);
      setIsTopRatedActive(false);
    } else {
      // If not active, filter for top rated
      const results = listOfRestaurants.filter((res) => res.rating > 4.2);
      setFilteredRestaurants(results);
      setIsTopRatedActive(true);
    }
  };

  // Handle reset
  const handleReset = () => {
    setSearchText("");
    setFilteredRestaurants(listOfRestaurants);
  };

  return (
    <div className="body">
      <div className="search">
        <input
          type="text"
          className="search-box"
          placeholder="Search restaurants..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      <div className="filter">
        <button className={`filter-btn ${isTopRatedActive ? "active" : ""}`} onClick={handleTopRated}>
          Top Rated Restaurants
        </button>
      </div>

      <div className="res-container">
        {filteredRestaurants.length === 0 ? (
          <div>No restaurants found.</div>
        ) : (
          filteredRestaurants.map((restaurant) => (

              restaurant.promoted ? <RestaurantCardPromoted key={restaurant.id} resData={restaurant} /> :

            <RestaurantCard key={restaurant.id} resData={restaurant} />
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
