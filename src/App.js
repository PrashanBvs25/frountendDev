import React, { useState } from 'react';
import Sidebar from './sidebar';
import HomePage from './HomePage';
import Abouteam from './About_Team';
import AboutUs from './AboutUs';
import Services from './services';      
import ServicesArt from './servicesArt';
import ServicesFilmPro from './servicesFilmPro';
import ServicesBrand from './servicesBrand';
import PortFolio from './Portfolio';
import { Contacts } from './contact';

function App(){
  const [page,setPage]=useState('home');
  const [sidebarOpen, setSidebarOpen]=useState(false);
  return(
    <>
      <Sidebar setPage={setPage} isOpen={sidebarOpen} setIsOpen={setSidebarOpen}/>
      <main
        style={{
          marginLeft:sidebarOpen?'230px':'0px',
          padding:'20px',
          transition:'margin-left 0.3s ease',
        }}
      >
        {page==='home'&&<HomePage/>}
        {page==='aboutteam'&&<Abouteam goToPortfolio={()=>setPage('portfolio')}/>}
        {page==='aboutus'&&<AboutUs/>}
        {page==='services'&&<Services/>} 
        {page==='servicesart'&&<ServicesArt/>}
        {page==='servicesfilmpro'&&<ServicesFilmPro/>}
        {page==='servicesbrand'&&<ServicesBrand/>}
        {page==='portfolio'&&<PortFolio/>}
        {page==='contacts'&&<Contacts/>}
      </main>
    </>
  );
}

export default App;
