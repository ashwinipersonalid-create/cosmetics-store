import React from "react";
import aboutImage from "../assests/aboutImage.png"

const About = () => {
  return (
    <div className="about-section">
      <h2>About Us</h2>
       <img src={aboutImage} alt="About GlowBeauty" className="about-image" />
      <p>
        At GlowBeauty, we believe in clean, cruelty-free beauty that enhances your natural features. Our products are made from organic ingredients that nourish and protect.
      </p>
      
    </div>
  );
};

export default About;
