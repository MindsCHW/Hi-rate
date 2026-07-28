import React, { useState } from 'react';
import { MdCheck } from 'react-icons/md';
import './AnimatedDeliveryButton.css';

const AnimatedDeliveryButton = ({ 
  onClick, 
  disabled, 
  type = "button", 
  className = "",
  defaultText = "Bulk Assignment",
  successText = "Assignment Completed"
}) => {
  const [state, setState] = useState('default'); // 'default', 'driving-in', 'loading', 'driving-out', 'success'

  const handleClick = (e) => {
    if (disabled || state !== 'default') {
      e.preventDefault();
      return;
    }
    
    setState('driving-in');
    
    setTimeout(() => {
      setState('loading');
      setTimeout(() => {
        setState('driving-out');
        setTimeout(() => {
          setState('success');
          
          setTimeout(() => {
            setState('default');
          }, 3000);
        }, 1000);
      }, 1000);
    }, 1000);

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      disabled={disabled || state !== 'default'}
      onClick={handleClick}
      className={`animated-delivery-btn ${state !== 'default' ? 'is-animating' : ''} state-${state} ${className}`}
    >
      <div className="delivery-content">
        <span className="delivery-text-default">{defaultText}</span>
        <span className="delivery-text-success">
          <MdCheck /> {successText}
        </span>
        
        {/* Road */}
        <div className="delivery-road"></div>

        {/* Truck */}
        <div className="delivery-truck">
          <div className="truck-body">
            <div className="truck-window"></div>
          </div>
          <div className="truck-wheels">
            <div className="wheel"></div>
            <div className="wheel"></div>
          </div>
        </div>

        {/* Document Stack */}
        <div className="document-stack">
          <div className="document doc-1">
            <div className="doc-header"></div>
            <div className="doc-line"></div>
            <div className="doc-line short"></div>
          </div>
          <div className="document doc-2">
            <div className="doc-header"></div>
            <div className="doc-line"></div>
            <div className="doc-line short"></div>
          </div>
          <div className="document doc-3">
            <div className="doc-header"></div>
            <div className="doc-line"></div>
            <div className="doc-line short"></div>
          </div>
        </div>
      </div>
    </button>
  );
};

export default AnimatedDeliveryButton;
