import React, { useState } from 'react';
import VFilms from "./VFilmsLogo.png";
import "./sidebar.css";

export default function Sidebar({ setPage, isOpen, setIsOpen }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleServices = () => setServicesOpen(!servicesOpen);

  const handleNavClick = (pageName) => {
    setPage(pageName);
    setIsOpen(false);
    setServicesOpen(false);
  };

  return(
    <div>
      <button
        onClick={toggleSidebar}
        style={{
          fontSize:'30px',
          margin:'10px',
          cursor:'pointer',
          position:'fixed',
          top:'10px',
          left:'10px',
          zIndex:1000,
          color:'white',
          backgroundColor:'black',
        }}
        aria-label="Toggle Sidebar"
      >
      ❄
      </button>

      <div
        style={{
          width:isOpen?'230px':'0px',
          height:'100%',
          background:'#c2bfb9ff',
          overflowX:'hidden',
          position:'fixed',
          transition:'width 0.3s ease',
          paddingTop:'50px',
          zIndex:2,
        }}
      >
        {isOpen && (
          <nav>
            <div className="grid navbar-text">
              <a
                className="navbar-brand"
                href="#"
                onClick={()=>handleNavClick('home')}
              >
                <img src={VFilms} alt="logo" style={{ height:'70px',marginRight:'30px' }} />
              </a>

              <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{paddingLeft:0}}>
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{outline: 'none'}}
                    onClick={()=>handleNavClick('home')}
                  >
                    Home
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{outline:'none'}}
                    onClick={() => handleNavClick('aboutteam')}
                  >
                    About Team
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{ outline: 'none' }}
                    onClick={() => handleNavClick('aboutus')}
                  >
                    About Us
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{ outline: 'none' }}
                    onClick={toggleServices}
                  >
                    Services {servicesOpen ? '▾' : '▸'}
                  </button>
                  {servicesOpen && (
                    <ul style={{listStyle:'none',paddingLeft:'20px'}}>
                      <li>
                        <button
                          className="btn btn-outline-secondary"
                          style={{width:'190px',margin:'5px 0'}}
                          onClick={() => handleNavClick('services')}
                        >
                          All Services
                        </button>
                      </li>
                      <li>
                        <button
                          className="btn btn-outline-secondary"
                          style={{width:'190px', margin:'5px 0' }}
                          onClick={() => handleNavClick('servicesart')}
                        >
                          Services Art
                        </button>
                      </li>
                      <li>
                        <button
                          className="btn btn-outline-secondary"
                          style={{ width:'190px', margin:'5px 0' }}
                          onClick={() => handleNavClick('servicesfilmpro')}
                        >
                          Services Film Pro
                        </button>
                      </li>
                      <li>
                        <button
                          className="btn btn-outline-secondary"
                          style={{width:'190px',margin:'5px 0'}}
                          onClick={() => handleNavClick('servicesbrand')}
                        >
                          Services Brand
                        </button>
                      </li>
                    </ul>
                  )}
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{outline:'none'}}
                    onClick={() => handleNavClick('portfolio')}
                  >
                    Portfolio
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    style={{outline: 'none'}}
                    onClick={() => handleNavClick('contacts')}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
