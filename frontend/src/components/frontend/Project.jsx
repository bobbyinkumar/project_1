import React from 'react'

import Header from '../common/Header';
import Footer from '../common/Footer';
import Hero from '../common/Hero';
import ConstructionImg from '../../assets/images/construction2.jpg';

const Project = () => {
    return (
        <>
            <Header />
            <main>
                <Hero
                    preHeading="Quality. Integrity. Value"
                    heading="Our Projects"
                    text="We offer a diverse array of construction services spanning residential, commercial and industrial projects."
                />
            </main>
            <section className="section-3 py-5 bg-light">
                <div className="container">
                    <div className="section-header text-center">
                        <span>Our Project</span>
                        <h2>Discover our diverse range of projects</h2>
                        <p>We offer a diverse array of construction services.spanning residential,commercial and industry projects</p>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 1" className='w-100' />
                                <div className="service-content">
                                    <h3>Service 1</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 2" className='w-100' />
                                <div className="service-content">
                                    <h3>Service 2</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 3" className='w-100' />
                                <div className="service-content">
                                    <h3>Service 3</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 4" className='w-100' />
                                <div className="service-content">
                                    <h3>Service 4</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 4" className='w-100' />
                                <div className="service-content">
                                    <h3>Service 4</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-item">
                                <img src={ConstructionImg} alt="Service 4" className='w-100' />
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

export default Project