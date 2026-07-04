// npm installs
import { useState }  from 'react';
import TwitterIcon   from '@mui/icons-material/Twitter';
import YouTubeIcon   from '@mui/icons-material/YouTube';
import FacebookIcon  from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import {BottomNavigation, BottomNavigationAction} from '@mui/material';

// project imports
import './Footer.css';


/** ----------------------------------------------------------------------------------------
 * 
 * @returns Footer of website
 * ----------------------------------------------------------------------------------------*/
export default function Footer() {

  const [value, setValue] = useState(0)

    // Handler functions for clicking each navigation item
  const handleClickF = () => {
    window.open("http://facebook.com");
  };
  const handleClickT = () => {
    window.open("http://twitter.com");
  };
  const handleClickI = () => {
    window.open("http://instagram.com");
  };
  const handleClickY = () => {
    window.open("http://youtube.com");
  };

  return (
      <div>
          {/*  --- LINKS TO SOCIAL MEDIA  --- */}
          <BottomNavigation className='footer' showLabels value={value} onChange={(event, newValue)=>{setValue(newValue)}} sx={{ backgroundColor: '#141921' }}>
              {/*  --- FACEBOOK ACTION  --- */}
              <BottomNavigationAction onClick={handleClickF} label="Facebook"  value="recents"   style={{color:"#3b5998"}} icon={<FacebookIcon/>} />
              {/*  --- TWITTER ACTION  --- */}
              <BottomNavigationAction onClick={handleClickT} label="Twitter"   value="favorites" style={{color:"#1DA1F2"}} icon={<TwitterIcon/>} />
              {/*  --- INSTAGRAM ACTION  --- */}
              <BottomNavigationAction onClick={handleClickI} label="Instagram" value="nearby"    style={{color:"#C13584"}} icon={<InstagramIcon/>} />
              {/*  --- YOUTUBE ACTION  --- */}
              <BottomNavigationAction onClick={handleClickY} label="YouTube"   value="folder"    style={{color:"#c4302b"}} icon={<YouTubeIcon/>} />
          </BottomNavigation>
      </div>
  );
};