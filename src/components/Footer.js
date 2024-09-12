import React, { useEffect, useRef, useState } from 'react';
import 'intl-tel-input/build/css/intlTelInput.css';
import intlTelInput from 'intl-tel-input';
import tailwebsLogo from '../Assets/tailwebs-logo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const [phone, setPhone] = useState('');
  const [validMsg, setValidMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);
  const phoneInputRef = useRef(null);

  useEffect(() => {
    const iti = intlTelInput(phoneInputRef.current, {
      initialCountry: 'auto',
      geoIpLookup: function (callback) {
        fetch('https://ipinfo.io', {
          headers: {
            'Accept': 'application/json'
          }
        })
          .then(response => response.json())
          .then(data => {
            const countryCode = (data && data.country) ? data.country : 'us';
            callback(countryCode);
          })
          .catch(() => callback('us'));
      },
      utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@21.2.4/build/js/utils.js',
    });

    return () => {
      iti.destroy();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const phonePattern = /^[0-9]{10}$/; // Simple validation for 10 digit phone number
    if (phonePattern.test(phone)) {
      setValidMsg(true);
      setErrorMsg(false);
      // Handle valid phone number submission logic here
    } else {
      setValidMsg(false);
      setErrorMsg(true);
    }
  };

  return (
    <footer className="footer-info">
      <div className="container">
        <div className="row">
          <div className="col-md-4 col-12">
            <div className="callback-input">
              <form id="callback-form" method="post" action="" name="contact-form" onSubmit={handleSubmit}>
                <input
                  ref={phoneInputRef}
                  id="phone"
                  type="tel"
                  placeholder="Phone Number"
                  name="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <button className="callback-btn" id="btns" type="submit">
                  Callback
                </button>
              </form>
              {validMsg && <span id="valid-msg">✓ Valid</span>}
              {errorMsg && <span id="error-msg">Invalid Number</span>}
            </div>

            <div className="ft-logo1">
              <a href="https://tailwebs.com/" target="_blank" rel="noopener noreferrer">
                <img src={tailwebsLogo} width="150" alt="Tailwebs Logo" />
              </a>
            </div>
          </div>
          <div className="col-md-1"></div>
          <div className="col-md-3 col-xs-6">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="https://tailwebs.com/" target="_blank" rel="noopener noreferrer">Tailwebs Technology</a></li>
              <li><a href="https://tailwebs.com/contact-us/" target="_blank" rel="noopener noreferrer">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-md-1"></div>
          <div className="col-md-3 col-xs-6">
            <h3>Contact</h3>
            <ul>
              <li><a href="tel:+919590708339"><FontAwesomeIcon icon={faPhone} className="fw-700" style={{ paddingRight: 5 }} /> +91 95907 08339</a></li>
              <li><a href="mailto:hello@tailwebs.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faEnvelope} className="fw-700" style={{ paddingRight: 5 }} /> hello@tailwebs.com</a></li>
              <li className="dx_"><a href="https://wa.me/+919590708339" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faWhatsapp} className="fw-700" style={{ paddingRight: 5 }} /> +91 95907 08339</a></li>
              <li className="mb_"><a href="https://wa.me/+919590708339" target="_blank" rel="noopener noreferrer"><i className="fa fa-whatsapp" aria-hidden="true"></i> +91 95907 08339</a></li>
            </ul>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="copyright-info text-center">
              Copyright &copy; 2015 - 2024 <span><a target="_blank" className="tailwebs-red" href="https://tailwebs.com/" rel="noopener noreferrer">Tailwebs Technology Pvt. Ltd.</a></span> All Rights Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
