import React from 'react';
import Hero from './Hero.png';

export default function HomePage() {
  return (
    <div className='app' style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <img
        src={Hero}
        alt="hero"
        style={{
          position: 'fixed',  // fixed to viewport
          top: 0,
          left: 0,
          width: '100vw',     // viewport width
          height: '100vh',    // viewport height
          objectFit: 'cover',
          zIndex: -1,         // behind content
          pointerEvents: 'none'
        }}
      />
      {/* Your page content here */}
    </div>
  );
}
