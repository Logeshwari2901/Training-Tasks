import React, {useState} from "react";
import "./Carousel.css";
const Carousel=()=>{
    const images=["/images/image1.jpg","/images/image2.jpg","/images/image3.jpg","/images/image4.png","/images/image5.jpg"];
    const[currentindex,setCurrentIndex]=useState(0);
    const nextSlide=()=>{
        setCurrentIndex((prevIndex)=>
            prevIndex===images.length-1 ?0:prevIndex+1
        );
    };
    const prevSlide=()=>{
        setCurrentIndex((prevIndex)=>
            prevIndex===0?images.length-1:prevIndex-1
        );
    };
    const navigateImage=(index)=>{
        setCurrentIndex(index);
    };
    return(
       
        
        <div className="carousel">
            
            <button className="arrow left" onClick={prevSlide}>
                &#10094;
            </button>
            <img src={images[currentindex]} alt="carsouel" className="carousel-image"/>
            <button className="arrow right" onClick={nextSlide}>
                &#10095;
            </button>
            <div className="dots">
                {images.map((_, index)=>(
                    <span key={index} className={`dot ${index === currentindex ? "active" : ""}`}
                    onClick={() => navigateImage(index)}>
                        ●
                        </span>
                    )) 
                }
            </div>
        </div>
    

    );

};
export default Carousel;
