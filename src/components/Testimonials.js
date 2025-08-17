import React from "react";

const testimonials = [
  {
    name: "Ananya R.",
    text: "Amazing quality! My skin feels so fresh and glowy.",
    rating: 5
  },
  {
    name: "Priya M.",
    text: "Natural products that actually work. Highly recommend!",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <div className="testimonials-section">
      <h2>What Our Customers Say</h2>
      {testimonials.map((t, index) => (
        <div className="testimonial" key={index}>
          <p>“{t.text}”</p>
          <span>- {t.name}</span>
          <div className="testimonial-rating">
            {"★".repeat(t.rating)}
            {"☆".repeat(5 - t.rating)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Testimonials;
