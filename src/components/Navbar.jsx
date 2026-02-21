import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Menu, X, Droplet, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setIsOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    const isHome = location.pathname === '/';
    const navbarActive = scrolled || !isHome;

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navbarActive ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className={`p-2 rounded-full transition-colors ${navbarActive ? 'bg-red-100' : 'bg-white/20'}`}>
                                <Droplet className={`h-8 w-8 md:h-10 md:w-10 ${navbarActive ? 'text-red-600' : 'text-white'} fill-current`} />
                            </div>
                            <span className={`text-2xl md:text-3xl tracking-wider uppercase whitespace-nowrap transition-colors ${navbarActive ? 'text-gray-900' : 'text-white'}`} style={{ fontFamily: "'Russo One', sans-serif" }}>
                                Blood Care
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link
                                to="/"
                                className={`px-3 py-2 rounded-md font-medium transition-colors ${isActive('/')
                                    ? (navbarActive ? 'text-red-600 bg-red-50' : 'text-white bg-white/20')
                                    : (navbarActive ? 'text-gray-600 hover:text-red-600' : 'text-white/80 hover:text-white')
                                    }`}
                            >
                                Home
                            </Link>

                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to={user?.role === 'hospital' ? '/hospital-dashboard' : '/dashboard'}
                                        className={`px-3 py-2 rounded-md font-medium transition-colors ${isActive(user?.role === 'hospital' ? '/hospital-dashboard' : '/dashboard')
                                            ? (navbarActive ? 'text-red-600 bg-red-50' : 'text-white bg-white/20')
                                            : (navbarActive ? 'text-gray-600 hover:text-red-600' : 'text-white/80 hover:text-white')
                                            }`}
                                    >
                                        Dashboard
                                    </Link>
                                    <div className="flex items-center space-x-4 ml-4">
                                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${navbarActive ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-white'}`}>
                                            <UserIcon className="h-4 w-4" />
                                            <span className="text-sm font-medium">{user?.name}</span>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className={`flex items-center px-3 py-2 rounded-md font-medium transition-colors ${navbarActive ? 'text-red-600 hover:bg-red-50' : 'text-white/80 hover:text-white hover:bg-white/10'
                                                }`}
                                        >
                                            <LogOut className="h-4 w-4 mr-2" />
                                            Logout
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        to="/login"
                                        className={`px-4 py-2 rounded-md font-medium transition-colors ${navbarActive ? 'text-gray-600 hover:text-red-600' : 'text-white hover:text-red-100'
                                            }`}
                                    >
                                        Log In
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className={`px-5 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg ${navbarActive
                                            ? 'bg-red-600 text-white hover:bg-red-700'
                                            : 'bg-white text-red-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors ${navbarActive ? 'text-gray-400 hover:text-gray-500 hover:bg-gray-100' : 'text-white/80 hover:text-white hover:bg-white/10'
                                }`}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-xl absolute w-full top-full left-0 border-t border-gray-100 animate-fade-in">
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        <Link
                            to="/"
                            className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-red-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to={user?.role === 'hospital' ? '/hospital-dashboard' : '/dashboard'}
                                    className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-red-600 hover:bg-red-50"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Dashboard
                                </Link>
                                <div className="px-3 py-3 flex items-center space-x-2 text-gray-500">
                                    <UserIcon className="h-5 w-5" />
                                    <span>{user?.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left block px-3 py-3 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="space-y-3 pt-2">
                                <Link
                                    to="/login"
                                    className="block w-full text-center px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 border border-gray-200"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Log In
                                </Link>
                                <Link
                                    to="/signup"
                                    className="block w-full text-center px-3 py-3 rounded-md text-base font-medium bg-red-600 text-white hover:bg-red-700 shadow-md"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
