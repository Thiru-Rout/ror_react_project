import React from 'react';
import Trust1 from '../Assets/i1-aadhars.png';
import Trust2 from '../Assets/i1-cefs.png';
import Trust3 from '../Assets/i1-droolss.png';
import Trust4 from '../Assets/i1-elans.png';
import Trust5 from '../Assets/i1-kubers.png';
import Trust6 from '../Assets/i1-proodles.png';
import Trust7 from '../Assets/i1-wacs.png';
import Trust8 from '../Assets/i1-woopas.png';

const TrustedBusinesses = () => {
  return (
    <section className="section_bx3">
      <div className="container">
        <h2 className="text-center">Trusted by Leading Businesses</h2>
        <h2 className="text-center tailwebs-red">50+ Projects</h2>
        <div className="csd mt-50 mt-30-sm">
          <img style={{ width: '20%' }} src={Trust1} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust3} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust2} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust4} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust5} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust6} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust7} loading="lazy" alt="elan" />
          <img style={{ width: '20%' }} src={Trust8} loading="lazy" alt="elan" />
        </div>
      </div>
    </section>
  );
};

export default TrustedBusinesses;
