import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
import './Card.css';

import metalImg from './photos/thrid.png';
import ceramicImg from './photos/teeth3.jpg';
import zirconiaImg from './photos/zirconia.png'; // ✅ Add your actual zirconia image here

 

const Card = () => {
  return (
   
     <div className="card"  id='cards'>
          <div className="image-container">
            <img
              src=''
              alt="Profile"
            />
          </div>
          <div className="content">
            <h2 className="profile-name">Jane Doe</h2>
            <p className="job-title">Frontend Developer</p>
            <p className="description">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea nemo
            </p>
          </div>
          <div className="social-links">
            <a
              className="instagram"
              /* href="https://instagram.com/parth.webdev" */
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a
              className="linkedin"
              /* href="https://www.linkedin.com/in/parth-johar/" */
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a
              className="twitter"
           /*    href="https://twitter.com/parth_webdev" */
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faTwitter} />
            </a>
          </div>
            </div>
  );
};

export default Card;
