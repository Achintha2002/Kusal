import React from 'react';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
    return (
        <section id="contact" className="premium-contact-section" data-aos="fade-up">
            <div className="container">
                
                {/* Header Section */}
                <div className="text-center mb-5">
                    <span className="section-label">CONTACT</span>
                    <h2 className="section-title mt-2">Get In Touch</h2>
                </div>

                <div className="row align-items-center">
                    {/* Left Column: Typography & Info */}
                    <div className="col-lg-5 mb-5 mb-lg-0" data-aos="fade-right" data-aos-delay="100">
                        <h3 className="contact-headline mb-4" style={{ fontSize: '2.5rem' }}>
                            Let's Build Your<br />
                            <span className="accent-text">Next Big Project</span>
                        </h3>
                        <p className="contact-description mb-5">
                            Secure. Creative. Impactful. Whether you need a modern web application, stunning UI/UX design, or cybersecurity consulting, I'm ready to bring your ideas to life with confidence.
                        </p>
                        
                        <div className="contact-info-list mb-5">
                            <div className="contact-info-item">
                                <div className="contact-icon">
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <div className="contact-details">
                                    <span>Email</span>
                                    <a href={`mailto:${portfolioData.personal.email}`}>{portfolioData.personal.email}</a>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <div className="contact-icon">
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <div className="contact-details">
                                    <span>Location</span>
                                    <p className="m-0">{portfolioData.personal.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links-modern">
                            <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-circle">
                                <i className="fa-brands fa-linkedin-in"></i>
                            </a>
                            <a href={portfolioData.social.instagram} target="_blank" rel="noopener noreferrer" className="social-circle">
                                <i className="fa-brands fa-instagram"></i>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="col-lg-6 offset-lg-1" data-aos="fade-left" data-aos-delay="200">
                        <div className="premium-contact-form glass">
                            <h3 className="form-title mb-4">Send a Message</h3>
                            <form action={`https://formsubmit.co/${portfolioData.personal.email}`} method="POST">
                                {/* Anti-spam honeypot */}
                                <input type="text" name="_honey" style={{ display: 'none' }} />
                                {/* Disable Captcha */}
                                <input type="hidden" name="_captcha" value="false" />
                                
                                <div className="form-group mb-4">
                                    <input type="text" name="name" className="premium-input" placeholder="Your Name" required />
                                </div>
                                <div className="form-group mb-4">
                                    <input type="email" name="email" className="premium-input" placeholder="Your Email" required />
                                </div>
                                <div className="form-group mb-4">
                                    <textarea name="message" className="premium-input" rows="4" placeholder="Your Message" required></textarea>
                                </div>
                                <button type="submit" className="premium-submit-btn">
                                    Send Message <i className="fa-regular fa-paper-plane ms-2"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
