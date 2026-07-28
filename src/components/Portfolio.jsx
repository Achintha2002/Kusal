import React, { useState } from 'react';
import Swal from 'sweetalert2';

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const projects = [
        {
            id: 1,
            title: "ZAMORA",
            category: "UI",
            description: "Clothing brand platform with catogorise clothing, booking system with AI chatbot, admin dashboard and user friendly dashboard.",
            image: "/images/project-eazyride.png",
            link: "#"
        },
        {
            id: 2,
            title: "Speed Travels",
            category: "Web",
            description: "Fully code-based vehicle rental platform allowing customers to easily rent vehicles for their journey.",
            image: "/images/project-speedtravels.png",
            link: "#"
        },
        {
            id: 3,
            title: "Capture The Flag 2025",
            category: "Cyber",
            description: "A custom Cybersecurity CTF room hosted on TryHackMe designed to test penetration testing skills.",
            image: "/images/project-ctf2025-cover.png",
            detailImage: "/images/project-ctf2025-detail.png",
            link: "https://tryhackme.com/room/cybersecdojothewebapppentestgauntlet"
        },
        {
            id: 4,
            title: "Critical Vulnerability Scan Results",
            category: "Cyber",
            description: "The scan identifies critical vulnerabilities in the Antispam Bee and Advanced Custom Fields plugins, including IP spoofing and PHP Object Injection. These flaws could allow unauthorized users to bypass security filters or execute malicious code, making immediate updates to the latest versions essential for site safety.",
            tools: ["Burp Suite", "CURL", "Nmap", "strings", "grep"],
            image: "/images/project-anytask-cover.png",
            detailImage: "/images/project-anytask-detail.png",
            link: "#"
        },
        {
            id: 5,
            title: "Social Media Graphics",
            category: "Graphic",
            description: "Creative visual content designed for social media campaigns, including travel, healthcare, and finance industries.",
            image: "/images/graphic-1.png",
            gallery: [
                "/images/graphic-1.png",
                "/images/graphic-2.png",
                "/images/graphic-3.png",
                "/images/graphic-4.png",
                "/images/graphic-5.png"
            ],
            link: "#"
        }
    ];

    const filters = ['All', 'Web', 'UI', 'Graphic', 'Cyber'];

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    const handleProjectClick = (project) => {
        Swal.fire({
            title: `<h3 style="color: #fff; margin-bottom: 10px;">${project.title}</h3>`,
            html: `
                <div style="text-align: left;">
                    <p style="color: #ccc; font-size: 1rem; margin-bottom: 20px;">${project.description}</p>
                    
                    ${project.detailImage ? `
                    <div style="margin-bottom: 20px; border-radius: 8px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                        <img src="${project.detailImage}" alt="${project.title} Detail" style="width: 100%; height: auto; display: block;">
                    </div>
                    ` : ''}

                    ${project.gallery ? `
                    <div style="margin-bottom: 20px;">
                        ${project.gallery.map(img => `
                            <div style="margin-bottom: 10px; border-radius: 8px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                                <img src="${img}" alt="Gallery Image" style="width: 100%; height: auto; display: block;">
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}

                    ${project.tools ? `
                    <div style="margin-bottom: 20px;">
                        <h5 style="color: #fff; font-size: 1rem; margin-bottom: 10px;">Tools Used:</h5>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            ${project.tools.map(tool => `
                                <span style="
                                    background: rgba(88, 166, 255, 0.1); 
                                    color: var(--accent-color); 
                                    padding: 5px 12px; 
                                    border-radius: 15px; 
                                    font-size: 0.85rem; 
                                    border: 1px solid var(--accent-color);">
                                    ${tool}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                    <div style="margin-top: 15px; font-size: 0.9rem; color: var(--accent-color);">
                        <strong>Category:</strong> ${project.category}
                    </div>
                    ${project.link && project.link !== '#' ? `
                    <div style="margin-top: 20px;">
                        <a href="${project.link}" target="_blank" rel="noopener noreferrer" 
                           style="display: inline-block; padding: 10px 20px; background: var(--accent-color); color: #fff; text-decoration: none; border-radius: 5px; font-weight: bold;">
                           Visit Project
                        </a>
                    </div>` : ''}
                </div>
            `,
            imageUrl: project.image,
            imageWidth: 600,
            imageHeight: 'auto',
            imageAlt: project.title,
            background: 'rgba(20, 20, 20, 0.95)',
            color: '#fff',
            showCloseButton: true,
            showConfirmButton: false,
            customClass: {
                popup: 'glass-popup animated fadeInDown'
            },
            backdrop: `
                rgba(0,0,0,0.8)
                left top
                no-repeat
            `
        });
    };

    return (
        <section id="portfolio" className="portfolio-section py-5" data-aos="fade-up">
            <div className="container">
                {/* Header Section */}
                <div className="text-center mb-5">
                    <span className="section-label">PORTFOLIO</span>
                    <h2 className="section-title mt-2">My Work</h2>
                </div>

                {/* Filter Tabs */}
                <div className="text-center mb-5">
                    <ul className="portfolio-filters p-0 m-0 d-inline-flex list-unstyled flex-wrap justify-content-center">
                        {filters.map((filter) => (
                            <li key={filter} className="mx-2 mb-2">
                                <button
                                    className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Projects Grid */}
                <div className="row g-4 justify-content-center">
                    {filteredProjects.map((project) => (
                        <div className="col-lg-6 col-md-6" key={project.id} data-aos="fade-up" data-aos-delay="100">
                            <div
                                className="premium-portfolio-card glass"
                                onClick={() => handleProjectClick(project)}
                            >
                                <div className="portfolio-image-container">
                                    <img src={project.image} alt={project.title} className="img-fluid" />
                                    <div className="portfolio-hover-overlay">
                                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                    </div>
                                </div>
                                <div className="portfolio-card-content">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="portfolio-category-tag">{project.category}</span>
                                    </div>
                                    <h4 className="portfolio-card-title">{project.title}</h4>
                                    <p className="portfolio-card-desc">
                                        {project.description.length > 80 
                                            ? project.description.substring(0, 80) + '...' 
                                            : project.description}
                                    </p>
                                    
                                    {project.tools && (
                                        <div className="portfolio-tools mt-3">
                                            {project.tools.slice(0, 3).map(tool => (
                                                <span key={tool} className="tool-tag">{tool}</span>
                                            ))}
                                            {project.tools.length > 3 && (
                                                <span className="tool-tag">+{project.tools.length - 3}</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
