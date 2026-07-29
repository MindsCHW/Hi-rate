import React, { useState } from 'react';
import { LuSend } from 'react-icons/lu';
import { MdCheck } from 'react-icons/md';
import './AnimatedAssignButton.css';

const AnimatedAssignButton = ({ 
  onClick, 
  disabled, 
  type = "button", 
  className = "",
  defaultText = "Assign Work",
  successText = "Assigned"
}) => {
  const [state, setState] = useState('default'); // 'default', 'sending', 'transitioning', 'success'

  const handleClick = (e) => {
    if (disabled || state !== 'default') {
      if (e) e.preventDefault();
      return;
    }
    
    setState('sending');
    
    // Step 2: Airplane launch takes 900ms
    setTimeout(() => {
      // Step 3: Transition states (CSS transitions take 400ms)
      setState('transitioning');
      
      setTimeout(() => {
        // Step 4: Full success state
        setState('success');
        
        // Step 6: Wait 3.5s and reset
        setTimeout(() => {
          setState('default');
        }, 3500);
      }, 400);
    }, 900);

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      disabled={disabled || state !== 'default'}
      onClick={handleClick}
      className={`animated-assign-btn state-${state} ${className}`}
      aria-live="polite"
    >
      <div className="btn-layer-default" aria-hidden={state === 'transitioning' || state === 'success'}>
        <span className="plane-wrapper">
          <LuSend className="btn-icon-plane" />
          <span className="plane-trail"></span>
        </span>
        <span className="btn-text-default">{defaultText}</span>
      </div>
      
      <div className="btn-layer-success" aria-hidden={state === 'default' || state === 'sending'}>
        <MdCheck className="btn-icon-check" />
        <span>{successText}</span>
      </div>
    </button>
  );
};

export default AnimatedAssignButton;
