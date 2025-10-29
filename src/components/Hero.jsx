import React from "react";
import image from "../images/aboutimg.jpg";
import "../styles/hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="DoctorIMG1-content">
        <h1>
          Your Health, <br />
          Our Responsibility
        </h1>
        <p>
          Bengaluru, known for its vibrant tech parks and green spaces.
          Famous companies, modern hospitals, and heritage sites make it special.
          Bengaluru attracts young talent and global businesses across industries.
          Educational institutes, research centers, and a rich culture thrive here.
          Traffic and rains challenge the city, but people love its energy!

        </p>
      </div>
      <div className="DoctorIMG1-img">
        <img
          src={image}
          alt="DoctorIMG1"
        />
      </div>
    </section>
  );
};

export default Hero;
