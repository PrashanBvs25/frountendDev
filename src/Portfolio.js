import React from 'react';

import BG from './BG.png'
import VFilms from './VFilmsLogo.png'
import highlightreel from './highlightreel.svg'
import watchmagic from './watchmagic.svg'
import camGroup from './CamGroup.svg'
import FooterVector from './FooterVector.png'
import frame_port from './frame_port.png'

import skipL from './skipL.png'
import skipR from './skipR.png'

export default function Porfolio(){
  return(
    <div className="services" 
      style={{position: 'relative',   
        minHeight: '100vh',
        overflow: 'hidden'}}
    >
      <img
        src={BG}
        alt="Background"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          pointerEvents: 'none'  
        }}
      />

      <img 
        src={VFilms}
        alt='VFilmsLogo'
        style={{position:'absolute',
            maxWidth: '300px',
            margin: '30px 0 0 10px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={highlightreel}
        alt='highlightreel'
        style={{position:'absolute',
            maxWidth: '300px',
            margin: '200px 0 0 910px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={watchmagic}
        alt='watchmagic'
        style={{position:'absolute',
            maxWidth: '400px',
            margin: '280px 0 0 860px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={camGroup}
        alt='camGroup'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '380px 0 0 230px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        
     <div style={{
        position: 'absolute',
        top: '380px',       // Adjust position as needed
        left: '780px',
        width: '560px',
        height: '315px',
        zIndex: 3,
        border: '2px solid #000',
        boxShadow: '0 0 10px rgba(0,0,0,0.5)'
      }}>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"  // Replace with your video id
          title="YouTube video player"
          
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <img //bottomright
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 1060px',
            transform: 'rotate(90deg)',
            display: 'flex',zIndex:1
            
        }}></img>

        <img //downleft
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 535px',
            transform: 'rotate(180deg)',
            display: 'flex',zIndex:1
            
        }}></img>

        <img //topleft
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 535px',
            transform: 'rotate(270deg)',
            display: 'flex',zIndex:1
            
        }}></img>

        <img //topright
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 1060px',
            transform: 'rotate(360deg)',
            display: 'flex',zIndex:1
            
        }}></img>

        <img 
        src={frame_port}
        alt='frame_port'
        style={{position:'absolute',
            maxWidth: '750px',
            margin: '308px 0 0 690px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={skipR}
        alt='skipR'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '460px 0 0 1370px',
            display: 'flex',
            zIndex:4
            
        }}>   
        </img>

        <img 
        src={skipL}
        alt='skipL'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '460px 0 0 705px',
            display: 'flex',
            zIndex:4
            
        }}>   
        </img>
     </div>

     

     
   );
 }