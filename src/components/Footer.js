import React from "react";

const containerStyle = {
  width: "100 %",
  height: "300px"
};


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© 2025 GlowBeauty. All rights reserved.</p>
        <div className="map-container">
          <iframe
            title="store-location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.775977293428!2d80.20798777454775!3d13.049926813157265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266e9c2a6722f%3A0x3dd5d0286c33e0c!2sChandamama%20Building%2C%20Arcot%20Rd%2C%20Vadapalani%2C%20Chennai%2C%20Tamil%20Nadu%20600026!5e0!3m2!1sen!2sin!4v1753587761899!5m2!1sen!2sin"
            width="400"
            height="100"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


