import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import intlTelInput from 'intl-tel-input';
import 'intl-tel-input/build/css/intlTelInput.css';

const RequestCallback = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const phoneInputRef = useRef(null);

  const handleClickOutside = (event) => {
    if (!event.target.closest('.request-call-back')) {
      setIsFormVisible(false);
    }
  };

  useEffect(() => {
    if (isFormVisible) {
      document.addEventListener('click', handleClickOutside);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isFormVisible]);

  useEffect(() => {
    if (phoneInputRef.current) {
      intlTelInput(phoneInputRef.current, {
        initialCountry: 'auto',
        geoIpLookup: (success, failure) => {
          fetch('https://ipinfo.io', { headers: { 'Accept': 'application/json' } })
            .then(response => response.json())
            .then((data) => success(data.country))
            .catch(failure);
        },
        utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
      });
    }
  }, [isFormVisible]);

  return (
    <div className="request-call-back zoom">
      <div className="sticky_btn">
        <button
          className="call_back_btn btn4"
          onClick={() => setIsFormVisible(!isFormVisible)}
        >
          <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
          <div className="bp-tooltip">Call Back</div>
        </button>
        <a
          href="#"
          className="whatsapp-link wts_btn btn4 dx_"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
          <div className="bp-tooltip">Whatsapp</div>
        </a>

        <a
          href="#"
          className="whatsapp-link wts_btn btn4 mb_"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
          <div className="bp-tooltip">Whatsapp</div>
        </a>
      </div>
      <div className={`request-call-fields ${isFormVisible ? 'op' : ''}`}>
        <h4>Request An Immediate Call Back</h4>
        <p>
          Enter your number to request a callback. Our team will get in touch
          with you within five minutes.
        </p>

        <div className="callback-input">
          <form
            id="callback-form2"
            method="post"
            action=""
            className="phoneinfoarea2"
            name="contact-form2"
          >
            <input
              ref={phoneInputRef}
              id="phone2"
              type="tel"
              placeholder="Phone Number"
              name="Phone number"
            />
            <button className="sbt-btn11" id="btns2" type="submit">
              Callback
            </button>
          </form>

          <span id="valid-msg2" className="hide">✓ Valid</span>
          <span id="error-msg2" className="hide">Invalid Number</span>
        </div>
      </div>
    </div>
  );
};

export default RequestCallback;
