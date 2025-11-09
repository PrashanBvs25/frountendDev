import React from 'react';
import About_Team from './AboutTeam.png';
import ViewPortfolioButton from './ATB'; 

export default function Abouteam({goToPortfolio}){
  return(
    <div
      className="app"
      style={{position:'fixed',width:'100vw',height:'100vh',overflow:'hidden' }}
    >
      <img
        src={About_Team}
        alt="About_Team"
        style={{
          position: 'relative',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          backgroundImage: `url(${About_Team})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center center',
          zIndex: 1,
        }}
      />
      <ViewPortfolioButton
        style={{
          position:'absolute',
          width:'190px',
          height:'50px',
          right:'670px',
          top:'900px',
          zIndex:9,
        }}
        onClick={goToPortfolio}
      />
    </div>
  );
}

