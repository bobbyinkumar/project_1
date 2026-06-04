

const Footer = () => {
  return (
    <footer className='bg-dark text-white py-5'>
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h3> Walker ERP</h3>
              <ul className='list-unstyled'>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-facebook-f"></i></a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-twitter"></i></a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-instagram"></i></a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-linkedin-in"></i></a></li>
              </ul>
            </div>

            <div className="col-md-3">
              <h3> Services</h3>
              <ul className='list-unstyled'>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-facebook-f"></i> facebook</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-twitter"></i> twiter</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-instagram"></i> instagram</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-linkedin-in"></i> linkedin</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h3> Quick Links</h3>
              <ul className='list-unstyled'>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-facebook-f"></i> About us</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-twitter"></i> Services</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-instagram"></i> instagram</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fab fa-linkedin-in"></i> linkedin</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h3> Contact Us</h3>
              <ul className='list-unstyled'>
                <li><a href="#" className='text-white text-decoration-none'><i className="fa fa-phone"></i> +91 9999999999</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fa fa-envelope"></i> [EMAIL_ADDRESS]</a></li>
                <li><a href="#" className='text-white text-decoration-none'><i className="fa fa-map-marker-alt"></i> 123 Main St, Anytown, USA</a></li>
              </ul>
            </div>
          </div>
          <hr />
          <div className='row'>
            <div className='col-md-12 text-center'>
              <p className='mb-0'>&copy; 2024 Walker ERP. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
  )
}

export default Footer