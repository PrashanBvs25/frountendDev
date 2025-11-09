import React from 'react';
import AboutUsImg from './AboutUs.png';
import BG from './BG.png'
import VFilms from './VFilmsLogo.png'
import service_bottom from './service_bottom.svg'
import servicepic1 from './servicepic1.png'
import servicepic2 from './servicepic2.png'
import servicepic3 from './servicepic3.png'
import FooterVector from './FooterVector.png'
import tape from './tape.png'
import service_story_board from './service_story_board.svg'
import underline from './underline_service.svg'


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
            maxWidth: '800px',
            margin: '30px 0 0 100px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        

        
        <img 
        src={service_bottom}
        alt='service_bottom'
        style={{position:'absolute',
            maxWidth: '1500px',
            margin: '590px 0 0 -700px',
            display: 'flex',
            transform:'rotate(90deg)',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 1450px',
            transform: 'rotate(90deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 935px',
            transform: 'rotate(180deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 935px',
            transform: 'rotate(270deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 1450px',
            transform: 'rotate(360deg)',
            display: 'flex',zIndex:2
            
        }}></img>


        <img 
        src={service_bottom}
        alt='service_bottom'
        style={{position:'absolute',
            maxWidth: '1500px',
            margin: '1330px 0 0 1510px', 
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={service_bottom}
        alt='service_bottom'
        style={{position:'absolute',
            maxWidth: '1500px',
            margin: '1330px 0 0 10px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={service_bottom}
        alt='service_bottom'
        style={{position:'absolute',
            maxWidth: '1500px',
            margin: '710px 0 0 2270px',
            transform:'rotate(-90deg)',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

         <img 
        src={servicepic1}
        alt='photo'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '440px 0 0 695px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={servicepic2}
        alt='photo'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '510px 0 0 1255px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={servicepic3}
        alt='photo'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '450px 0 0 1715px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '450px 0 0 745px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '480px 0 0 1415px',
            transform:'rotate(180deg)',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={tape}
        alt='tape'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '480px 0 0 2015px',
            transform:'rotate(-145deg)',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img> 

        <img 
        src={service_story_board}
        alt='service_story_board'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '300px 0 0 1115px',
            
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>
        <img 
        src={underline}
        alt='underline'
        style={{position:'absolute',
            maxWidth: '700px',
            margin: '330px 0 0 1115px',
            
            display: 'flex',
            zIndex:2,
            transform:'rotate(180deg)'
            
        }}>   
        </img>

     </div>

     
   );
 }

