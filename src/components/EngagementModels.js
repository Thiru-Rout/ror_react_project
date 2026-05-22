import React from 'react';
import { PopupWidget } from 'react-calendly';
import useEqualHeight from '../Hooks/useEqualHeight'; // Adjust the path as necessary

const EngagementModels = () => {
  const setHeightRef = useEqualHeight('height-3');

  return (
    <div className="section_bx2">
      <div className="container">
        <h2 style={{ textAlign: 'center' }}>Flexible Engagement Models to Fit Your Needs</h2>
        <div className="hwd row mt-50 mt-50-sm">
          <div className="col-md-4">
            <div className="p-25 white height-3" ref={setHeightRef} style={{ background: 'rgba(74, 74, 74, 1)' }}>
              <h4>Single Resource:</h4>
              <p>Integrate a dedicated Rails developer into your in-house team.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-25 white height-3" ref={setHeightRef} style={{ background: 'rgba(74, 74, 74, 1)' }}>
              <h4>Dedicated Team:</h4>
              <p>Assemble a custom Rails development team for your project.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-25 white height-3" ref={setHeightRef} style={{ background: 'rgba(74, 74, 74, 1)' }}>
              <h4>Full Project Outsourcing:</h4>
              <p>Offload your entire development process to our experienced team.</p>
            </div>
          </div>
        </div>
        <div className="mt-20 mt-50-md text-center">
          <PopupWidget
            className="getademo str"
            url="https://tidycal.com/siddharth1/discussion-on-ror-development"
            rootElement={document.getElementById('root')}
            text="Discuss Your Project Today"
            textColor="#ffffff"
            color="#00a2ff"
          />
        </div>
      </div>
    </div>
  );
};

export default EngagementModels;
