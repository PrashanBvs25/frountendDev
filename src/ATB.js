import React from 'react';

export default function ATB({ style = {}, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: '#fa6a2d',
        color: '#fff',
        padding: '12px 32px',
        border: 'none',
        borderRadius: '32px',
        fontSize: '18px',
        fontWeight: '500',
        boxShadow: '0 2px 8px 0 rgba(250,106,45,0.12)',
        cursor: 'pointer',
        outline: 'none',
        transition: 'background 0.2s',
        ...style
      }}
    >
      View Portfolio
    </button>
  );
}
