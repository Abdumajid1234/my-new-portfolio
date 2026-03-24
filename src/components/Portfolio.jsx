import React, { useEffect } from 'react';
import './components.css';

const ServiceCard = ({ icon, title, desc }) => (
    <div className="service-card">
        <div className="service-icon"><i className={icon}></i></div>
        <h3 className="service-title">{title}</h3>
        <p className="service-description">{desc}</p>
    </div>
);

const PortfolioItem = ({ title, cat, img }) => (
    <div className="portfolio-item">
        <img src={img} alt={title} className="portfolio-img" />
        <div className="portfolio-overlay">
            <h3 className="portfolio-title">{title}</h3>
            <p className="portfolio-category">{cat}</p>
        </div>
    </div>
);

function Portfolio() {
    useEffect(() => {
        // 1. Custom Cursor mantiqi
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');

        const moveCursor = (e) => {
            if (cursor && follower) {
                cursor.style.left = `${e.clientX}px`;
                cursor.style.top = `${e.clientY}px`;
                follower.style.left = `${e.clientX}px`;
                follower.style.top = `${e.clientY}px`;
            }
        };

        // 2. Scroll Animation (Intersection Observer)
        const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            section.style.transition = 'all 0.8s ease';
            observer.observe(section);
        });

        window.addEventListener('mousemove', moveCursor);

        // Tozalash funksiyasi
        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Xabaringiz yuborildi! (Demo)');
    };

    return (
        <div className="app-container">
            <div className="cursor"></div>
            <div className="cursor-follower"></div>

            <nav>
                <div className="logo">Portfolio</div>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#portfolio">Portfolio</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            <section className="hero" id="home">
                <div className="hero-content">
                    <div className="hero-subtitle">WELCOME TO MY WORLD</div>
                    <h1 className="hero-title">
                        Hi, I'm <span>Abdumajid Anvarov</span><br />Creative Designer
                    </h1>
                    <p className="hero-description">
                        I'm a passionate designer with 5+ years of experience in creating beautiful and functional digital experiences.
                    </p>
                    <div className="hero-buttons">
                        <a href="#portfolio" className="btn btn-primary">View Work</a>
                        <a href="#contact" className="btn btn-outline">Hire Me</a>
                    </div>
                </div>
                <div className="hero-bg">
                    <div className="floating-shape"></div>
                </div>
            </section>

            <section className="services" id="services">
                <h2 className="section-title">My <span>Services</span></h2>
                <div className="services-grid">
                    <ServiceCard icon="fas fa-paint-brush" title="UI/UX Design" desc="Creating beautiful and intuitive user interfaces." />
                    <ServiceCard icon="fa-solid fa-code" title="Web Development" desc="Building responsive and performant websites." />
                    <ServiceCard icon="fas fa-camera" title="Photography" desc="Professional photography services." />
                </div>
            </section>

            <section className="portfolio" id="portfolio">
                <h2 className="section-title">My <span>Work</span></h2>
                <div className="portfolio-grid">
                    <PortfolioItem title="Creative Branding" cat="Branding" img="https://via.placeholder.com/600x400" />
                    <PortfolioItem title="Mobile App Design" cat="UI/UX" img="https://via.placeholder.com/600x400" />
                    <PortfolioItem title="Website Development" cat="Development" img="https://via.placeholder.com/600x400" />
                    <PortfolioItem title="Product Photography" cat="Photography" img="https://via.placeholder.com/600x400" />
                </div>
            </section>

            <section className="about" id="about">
                <div className="about-img">
                    <img src="https://via.placeholder.com/600x600" alt="About Me" />
                </div>
                <div className="about-content">
                    <h2>About <span>Me</span></h2>
                    <p>Tajribali dizayner sifatida men foydalanuvchilarga qulay va zamonaviy raqamli mahsulotlar yarataman.</p>
                    <div className="stats">
                        <div className="stat-item"><div className="stat-number">5+</div><div className="stat-label">Years Experience</div></div>
                        <div className="stat-item"><div className="stat-number">100+</div><div className="stat-label">Projects Done</div></div>
                        <div className="stat-item"><div className="stat-number">50+</div><div className="stat-label">Happy Clients</div></div>
                    </div>
                </div>
            </section>

            <section className="contact" id="contact">
                <h2 className="section-title">Get In <span>Touch</span></h2>
                <div className="contact-container">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group"><input type="text" className="form-control" placeholder="Your Name" required /></div>
                        <div className="form-group"><input type="email" className="form-control" placeholder="Your Email" required /></div>
                        <div className="form-group"><textarea className="form-control" placeholder="Your Message" required></textarea></div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </div>
            </section>

            <footer>
                <p>&copy; 2026 Anvarov Abdumajid. All rights reserved.</p>
                <div className="social-links">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-github"></i></a>
                    <a href="#"><i className="fab fa-linkedin-in"></i></a>
                </div>
            </footer>
        </div>
    );
}

export default Portfolio;