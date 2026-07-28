import React from 'react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {


    return (
        <footer className="site-footer">
            <div className="container text-center">
                <p className="footer-text">
                    &copy; {new Date().getFullYear()} — {portfolioData.personal.name} | All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
