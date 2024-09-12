import React, { useEffect } from 'react';
import Logo from '../Assets/tailwebs-logo.png';
import { PopupWidget } from 'react-calendly';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

// Utility function to detect device type
const detectDevice = () => {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;

  // Detect iOS
  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
    return 'iOS';
  }

  // Detect Android
  if (/android/i.test(userAgent)) {
    return 'Android';
  }

  return 'other';
};

// React component
const Header = () => {
  useEffect(() => {
    const setWhatsAppLinks = () => {
      const deviceType = detectDevice();
      const whatsappLinks = document.querySelectorAll('.whatsapp-link');

      whatsappLinks.forEach(link => {
        if (deviceType === 'Android') {
          link.href = 'https://wa.me/+919590708339';
        } else {
          // Default link if not iOS or Android
          link.href = 'https://api.whatsapp.com/message/4GW27KQ64NRFF1?autoload=1&app_absent=0';
        }
      });
    };

    setWhatsAppLinks();
  }, []); // Empty dependency array ensures this runs once when the component mounts

  return (
    <header className="header-info">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="header-container">
              <div className="logo">
                <a href="https://tailwebs.com/" target="_blank" rel="noopener noreferrer">
                  <img src={Logo} alt="Tailwebs Technology Logo" />
                </a>
              </div>
              <div className="navigation">
                <div className="head-menu" id="nav34">
                  <ul id="menu-header_menu" className="menu">
                    <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1697">
                      <a className="whatsapp-link" href="#" target="_blank">
                        <span>
                          <FontAwesomeIcon icon={faWhatsapp} className="fw-700" style={{ paddingRight: 5 }} />
                        </span>
                        +91 95907 08339
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="ttd3">
                  <a href="#" className="whatsapp-link" target="_blank">
                    <span>
                      <FontAwesomeIcon icon={faWhatsapp} className="fw-700" style={{ paddingRight: 5 }} />
                    </span>
                    +91 95907 08339
                  </a>
                </div>
                <div className="phone-num">
                  <a href="#" className="getademo mb_ whatsapp-link" target="_blank">
                    <span>
                      <FontAwesomeIcon icon={faWhatsapp} className="fw-700" style={{ paddingRight: 5 }} />
                    </span>
                    +91 95907 08339
                  </a>
                  <PopupWidget
                    className="getademo str"
                    url="https://tidycal.com/siddharth1/discussion-on-ror-development"
                    rootElement={document.getElementById('root')}
                    text="Book a Call"
                    textColor="#ffffff"
                    color="#00a2ff"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
