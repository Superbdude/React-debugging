import React from 'react';

const Counter = ({ count, onIncrement, onDecrement, onReset }) => {
  return (
    <div className="counter-section">
      <h2>Counter Component</h2>
      
      <div className="counter-display">
        {/* Bug 8: Will show undefined initially due to uninitialized state */}
        Count: {count}
      </div>

      <div className="counter-buttons">
        <button className="btn-success" onClick={onIncrement}>
          Increment
        </button>
        <button className="btn-danger" onClick={onDecrement}>
          Decrement
        </button>
        <button className="btn-primary" onClick={onReset}>
          Reset
        </button>
      </div>

      {/* Bug 9: Conditional rendering logic error */}
      {count > 10 && (
        <p style={{color: 'red', marginTop: '10px'}}>
          Counter is getting high!
        </p>
      )}

      {count < 0 && (
        <p style={{color: 'orange', marginTop: '10px'}}>
          Counter is negative!
        </p>
      )}
    </div>
  );
};

export default Counter;
