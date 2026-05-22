import React from 'react';
import useEqualHeight from '../Hooks/useEqualHeight'; // Adjust the path as necessary
import fi1 from '../Assets/fi-1.png';
import fi2 from '../Assets/fi-2.png';
import fi3 from '../Assets/fi-3.png';
import fi4 from '../Assets/fi-4.png';
import fi5 from '../Assets/fi-5.png';
import { PopupWidget } from 'react-calendly';

const ServicesSection = () => {
  const setHeightRef = useEqualHeight('height-1');

  return (
    <div className="section_bx2">
      <div className="container">
        <h2>Power Your Tech with Proven Rails Expertise</h2>
        <h4 className="text-center mt-20">Get a Glimpse of Our Services</h4>
        <div className="item_row mt-50 mt-30-sm">
          <div className="row">
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <div>
                  <img src={fi1} width="40" alt="Modernize & Upgrade" />
                </div>
                <h4>Modernize & Upgrade:</h4>
                <p>Seamlessly migrate your Rails app to the latest versions with our expert upgrade services.</p>
              </div>
            </div>
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <div>
                  <img src={fi2} width="40" alt="Rapid MVP Development" />
                </div>
                <h4>Rapid MVP Development:</h4>
                <p>Accelerate your product launch with agile Ruby on Rails development.</p>
              </div>
            </div>
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <div>
                  <img src={fi3} width="40" alt="Expert Maintenance & Optimization" />
                </div>
                <h4>Expert Maintenance & Optimization:</h4>
                <p>Extend the life and performance of your existing Rails application.</p>
              </div>
            </div>
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <div>
                  <img src={fi4} width="40" alt="Scalable Mobile & Web Apps" />
                </div>
                <h4>Scalable Mobile & Web Apps:</h4>
                <p>Build robust apps using Rails as your backend.</p>
              </div>
            </div>
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <div>
                  <img src={fi5} width="40" alt="In-Depth Code Review" />
                </div>
                <h4>In-Depth Code Review:</h4>
                <p>Uncover potential issues and optimize your code for maximum efficiency.</p>
              </div>
            </div>
            <div className="col-md-4 col-sm-6">
              <div className="items_bx height-1" ref={setHeightRef}>
                <h4>Strategic Rails Consulting:</h4>
                <p>Gain expert advice to enhance your existing Rails infrastructure.</p>
                <div className="mt-20 mt-50-md mt-30-sm text-center">
                  <style>
                    {`
                    .calendly-badge-widget .calendly-badge-content {
                      display: inline !important;
                    }
                  `}
                  </style>
                  <PopupWidget
                    className="getademo str" 
                    url="https://tidycal.com/siddharth1/discussion-on-ror-development"
                    rootElement={document.getElementById('root')}
                    text="Schedule a Free Consultation"
                    textColor="#ffffff"
                    color="#00a2ff"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
