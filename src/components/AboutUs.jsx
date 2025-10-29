import React from "react";
import image from "../images/DoctorIMG1.jpg";

const AboutUs = () => {
  return (
    <>
      <section className="container">
        <h2 className="page-heading about-heading">About Us</h2>
        <div className="about">
          <div className="DoctorIMG1-img">
            <img
              src={image}
              alt="DoctorIMG1"
            />  
          </div>
          <div className="DoctorIMG1-content">
            <p>
              Bengaluru, a city known for top hospitals and expert doctors.
              Advanced medical care, multi-specialty hospitals, and modern clinics are here.
              Patients visit Bengaluru for trusted treatments and health check-ups.
              Doctors offer specialized care in cardiology, neurology, and more.
              Online appointments and digital reports make healthcare faster and easier.

            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
