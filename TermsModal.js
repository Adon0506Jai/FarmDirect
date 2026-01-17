import React from 'react';
import './TermsModal.css';

const TermsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Terms & Conditions & Privacy Policy</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <section>
            <h3>1. User Responsibility</h3>
            <p>
              Users are responsible for maintaining the confidentiality of their account credentials. 
              All activities that occur under your account are your responsibility.
            </p>
          </section>
          
          <section>
            <h3>2. Data Storage</h3>
            <p>
              This is a prototype/demo application. All data is stored locally in your browser using localStorage. 
              Data will be lost if you clear your browser cache or use a different device.
            </p>
          </section>
          
          <section>
            <h3>3. No Real Payments</h3>
            <p>
              This platform does not process real payments. All transactions are simulated for demonstration purposes only.
            </p>
          </section>
          
          <section>
            <h3>4. Delivery Information</h3>
            <p>
              Delivery may be delayed due to unfortunate circumstances such as weather conditions, 
              transportation issues, or other unforeseen events. We appreciate your understanding.
            </p>
          </section>
          
          <section>
            <h3>5. Prototype Disclaimer</h3>
            <p>
              This is a prototype/demo application built for demonstration purposes. 
              It is not a production-ready system and should not be used for actual commercial transactions.
            </p>
          </section>
          
          <section>
            <h3>6. Privacy Policy</h3>
            <p>
              Your personal information (name, phone number, address) is stored locally in your browser. 
              We do not collect, share, or transmit any data to external servers. 
              However, since this is a demo application, please do not use real sensitive information.
            </p>
          </section>
        </div>
        <div className="modal-footer">
          <button className="btn-primary" onClick={onClose}>I Understand</button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
