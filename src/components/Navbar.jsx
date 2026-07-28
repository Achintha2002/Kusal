import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [activeLink, setActiveLink] = useState('home');
    const [isOpen, setIsOpen] = useState(false);
    const [firstName, ...rest] = portfolioData.personal.name.split(" ");
    const lastName = rest.join(" ");
    const navigate = useNavigate();
    const location = useLocation();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        const sections = document.querySelectorAll('section');
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3 // Trigger when 30% of the section is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });

        return () => {
            sections.forEach(section => {
                observer.unobserve(section);
            });
        };
    }, []);

    // Handle hash scrolling when coming from another page, and fix refresh behavior
    useEffect(() => {
        // Check if this is a page reload
        const navEntries = window.performance ? window.performance.getEntriesByType("navigation") : [];
        const isReload = navEntries.length > 0 
            ? navEntries[0].type === "reload" 
            : (window.performance && window.performance.navigation && window.performance.navigation.type === 1);

        if (isReload && location.hash) {
            // If the user refreshed the page, strip the hash and stay at the top
            navigate('/', { replace: true });
            window.scrollTo(0, 0);
            setActiveLink('home');
            return;
        }

        if (location.pathname === '/' && location.hash) {
            const id = location.hash.substring(1);
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    const navbarHeight = 100;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    setActiveLink(id);
                }
            }, 100);
        }
    }, [location, navigate]);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        setActiveLink(id);
        setIsOpen(false); // Close menu on click
        
        if (location.pathname !== '/') {
            navigate(`/#${id}`);
        } else {
            const element = document.getElementById(id);
            if (element) {
                const navbarHeight = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    return (
        <header>
            <nav className="navbar">
                <a href="#home" className="logo" style={{ '--i': 1 }}>
                    {firstName}<span> {lastName}</span>
                </a>

                <div className="menu-icon" onClick={toggleMenu}>
                    <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                </div>

                <ul className={isOpen ? "open" : ""}>
                    <li className="menu-label">MENU</li>
                    <li style={{ '--i': 2 }}>
                        <a
                            href="#about"
                            className={activeLink === 'about' ? 'active' : ''}
                            onClick={(e) => scrollToSection(e, 'about')}
                        >
                            <i className="fa-regular fa-user"></i> ABOUT
                        </a>
                    </li>

                    <li className="dropdown" style={{ '--i': 3 }}>
                        <a href="#" className={['services', 'experience', 'portfolio'].includes(activeLink) ? 'active' : ''} onClick={(e) => e.preventDefault()}>
                            <i className="fa-solid fa-briefcase"></i> WORK <i className="fa-solid fa-chevron-down" style={{ fontSize: '0.8rem', marginLeft: 'auto' }}></i>
                        </a>
                        <ul className="dropdown-menu">
                            <li>
                                <a
                                    href="#services"
                                    onClick={(e) => scrollToSection(e, 'services')}
                                >
                                    <i className="fa-solid fa-layer-group"></i> Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#experience"
                                    onClick={(e) => scrollToSection(e, 'experience')}
                                >
                                    <i className="fa-solid fa-business-time"></i> Experience
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#portfolio"
                                    onClick={(e) => scrollToSection(e, 'portfolio')}
                                >
                                    <i className="fa-solid fa-cube"></i> Projects
                                </a>
                            </li>

                        </ul>
                    </li>
                    <li style={{ '--i': 4 }}>
                        <a
                            href="#certifications"
                            className={activeLink === 'certifications' ? 'active' : ''}
                            onClick={(e) => scrollToSection(e, 'certifications')}
                        >
                            <i className="fa-solid fa-certificate"></i> CERTIFICATIONS
                        </a>
                    </li>
                    <li style={{ '--i': 5 }}>
                        <a
                            href="#skills"
                            className={activeLink === 'skills' ? 'active' : ''}
                            onClick={(e) => scrollToSection(e, 'skills')}
                        >
                            <i className="fa-solid fa-code"></i> SKILLS
                        </a>
                    </li>
                    <li style={{ '--i': 6 }}>
                        <a
                            href="#contact"
                            className={activeLink === 'contact' ? 'active' : ''}
                            onClick={(e) => scrollToSection(e, 'contact')}
                        >
                            <i className="fa-regular fa-envelope"></i> CONTACT
                        </a>
                    </li>
                </ul>
                <a href={portfolioData.personal.resume} download="CV.pdf" className="cvbtn" style={{ '--i': 8 }}>
                    Download CV <i className="fa-solid fa-download"></i>
                </a>
            </nav>
        </header>
    );
};

export default Navbar;
