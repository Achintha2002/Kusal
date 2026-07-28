import React from 'react';
import Swal from 'sweetalert2';

const Services = () => {
    const handleReadMore = (e) => {
        e.preventDefault();
        Swal.fire({
            icon: 'info',
            title: 'Contact Me',
            text: 'Contact me for more details',
            background: 'rgba(22, 27, 34, 0.9)',
            backdrop: `rgba(0,0,0,0.4)`,
            color: '#fff',
            confirmButtonColor: '#0a84ff',
            iconColor: '#0a84ff',
            showClass: {
                popup: 'animate__animated animate__fadeInUp'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOutDown'
            }
        });
    };

    return (
        <section id="services" className="my-services py-5" data-aos="fade-up">
            <div className="container">
                {/* Header Section */}
                <div className="text-center mb-5">
                    <span className="section-label">SERVICES</span>
                    <h2 className="section-title mt-2">What I Do</h2>
                </div>
                <div className="row justify-content-center">
                    {/* Service 1 */}
                    <div className="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
                        <div className="premium-service-card glass">
                            <div className="service-icon-wrapper">
                                <i className="bi bi-code-slash"></i>
                            </div>
                            <h3 className="service-title">Web Development</h3>
                            <p className="service-description">
                                High-quality web development services, creating responsive and interactive websites tailored to clients' needs.
                            </p>
                            <a href="#" className="read-more-link" onClick={handleReadMore}>
                                Read More <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
                        <div className="premium-service-card glass">
                            <div className="service-icon-wrapper">
                                <i className="bi bi-pencil-fill"></i>
                            </div>
                            <h3 className="service-title">Graphic Design</h3>
                            <p className="service-description">
                                With a creative touch, I provide graphic design services to enhance the visual appeal of websites and digital content.
                            </p>
                            <a href="#" className="read-more-link" onClick={handleReadMore}>
                                Read More <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>


                    {/* Service 4 - Security */}
                    <div className="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
                        <div className="premium-service-card glass">
                            <div className="service-icon-wrapper">
                                <i className="fa-solid fa-shield-halved"></i>
                            </div>
                            <h3 className="service-title">Cyber Security</h3>
                            <p className="service-description">
                                Ensuring digital safety with vulnerability assessments, penetration testing, and secure coding practices for robust applications.
                            </p>
                            <a href="#" className="read-more-link" onClick={handleReadMore}>
                                Read More <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    {/* Service 5 - UI/UX Design */}
                    <div className="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="400">
                        <div className="premium-service-card glass">
                            <div className="service-icon-wrapper">
                                <i className="fa-solid fa-layer-group"></i>
                            </div>
                            <h3 className="service-title">UI/UX Design</h3>
                            <p className="service-description">
                                Crafting intuitive and visually appealing user interfaces with a focus on seamless user experience and modern aesthetics.
                            </p>
                            <a href="#" className="read-more-link" onClick={handleReadMore}>
                                Read More <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
