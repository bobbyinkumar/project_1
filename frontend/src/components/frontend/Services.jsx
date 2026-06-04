import React from 'react'

import Header from '../common/Header';
import Footer from '../common/Footer';
import Hero from '../common/Hero';
import { useEffect } from 'react';
import ServiceImg from '../../assets/images/construction1.jpg';

const Services = () => {
  useEffect(() => {
    document.title = "Services - Walker ERP";
  }, []);

  return (
    <>
      <Header />
      <Hero
        preHeading="Quality. Integrity. Value"
        heading="Our Services"
        text="We offer a diverse array of construction services spanning residential, commercial and industrial projects."
      />
      <section className="section-3 py-5 bg-light">
        <div className="container">
          <div className="section-header text-center">
            <span>Our Services</span>
            <h2>Our construction services</h2>
            <p>Building endduring Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et aut maiores labore! Odio est culpa enim, autem at voluptas illum molestiae nemo ipsa vero inventore voluptatem libero reprehenderit nihil unde!</p>
          </div>
          <div className="row">
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 1" className='w-100' />
                <div className="service-content">
                  <h3>Service 1</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 2" className='w-100' />
                <div className="service-content">
                  <h3>Service 2</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 3" className='w-100' />
                <div className="service-content">
                  <h3>Service 3</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 4" className='w-100' />
                <div className="service-content">
                  <h3>Service 4</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 4" className='w-100' />
                <div className="service-content">
                  <h3>Service 4</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service-item">
                <img src={ServiceImg} alt="Service 4" className='w-100' />
                <div className="service-content">
                  <h3>Service 4</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                  <a href="#" className="btn btn-primary mt-3">Read More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Services