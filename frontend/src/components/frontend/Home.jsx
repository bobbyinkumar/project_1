
import AboutImgae from '../../assets/images/about-us.jpg';
import ServiceImg from '../../assets/images/construction1.jpg'
import ConstructionImg from '../../assets/images/construction2.jpg'
import AvatarImg from '../../assets/images/author-2.jpg'



import Header from '../common/Header';
import Footer from '../common/Footer';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Pagination } from 'swiper/modules';
import 'swiper/css/pagination';
import { useEffect } from 'react';
import AboutUs from '../common/AboutUs';

const Home = () => {
  useEffect(() => {
    document.title = "Home - Walker ERP";
  }, []);

  return (

    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="section-1">
          <div className="hero d-flex  align-items-center">
            <div className="container-fluid">
              <div className='text-center'>
                <span className='heading'>A Simple & Lightweight ERP Software for Textile Industry</span>
                <h1>Build your business with Walker ERP</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                <div className="mt-3">
                  <a href="#" className='btn btn-primary'>Get Started</a>
                  <a href="#" className='btn btn-secondary ms-2'>Learn More</a>
                </div>
                <div />
              </div>
            </div>
          </div>
        </section>
        {/* About Us Section */}
        <AboutUs />
        {/* Services Section */}
        <section className="section-3 py-5 bg-light">
          <div className="container-fluid">
            <div className="section-header text-center">
              <span>Our Services</span>
              <h2>Our construction services</h2>
              <p>Building endduring Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et aut maiores labore! Odio est culpa enim, autem at voluptas illum molestiae nemo ipsa vero inventore voluptatem libero reprehenderit nihil unde!</p>
            </div>
            <div className="row">
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ServiceImg} alt="Service 1" className='w-100' />
                  <div className="service-content">
                    <h3>Service 1</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ServiceImg} alt="Service 2" className='w-100' />
                  <div className="service-content">
                    <h3>Service 2</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ServiceImg} alt="Service 3" className='w-100' />
                  <div className="service-content">
                    <h3>Service 3</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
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
        {/* Why choose Us */}

        <section className="section-4 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Why Choose Us</span>
              <h2>Why choose our construction services</h2>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="card shadow border-0 feature-item text-center">
                  <i className="fas fa-hard-hat fa-3x mb-3"></i>
                  <h3>Experienced Team</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 feature-item text-center">
                  <i className="fas fa-tools fa-3x mb-3"></i>
                  <h3>Quality Workmanship</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 feature-item text-center">
                  <i className="fas fa-clock fa-3x mb-3"></i>
                  <h3>Timely Completion</h3>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Product Section */}
        <section className="section-3 py-5 bg-light">
          <div className="container-fluid">
            <div className="section-header text-center">
              <span>Our Product</span>
              <h2>Our construction services</h2>
              <p>Building endduring Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et aut maiores labore! Odio est culpa enim, autem at voluptas illum molestiae nemo ipsa vero inventore voluptatem libero reprehenderit nihil unde!</p>
            </div>
            <div className="row">
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ConstructionImg} alt="Service 1" className='w-100' />
                  <div className="service-content">
                    <h3>Service 1</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ConstructionImg} alt="Service 2" className='w-100' />
                  <div className="service-content">
                    <h3>Service 2</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="service-item">
                  <img src={ConstructionImg} alt="Service 3" className='w-100' />
                  <div className="service-content">
                    <h3>Service 3</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    <a href="#" className="btn btn-primary mt-3">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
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


        {/* Call to Action Section */}

        <section className="section-5 py-5 text-center">
          <div className="container">
            <div className="section-header text-center">
              <span>Testimonial</span>
              <h2>What our clients say about us</h2>
              <p>we offer a diverse array of construction services,spanning residential,commercial and industrial projects</p>
              <a href="#" className='btn btn-primary'>Contact Us</a>
            </div>
            <Swiper
              modules={[Pagination]}
              spaceBetween={50}
              slidesPerView={3}
              pagination={{ clickable: true }}

            >
              <SwiperSlide>
                <div className="card shadow border-0 testimonial-item">
                  <div className="card-body p-4">
                    <div className='rating'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className='content py-4'>
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                    <hr />
                    <div className='d-flex'>
                      <div>
                        <img src={AvatarImg} alt="Client 1" className='rounded-circle' width="50" height="50" />
                      </div>
                      <div className='ps-2'>
                        <div className='name'>John Doe</div>
                        <div>CEO, Company</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card shadow border-0 testimonial-item">
                  <div className="card-body p-4">
                    <div className='rating'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className='content py-4'>
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                    <hr />
                    <div className='d-flex'>
                      <div>
                        <img src={AvatarImg} alt="Client 1" className='rounded-circle' width="50" height="50" />
                      </div>
                      <div className='ps-2'>
                        <div className='name'>John Doe</div>
                        <div>CEO, Company</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card shadow border-0 testimonial-item">
                  <div className="card-body p-4">
                    <div className='rating'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className='content py-4'>
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                    <hr />
                    <div className='d-flex'>
                      <div>
                        <img src={AvatarImg} alt="Client 1" className='rounded-circle' width="50" height="50" />
                      </div>
                      <div className='ps-2'>
                        <div className='name'>John Doe</div>
                        <div>CEO, Company</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="card shadow border-0 testimonial-item">
                  <div className="card-body p-4">
                    <div className='rating'>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    </div>
                    <div className='content py-4'>
                      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                    <hr />
                    <div className='d-flex'>
                      <div>
                        <img src={AvatarImg} alt="Client 1" className='rounded-circle' width="50" height="50" />
                      </div>
                      <div className='ps-2'>
                        <div className='name'>John Doe</div>
                        <div>CEO, Company</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

            </Swiper>
          </div>
        </section>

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

      </main>
      <Footer />
    </>
  );
}

export default Home;
