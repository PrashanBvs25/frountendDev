import React from 'react';
import AboutUsImg from './AboutUs.png';
 export default function AboutUs(){
  return(
    <div className="AboutUs" 
      style={{position:'relative',width:'100vw',height:'100vh',overflow:'hidden'}}
    >
      <img 
        src={AboutUsImg} 
        alt="AboutUs" 
        style={{ position:'relative',
        width:'100vw',
        height:'100vh',
        overflow:'hidden',
        backgroundImage:`url(${AboutUsImg})`,
        backgroundSize:'contain',
        backgroundRepeat:'no-repeat',
        backgroundPosition:'center center'}} 
      />
     </div>
   );
 }
