import React from 'react'

const Hero = ({ preHeading, heading, text }) => {
    return (
        <>
            <section className="section-7">
                <div className="hero d-flex align-items-center">
                    <div className="container-fluid">
                        <div className='text-start ms-5'>
                            <span className='heading'>{preHeading}</span>
                            <h1>{heading}</h1>
                            <p>{text}</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero