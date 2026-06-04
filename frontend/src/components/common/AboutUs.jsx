import React from 'react'
import AboutImgae from '../../assets/images/about-us.jpg';



const AboutUs = () => {
  return (
    <>
      <section className="section-2 py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img src={AboutImgae} alt="About Us" className='w-100' />
            </div>
            <div className="col-md-6">
              <span>About Us</span>
              <h2>Crafting structures that last a lifetime</h2>
              <p>Building enduring structures with integrity, quality & excellence</p>
              <p>Transforming spaces with innovation, precision & care – every project, every detail, perfect.</p>
              <a href="#" className='btn btn-primary'>Read More</a>
            </div>

          </div>
        </div>
      </section>
    </>

  )
}

export default AboutUs