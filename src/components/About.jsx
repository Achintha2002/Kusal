import React from 'react';
import { portfolioData } from '../data/portfolio';

const About = () => {
    return (
        <section id="about" className="premium-about-section py-5" data-aos="fade-up">
            <div className="container">
                
                {/* Header Section */}
                <div className="text-center mb-5" data-aos="fade-up">
                    <span className="section-label">ABOUT</span>
                    <h2 className="section-title mt-2">Who am I</h2>
                </div>

                <div className="row align-items-center justify-content-between">
                    {/* Left Column: Typography & Bio */}
                    <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right" data-aos-delay="100">
                        <div className="about-text-content">
                            <h1 className="about-headline">
                                Who is <br/>
                                <span className="highlight-text glow-text">{portfolioData.personal.name}?</span>
                            </h1>
                            <div className="bio-container mt-4">
                                <div className="bio-accent-line"></div>
                                <p className="premium-bio-text">
                                    {portfolioData.personal.bio}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Premium Information Cards */}
                    <div className="col-lg-5" data-aos="fade-left" data-aos-delay="200">
                        <div className="about-cards-wrapper">
                            
                            {/* Main Education Card */}
                            <div className="premium-info-card glass main-card mb-4">
                                <div className="card-icon-glow">
                                    <i className="fa-solid fa-graduation-cap"></i>
                                </div>
                                <div className="card-info">
                                    <span className="info-label">EDUCATION</span>
                                    <h4 className="info-value">{portfolioData.personal.title}</h4>
                                </div>
                            </div>

                            {/* Secondary Cards Grid */}
                            <div className="row g-4">
                                <div className="col-sm-6">
                                    <div className="premium-info-card glass mini-card">
                                        <div className="card-icon-glow">
                                            <i className="fa-solid fa-location-dot"></i>
                                        </div>
                                        <div className="card-info">
                                            <span className="info-label">LOCATION</span>
                                            <h5 className="info-value-sm">{portfolioData.personal.location}</h5>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="col-sm-6">
                                    <div className="premium-info-card glass mini-card">
                                        <div className="card-icon-glow">
                                            <i className="fa-solid fa-envelope"></i>
                                        </div>
                                        <div className="card-info">
                                            <span className="info-label">EMAIL</span>
                                            <h5 className="info-value-sm">
                                                {portfolioData.personal.email}
                                            </h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
