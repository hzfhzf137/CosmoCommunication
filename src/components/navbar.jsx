import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars } from 'react-icons/fa';
import cosmoLogo from '../assets/images/cosmoLogo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('/');
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    /* ---------------------------
       AUTO CLOSE ON ROUTE CHANGE
    ----------------------------*/
    useEffect(() => {
        closeMenu();
    }, [location.pathname]);

    /* ---------------------------
       BODY SCROLL LOCK (MOBILE)
    ----------------------------*/
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'visible';
        return () => (document.body.style.overflow = 'visible');
    }, [isOpen]);

    /* ---------------------------
       STICKY SHRINK NAVBAR
    ----------------------------*/
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /* ---------------------------
       SCROLL SPY (SECTION TRACKING)
    ----------------------------*/
    useEffect(() => {
        const sections = document.querySelectorAll('section[id]');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.6 }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    /* ---------------------------
       ACTIVE LINK STYLE
    ----------------------------*/
    const isActive = (path) => {
        if (location.pathname === '/' && activeSection === path) return true;
        return location.pathname === path;
    };

    const linkClass = (path) =>
        `relative transition duration-300 ${
            isActive(path) ? 'text-orange-400' : 'text-gray-300'
        } after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px]
        after:bg-orange-400 after:transition-all after:duration-300
        ${isActive(path) ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
    `;

    return (
        <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 pointer-events-none
        ${scrolled ? 'pt-2 pb-1' : 'pt-5 pb-2'}
        pt-[calc(env(safe-area-inset-top)+1.25rem)]`}
    >
        {/* ADDED: pointer-events-auto restores normal clicks to the actual navbar card */}
        <div className="glass-card mx-3 md:mx-auto md:w-[90%] flex items-center justify-between px-4 md:px-8 pointer-events-auto">
            
            {/* LOGO */}
            <Link to="/">
                <img
                    src={cosmoLogo}
                    alt="logo"
                    className={`object-contain transition-all duration-300 ${
                        scrolled ? 'w-28 h-10' : 'w-36 h-14'
                    }`}
                />
            </Link>

            {/* DESKTOP NAV */}
            <ul className="hidden md:flex items-center space-x-8 text-sm md:text-base">
                <li><Link to="/" className={linkClass('/')}>Home</Link></li>
                <li><Link to="/about-us" className={linkClass('/about-us')}>About Us</Link></li>
                <li><Link to="/product-and-services" className={linkClass('/product-and-services')}>Product & Services</Link></li>
                <li><Link to="/blog" className={linkClass('/blog')}>Blog</Link></li>
                <li><Link to="/contact-us" className={linkClass('/contact-us')}>Contact Us</Link></li>
            </ul>

            {/* MOBILE MENU BUTTON */}
            <button
                onClick={toggleMenu}
                className="md:hidden text-gray-300 text-2xl hover:text-white"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
            >
                <FaBars />
            </button>
        </div>
        
        {/* MOBILE DRAWER (Make sure pointer-events are active here too) */}
        {isOpen && (
            <div className="pointer-events-auto">
                <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md z-40" onClick={closeMenu} />
                <div className="fixed top-0 right-0 w-64 h-screen bg-gray-900 text-white p-6 z-50">
                        <button
                            onClick={closeMenu}
                            className="absolute top-4 right-4 text-3xl"
                            aria-label="Close navigation menu"
                        >
                            &times;
                        </button>

                        <ul className="mt-12 space-y-6 text-lg">

                            <li>
                                <Link to="/" onClick={closeMenu} className="hover:text-orange-400">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about-us" onClick={closeMenu} className="hover:text-orange-400">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/product-and-services" onClick={closeMenu} className="hover:text-orange-400">
                                    Product & Services
                                </Link>
                            </li>

                            <li>
                                <Link to="/blog" onClick={closeMenu} className="hover:text-orange-400">
                                    Blog
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact-us" onClick={closeMenu} className="hover:text-orange-400">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
