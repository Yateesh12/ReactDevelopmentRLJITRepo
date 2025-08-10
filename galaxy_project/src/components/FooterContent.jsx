import React from 'react';

const FooterContent = ({ onNavigate }) => {
  const handleNavigation = (section) => {
    if (onNavigate) {
      onNavigate(section);
    }
  };

  return (
    <div>
      <div className="row bg-success justify-content-evenly p-5">
        <div className="col-md-3 text-white">
          <h6>NxtGenE</h6>
          <p>turning your ideas into innovation!</p>
        </div>
        <div className="col-md-3 text-white">
          <h6>Important Links</h6>
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigation('home'); }} className="text-decoration-none text-white" style={{display: "block", cursor: 'pointer'}}>Home</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); handleNavigation('services'); }} className="text-decoration-none text-white" style={{display: "block", cursor: 'pointer'}}>Services</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); handleNavigation('about'); }} className="text-decoration-none text-white" style={{display: "block", cursor: 'pointer'}}>About</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavigation('contact'); }} className="text-decoration-none text-white" style={{display: "block", cursor: 'pointer'}}>Contact</a>
        </div>
        <div className="col-md-3 text-white">
          <h6>Address</h6>
          <p>NxtGenE Attigupe Metro Station Vijayanagar 2nd Pahse Bangalore - 560023</p>
          <i className="bi bi-telephone-inbound"></i>
          <span>: 080-234-567-123</span>
        </div>
      </div>
    </div>
  );
};

export default FooterContent;
