import React from 'react';
import Success from '../Assets/succses-story-car.webp';
import { PopupWidget } from 'react-calendly';

const HeroSection = () => {
  return (
    <section className="slider_area hm" id="home" style={{ paddingLeft: '40px' }}>
      <div className="container">
        <div className="hm-slide-bn2">
          <div className="row d-flex d-block-sm align-center">
            <div className="col-md-6 col-sm-6">
              <div className="banner-content show-on-scroll pop" style={{ paddingLeft: 0 }}>
                <h1>Level Up Your Rails App: Expert <span>Ruby on Rails</span> Development</h1>
                <ul>
                  <li><strong>Upgrade</strong></li>
                  <li><strong>Maintain</strong></li>
                  <li><strong>Build New</strong></li>
                </ul>
                <h4>We deliver high-quality Rails solutions tailored to your needs.</h4>
                <style>
                  {`
                    .calendly-overlay .calendly-popup {
                      max-height: 900px;
                    }
                  `}
                </style>
                <div className='mt-50'>
                <PopupWidget
                  className="getademo str"
                  url="https://tidycal.com/siddharth1/discussion-on-ror-development"
                  rootElement={document.getElementById('root')}
                  text="GET A FREE CONSULTATION"
                  textColor="#ffffff"
                  color="#00a2ff"
                />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="app-img show-on-scroll pop m-auto">
                <img src={Success} alt="Cunnekt Whatsapp Business API" className="alignnone mt-30-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
