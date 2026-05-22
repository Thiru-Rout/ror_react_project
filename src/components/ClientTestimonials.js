import React from 'react';
import useEqualHeight from '../Hooks/useEqualHeight'; // Adjust the path as necessary
import elanLogo from '../Assets/elan-new-logo.webp';
import wacLogo from '../Assets/wac-new-logo.webp';
import woopaLogo from '../Assets/woopa-new-logo.webp';

const ClientTestimonials = () => {
  const setHeightRef = useEqualHeight('height-5');

  return (
    <div className="section_bx3">
      <div className="container">
        <div className="text-center">
          <h2>What Our Clients Say</h2>
        </div>
        <div className="row mt-50 mt-30-sm">
          <div className="col-md-4 col-sm-6">
            <div className="card-style-1">
              <div className="img-style-1">
                <img src={elanLogo} loading="lazy" alt="Elan New Logo" />
              </div>
              <p className="mt-30 height-5" ref={setHeightRef}>Working with Tailwebs Technology on Elan Furnishing's digital presence has been
                a
                game-changer. From revamping our
                website to managing social media and performance marketing, they've exceeded expectations. Tailwebs
                brings
                creativity,
                precision, and a strategic approach to every aspect. As the owner of Elan Furnishing, I'm delighted with
                the
                results and
                highly recommend Tailwebs for comprehensive digital solutions.</p>
              <div className="mt-30">
                <h4>Poonam</h4>
              </div>
              <div className="mt-10">
                <p>Elan Furnishing</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 mt-10-sm">
            <div className="card-style-1">
              <div className="img-style-1">
                <img src={wacLogo} alt="WAC New Logo" loading="lazy" />
              </div>
              <p className="mt-30 height-5" ref={setHeightRef}>My 4-year partnership with Tailwebs Technology has been outstanding.<br />
                Starting as a paid project, it evolved into a lasting collaboration with a dedicated team of 5 experts.
                Excellent
                communication and a pivotal visit to their India headquarters strengthened our bond.<br />
                Tailwebs' support during our startup phase has been invaluable. Highly recommend for tech outsourcing.
              </p>
              <div className="mt-30">
                <h4>Georgina</h4>
              </div>
              <div className="mt-10">
                <p>WAC CEO</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 mt-10-sm">
            <div className="card-style-1">
              <div className="img-style-1">
                <img src={woopaLogo} alt="Woopa New Logo" loading="lazy" />
              </div>
              <p className="mt-30 height-5" ref={setHeightRef}>Woopa's Employee Time Login app has transformed our company's time
                management.<br />
                As a company CEO, its user-friendly design and efficiency in tracking hours make it a must-have tool for
                streamlined
                employee management.<br />
                Woopa is indispensable for businesses looking to enhance productivity through effective time tracking.
              </p>
              <div className="mt-30">
                <h4>Vedika Didwania</h4>
              </div>
              <div className="mt-10">
                <p>Trumpet CEO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientTestimonials;
