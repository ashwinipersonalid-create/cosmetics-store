import React from "react";
import { useNavigate } from "react-router-dom"; 
import background from "../assests/background.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-section">
      <div className="text-content">
        <h1>Enhancing Beauty, Naturally</h1>
        <p>
          Discover premium, skin-loving cosmetics crafted with care. From nourishing skincare to stunning makeup, we help you feel confident in your own skin.
        </p>
        <button onClick={() => navigate("/products")}>Explore Products</button>
      </div>
      <img src={background} alt="Cosmetics Banner" />
    </div>
  );
};

export default Home;




