import React from "react";
import BG from './BG.png'
import VFilms from './VFilmsLogo.png'
import filmmaking_cont from'./filmmaking_cont.svg'
import filmPropic from './filmPropic.png'
import service_pro_list from './service_pro_list.svg'
import cam from './cam.png'
import cam1 from './cam1.svg'
import cam2 from './cam2.svg'
import cam3 from './cam3.svg'
import tape from './tape.png'
import underline_service from './underline_service.svg'
import explorNow from './explorNow.svg'
import arrow from './Arrow.svg'


 export default function servicesFilmPro(){
  return(
    <div className="services" 
      style={{position: 'relative',   
        minHeight: '100vh',
        overflow: 'hidden'}}
    >
      <img
        src={BG}
        alt="contact"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          pointerEvents: 'none'  // Allow clicks through the image
        }}
      />
      <img 
        src={VFilms}
        alt='VFilmsLogo'
        style={{position:'absolute',
            maxWidth: '200px',
            margin: '10px 0 0 10px',
            display: 'flex',
            zIndex:2 
        }}>   
        </img>

        <img 
        src={filmmaking_cont}
        alt='filmmaking'
        style={{position:'absolute',
            maxWidth: '900px',
            margin: '150px 0 0 700px',
            display: 'flex',
            zIndex:2  
        }}>   
        </img>

        <img 
        src={filmPropic}
        alt='filmPropic'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '250px 0 0 300px',
            transform:'rotate(5deg)',
            display: 'flex',
            zIndex:2   
        }}>   
        </img>

        <img 
        src={service_pro_list}
        alt='service_pro_list'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '400px 0 0 1100px',
            display: 'flex',
            zIndex:2   
        }}>   
        </img>

        <img 
        src={cam}
        alt='cam'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '600px 0 0 900px',
            display: 'flex',
            zIndex:2            
        }}>   
        </img>

        <img 
        src={cam1}
        alt='cam'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '700px 0 0 1750px',
            display: 'flex',
            zIndex:2            
        }}>   
        </img>

        <img 
        src={cam2}
        alt='cam'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '110px 0 0 1650px',
            display: 'flex',
            zIndex:2            
        }}>   
        </img>

        <img 
        src={cam3}
        alt='cam'
        style={{position:'absolute',
            maxWidth: '100px',
            margin: '350px 0 0 1950px',
            display: 'flex',
            zIndex:2            
        }}>   
        </img>

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '500px',
            margin: '250px 0 0 480px',
            display: 'flex',
            zIndex:2            
        }}>   
        </img>

        <img 
        src={underline_service}
        alt='underline_service'
        style={{position:'absolute',
            maxWidth: '900px',
            margin: '190px 0 0 650px',
            display: 'flex',
            transform:'rotate(180deg)',
            zIndex:3            
        }}>   
        </img>

        <img 
        src={explorNow}
        alt='explorNow'
        style={{position:'absolute',
            maxWidth: '200px',
            margin: '890px 0 0 1150px',
            display: 'flex', 
            zIndex:3            
        }}>   
        </img>

        <img 
        src={arrow}
        alt='arrow'
        style={{position:'absolute',
            maxWidth: '200px',
            margin: '930px 0 0 1180px',
            display: 'flex', 
            zIndex:3            
        }}>   
        </img>

        
    </div> 
   );
}