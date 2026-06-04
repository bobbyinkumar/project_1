import React from 'react'
import Header from '../common/Header';
import Footer from '../common/Footer';
import Hero from '../common/Hero';
import ConstructionImg from '../../assets/images/construction2.jpg';

const Blogs = () => {
    return (
        <>
            <Header />
            <main>
                <Hero
                    preHeading="Quality. Integrity. Value"
                    heading="Our Blogs"
                    text="We offer a diverse array of construction services spanning residential, commercial and industrial projects."
                />
            </main>
              <section className="section-6 py-5 bg-light text-center">
                      <div className="container">
                        <div className="section-header text-center">
                          <span>Blog & News</span>
                          <h2>What people are saying about us</h2>
                          <p>we offer a diverse array of construction services,spanning residential,commercial and industrial projects</p>
            
                        </div>
                        <div className="row">
                          <div className="col-md-4">
                            <div className="card shadow border-0 blog-item">
                              <div className="card-header p-0">
                                <img src={ConstructionImg} alt="Blog 1" className='card-img-top' />
                              </div>
                              <div className="card-body p-4">
                                <div className="mb-3">
                                  <a href="#" className='title'>Crafting structures that last</a>
                                </div>
                                <a href="#" className="btn btn-primary small">Read More</a>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="card shadow border-0 blog-item">
                              <div className="card-header p-0">
                                <img src={ConstructionImg} alt="Blog 2" className='card-img-top' />
                              </div>
                              <div className="card-body p-4">
                                <div className="mb-3">
                                  <a href="#" className='title'>Why choose our services?</a>
                                </div>
                                <a href="#" className="btn btn-primary small">Read More</a>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="card shadow border-0 blog-item">
                              <div className="card-header p-0">
                                <img src={ConstructionImg} alt="Blog 3" className='card-img-top' />
                              </div>
                              <div className="card-body p-4">
                                <div className="mb-3">
                                  <a href="#" className='title'>Top 10 Construction Tips</a>
                                </div>
                                <a href="#" className="btn btn-primary small">Read More</a>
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

export default Blogs