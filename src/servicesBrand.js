import React from 'react';
import AboutUsImg from './AboutUs.png';
import BG from './BG.png'
import VFilms from './VFilmsLogo.png'
import servicepic1 from './servicepic1.png'
import tape from './tape.png'
import FootVector from './FooterVector.png'
import underline from './underline_service.svg'
import brandpic from './brandpic.png'
import brandvioce from './brandvoic.svg'
import vcreate from './vcreate.svg'
import work from './work.svg'
import explorNow from './explorNow.svg'
import arrow from './Arrow.svg'
import win from './win.svg'

 export default function services(){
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
        src={brandpic}
        alt='photo'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '290px 0 0 300px',
            display: 'flex',
            transform:'rotate(-6deg)',
            zIndex:2
            
        }}>   
        </img>

        

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '290px 0 0 580px',
            display: 'flex',
            transform:'rotate(50deg)',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={vcreate}
        alt='vcreate'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '430px 0 0 1000px',
            
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={brandvioce}
        alt='brandvoice'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '200px 0 0 715px',
            display: 'flex',
            zIndex:2
        }}>   
        </img>

        <img 
        src={work}
        alt='work'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '550px 0 0 825px',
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

