import React from 'react';
import BG from './BG.png';
import FooterVector from './FooterVector.png'
import Join_story from './Join_story.svg'
import readyto_bring from './readyto_bring.svg'
import content_cont from './content_cont.svg'
import VFilmsLogo from './VFilmsLogo.png'
export function Contacts() {
  return (
    <div
      className="app"
      style={{
        position: 'relative',   
        minHeight: '100vh',
        overflow: 'hidden'
      }}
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
        src={VFilmsLogo}
        alt='VFilmsLogo'
        style={{position:'absolute',
            maxWidth: '800px',
            margin: '30px 0 0 6px',
            display: 'flex',
            zIndex:2
            
        }}>   
        </img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 4px',
            display: 'flex',
            zIndex:2
            
        }}>
            
        </img>
        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 335px',
            transform: 'rotate(180deg)',
            display: 'flex',zIndex:2
            
        }}>
            
        </img>
        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '512px 0 0 850px',
            transform: 'rotate(90deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 850px',
            transform: 'rotate(360deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 335px',
            transform: 'rotate(270deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={FooterVector}
        alt='footvector'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '1px 0 0 1765px',
            transform: 'rotate(180deg)',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={Join_story}
        alt='join_story'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '100px 0 0 1530px',
            display: 'flex',zIndex:2
            
        }}></img>

        <img 
        src={readyto_bring}
        alt='readyto_bring'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '200px 0 0 1380px',
            
            display: 'flex',zIndex:10
            
        }}></img> 

        <img 
        src={content_cont}
        alt='content_cont'
        style={{position:'absolute',
            maxWidth: '600px',
            margin: '486px 0 0 580px',
            
            display: 'flex',zIndex:2
            
        }}></img>
        
        
      
      {/* Main content (including the form) */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <form
          style={{
            maxWidth: '600px',
            
            margin: '300px 0 0 1350px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            background: 'transparent', 
            borderRadius: '10px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            padding: '30px',
            height:'500px',
            zIndex:10
          }}
        >
          <input
            type="text"
            placeholder="Your name*"
            style={{
              padding: '12px',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 1.5px 4px rgba(0,0,0,0.07)',
              fontSize: '16px',
            }}
            required
          />
          <input
            type="email"
            placeholder="Your email*"
            style={{
              padding: '12px',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 1.5px 4px rgba(0,0,0,0.07)',
              fontSize: '16px',
            }}
            required
          />
          <input
            type="text"
            placeholder="Phone"
            style={{
              padding: '12px',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 1.5px 4px rgba(0,0,0,0.07)',
              fontSize: '16px',
            }}
          />
          <textarea
            placeholder="Your message*"
            rows={4}
            style={{
              padding: '12px',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 1.5px 4px rgba(0,0,0,0.07)',
              fontSize: '16px',
              resize: 'vertical',
            }}
            required
          />
          <button
            type="submit"
            style={{
              background: '#fa6a2d',
              color: '#fff',
              border: 'none',
              borderRadius: '22px',
              padding: '10px 36px',
              fontSize: '18px',
              fontWeight: 500,
              margin: '90px auto 0 auto',
              display: 'block',
              boxShadow: '0 2px 8px 0 rgba(250,106,45,0.16)',
              cursor: 'pointer',
            }}
            >
            Submit
          </button>
        </form>
      </div>
      
    </div>
  );
}
