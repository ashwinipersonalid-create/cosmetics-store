import React from "react";
import Slider from "react-slick";
import product1 from "../assests/product1.png";
import product2 from "../assests/product2.png";
import foundation from "../assests/foundation.png";
import brush from "../assests/brush.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Natural Lipstick",
      price: "₹599",
      image: product1,
    },
    {
      id: 2,
      name: "Eyeshadow",
      price: "₹799",
      image: product2,
    },
    {
      id: 3,
      name: "foundation",
      price: "₹699",
      image: foundation,
    },
    {
      id: 4,
      name: "brush",
      price: "₹399",
      image: brush

    }
    
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // Mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="products-section">
      <h2 className="section-title">Our Products</h2>
      <Slider {...settings} className="product-slider">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Products;


