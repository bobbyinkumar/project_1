
import Header from '../common/Header'
import Footer from '../common/Footer';
import AboutUs from '../common/AboutUs';
import Hero from '../common/Hero';

import React, { useEffect } from 'react';
import MemberImg1 from '../../assets/images/team1.jpg';
import MemberImg2 from '../../assets/images/team2.jpg';
import MemberImg3 from '../../assets/images/team1.jpg';

const About = () => {
  useEffect(() => {
    document.title = "About Us - Walker ERP";
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
       <Hero preHeading='Quality. Integrity. Value' heading='About Us'text='We offer a diverse array of construction services <br />
                                spanning residential, commercial and industrial projects.'/>
        {/* About Us Section */}
        <AboutUs />
        {/* team Section */}
        <section className="section-8 py-5">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className='heading'>Our Team</span>
              <h2>Meet the Experts Behind Our Success</h2>
              <p className='sub-heading'>Our team of skilled professionals is dedicated to delivering exceptional results, ensuring every project is a success.</p>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <img src={MemberImg1} className="card-img-top" alt="Team Member 1" />
                  <div className="card-body p-4">
                    <h5 className="card-title">John Doe</h5>
                    <p className="card-text">CEO & Founder</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <img src={MemberImg2} className="card-img-top" alt="Team Member 2" />
                  <div className="card-body p-4">
                    <h5 className="card-title">Jane Smith</h5>
                    <p className="card-text">Project Manager</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <img src={MemberImg3} className="card-img-top" alt="Team Member 3" />
                  <div className="card-body p-4">
                    <h5 className="card-title">Mike Johnson</h5>
                    <p className="card-text">Lead Architect</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default About