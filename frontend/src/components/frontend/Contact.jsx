import React from 'react'
import Header from '../common/Header';
import Footer from '../common/Footer';
import Hero from '../common/Hero';

const Contact = () => {
  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value"
          heading="Contact Us"
          text="We offer a diverse array of construction services spanning residential, commercial and industrial projects."
        />
      </main>

      <section className='section-9 py-5'>
        <div className='container'>
          <div className='section-header text-center'>
            <span></span>
            <h2>Contact Us</h2>
            <p>We'd love to hear from you! Whether you have a question, need a quote, or want to discuss your next project, our team is always ready to help.</p>
          </div>
          <div className='row'>
            <div className='col-md-3'>
              <div className='card shadow border-0'>
                <div className='card-body p-4'>
                  <h3>Call us</h3>
                  <div><a href="#">+91 9876543210</a></div>

                  <div><a href="#">+91 9876543210</a></div>
                  <h3>Email us</h3>
                  <div><a href="#">example@example.com</a></div>

                  <div><a href="#">info@example.com</a></div>
                  <h3>Visit us</h3>
                  <a href="#">123, ABC Road, City - 123456</a>
                </div>
              </div>
            </div >
            <div className='col-md-9'>
              <div className='card shadow border-0'>
                <div className="card-body p-4">
                  <h3 className="mb-4">Send Us a Message</h3>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input type="text" className="form-control" placeholder="Your Name" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input type="email" className="form-control" placeholder="Your Email" />
                    </div>
                  </div>
                  <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Subject" />
                  </div>
                  <div className="mb-3">
                    <textarea className="form-control" rows="4" placeholder="Message"></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </div>

              </div>
            </div>
          </div >
        </div >

      </section >

      {/* Map Section */}
      < section className="map-section border-top" >
        <div className="container-fluid p-0">
          <iframe
            src="https://maps.google.com/maps?q=Gurugram,%20Haryana,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0, filter: 'grayscale(15%)', display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map Location"
          ></iframe>
        </div>
      </section >

      <Footer />
    </>
  )
}

export default Contact