import React from 'react';
import BG from './BG.png'
import VFilms from './VFilmsLogo.png'
import tape from './tape.png'
import FootVector from './FooterVector.png'
import underline from './underline_service.svg'
import artpic from './artpic.png'
import Vart from './Vart.svg'
import art_cont from './art_cont.svg'
import icon1 from './icon1.svg'
import icon2 from './icon2.svg'
import icon3 from './icon3.svg'
import icon4 from './icon4.svg'
import explorNow from './explorNow.svg'
import arrow from './Arrow.svg'
import win from './win.svg'

 export default function servicesArt(){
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
            margin: '30px 0 0 1px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

    
        <img 
        src={underline}
        alt='underline'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '250px 0 0 680px',
            transform:'rotate(180deg)',
            display: 'flex',
            zIndex:3
            
        }}>   
        </img>

        
        

        <img 
        src={FootVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 1760px',
            transform: 'rotate(180deg)',
            display: 'flex',zIndex:2
            
        }}></img>


        <img 
        src={FootVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '510px 0 0 1px',
           
            display: 'flex',zIndex:2
            
        }}></img>

         <img 
        src={artpic}
        alt='photo'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '290px 0 0 300px',
            display: 'flex',
            transform:'rotate(6deg)',
            zIndex:2
            
        }}>   
        </img>


        

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '290px 0 0 310px',
            display: 'flex',
            zIndex:2,
            transform:'rotate(-10deg)'
            
        }}>   
        </img>

       <img 
        src={art_cont}
        alt='art'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '350px 0 0 1115px',
            
            display: 'flex',
            zIndex:3
            
        }}></img>
        
        <img 
        src={Vart}
        alt='vart'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '215px 0 0 700px',
            
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={icon1}
        alt='icon1'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '550px 0 0 825px',
            display: 'flex',
            zIndex:2
        }}>   
        </img> 

        <img 
        src={icon2}
        alt='icon2'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '590px 0 0 1780px',
            display: 'flex',
            zIndex:2
        }}>   
        </img>

        <img 
        src={icon3}
        alt='icon3'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '850px 0 0 1565px',
            display: 'flex',
            zIndex:2
        }}>   
        </img>


        <img 
        src={icon4}
        alt='icon4'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '150px 0 0 1615px',
            display: 'flex',
            zIndex:2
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

        <img 
        src={win}
        alt='win'
        style={{position:'absolute',
            maxWidth: '400px',
            margin: '190px 0 0 210px',
            display: 'flex', 
            zIndex:3,
            transform:'rotate(-20deg)'            
        }}>   
        </img>
     </div>

     
   );
 }

