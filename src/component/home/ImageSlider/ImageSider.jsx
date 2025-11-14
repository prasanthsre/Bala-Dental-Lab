import React from 'react';
 import i1 from './imgslider/1.png';
import i2 from './imgslider/2.png';
import i3 from './imgslider/3.png';
import i4 from './imgslider/4.png';
import i5 from './imgslider/5.png';
import i6 from './imgslider/6.png';
import i7 from './imgslider/7.png';
import i8 from './imgslider/8.png';  
import './ImageSider.css';

const images = [  i1, i2, i3, i4, i5, i6, i7, i8  ];

const ImageSlider = () => {
  return (
   
      
   
    <div className="image-slider-wrapper">
       <h3 className='titleCarousel' >Our Works</h3>
      <div className="carousel">
       
        <div className="image-track">
          {images.concat(images).map((img, index) => (
            <img key={index} src={img} alt={`slide-${index}`} />
          ))}
        </div>
      </div>
    </div>
  
  );
};

export default ImageSlider;
