import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Heart, Activity, ArrowRight, Shield, Clock, Users } from 'lucide-react';

const Home = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-rose-700 transform -skew-y-6 origin-top-left scale-110 translate-y-[-10%] z-0"></div>

                <div className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 z-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left animate-slide-up">
                                <h1>
                                    <span className="block text-sm font-semibold uppercase tracking-wide text-red-200 mb-2">
                                        Emergency Response Platform
                                    </span>
                                    <span className="mt-1 block text-4xl tracking-tight font-extrabold sm:text-5xl xl:text-6xl text-white">
                                        <span className="block">Every Drop</span>
                                        <span className="block text-red-200">Counts Forever</span>
                                    </span>
                                </h1>
                                <p className="mt-5 text-base text-red-100 sm:mt-8 sm:text-xl lg:text-lg xl:text-xl leading-relaxed">
                                    Connect instantly with local blood banks and donors. Our real-time tracking network ensures life-saving supplies reach patients when seconds matter most.
                                </p>
                                <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4">
                                    <Link
                                        to="/signup"
                                        className="flex items-center justify-center px-8 py-3 text-base font-medium rounded-full text-red-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                                    >
                                        Get Started
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="flex items-center justify-center px-8 py-3 text-base font-medium rounded-full text-white bg-red-800 border-2 border-red-700 hover:bg-red-700 md:py-4 md:text-lg shadow-md hover:shadow-lg transition-all"
                                    >
                                        Hospital Login
                                    </Link>
                                </div>
                                <div className="mt-8 flex items-center gap-4 text-red-200 text-sm">
                                    <div className="flex items-center">
                                        <Shield className="h-4 w-4 mr-1" />
                                        <span>Verified Donors</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Clock className="h-4 w-4 mr-1" />
                                        <span>24/7 Support</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                                <div className="relative mx-auto w-full rounded-lg shadow-2xl lg:max-w-md overflow-hidden transform rotate-2 hover:rotate-0 transition-all duration-500">
                                    <div className="absolute inset-0 bg-red-500 opacity-20 z-10"></div>
                                    <img
                                        className="w-full"
                                        src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                        alt="Blood donation"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white pt-12 sm:pt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Trusted by Healthcare Providers
                        </h2>
                        <p className="mt-3 text-xl text-gray-500 sm:mt-4">
                            We bridge the gap between emergency needs and available resources.
                        </p>
                    </div>
                </div>
                <div className="mt-10 pb-12 bg-white sm:pb-16">
                    <div className="relative">
                        <div className="absolute inset-0 h-1/2 bg-white"></div>
                        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="max-w-4xl mx-auto">
                                <dl className="rounded-lg bg-white shadow-lg sm:grid sm:grid-cols-3">
                                    <div className="flex flex-col border-b border-gray-100 p-6 text-center sm:border-0 sm:border-r">
                                        <dt className="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">Active Hospitals</dt>
                                        <dd className="order-1 text-5xl font-extrabold text-red-600">500+</dd>
                                    </div>
                                    <div className="flex flex-col border-t border-b border-gray-100 p-6 text-center sm:border-0 sm:border-l sm:border-r">
                                        <dt className="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">Lives Saved</dt>
                                        <dd className="order-1 text-5xl font-extrabold text-red-600">10k+</dd>
                                    </div>
                                    <div className="flex flex-col border-t border-gray-100 p-6 text-center sm:border-0 sm:border-l">
                                        <dt className="order-2 mt-2 text-lg leading-6 font-medium text-gray-500">Avg. Response</dt>
                                        <dd className="order-1 text-5xl font-extrabold text-red-600">5min</dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 bg-gray-50 overflow-hidden lg:py-24">
                <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-w-7xl">
                    <div className="relative">
                        <h2 className="text-center text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            A Smarter Way to Save Lives
                        </h2>
                        <p className="mt-4 max-w-3xl mx-auto text-center text-xl text-gray-500">
                            Comprehensive tools for hospitals and patients to manage emergency blood requirements efficiently.
                        </p>
                    </div>

                    <div className="relative mt-12 lg:mt-24 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
                        <div className="relative">
                            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight sm:text-3xl">
                                For Patients & Donors
                            </h3>
                            <p className="mt-3 text-lg text-gray-500">
                                Find help when you need it most with our simple, intuitive interface.
                            </p>

                            <dl className="mt-10 space-y-10">
                                <div className="relative flex">
                                    <dt>
                                        <div className="absolute flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg">
                                            <Search className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Instant Plasma Search</p>
                                    </dt>
                                    <dd className="mt-2 ml-16 text-base text-gray-500">
                                        Advanced filtering allows you to search for specific blood groups, platelets, and plasma based on proximity.
                                    </dd>
                                </div>

                                <div className="relative flex">
                                    <dt>
                                        <div className="absolute flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg">
                                            <MapPin className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Live GPS Tracking</p>
                                    </dt>
                                    <dd className="mt-2 ml-16 text-base text-gray-500">
                                        Integrated maps provide real-time navigation to the nearest available blood bank or hospital.
                                    </dd>
                                </div>

                                <div className="relative flex">
                                    <dt>
                                        <div className="absolute flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg">
                                            <Heart className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <p className="ml-16 text-lg leading-6 font-medium text-gray-900">One-Tap Request</p>
                                    </dt>
                                    <dd className="mt-2 ml-16 text-base text-gray-500">
                                        Send urgent requests to multiple nearby hospitals simultaneously to ensure fastest response.
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="mt-10 -mx-4 relative lg:mt-0" aria-hidden="true">
                            <div className="relative mx-auto rounded-3xl shadow-2xl bg-white p-8 border border-gray-100 transform hover:scale-105 transition-transform duration-300">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-red-50 p-4 rounded-xl text-center">
                                        <Activity className="h-8 w-8 text-red-600 mx-auto mb-2" />
                                        <p className="font-bold text-gray-800">Live Status</p>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-xl text-center">
                                        <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                                        <p className="font-bold text-gray-800">Donors</p>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-xl text-center col-span-2">
                                        <MapPin className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                        <p className="font-bold text-gray-800">Near You</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-2xl font-bold">Blood Care</h2>
                        <p className="text-gray-400 text-sm mt-1">Connecting lives, one drop at a time.</p>
                    </div>
                    <div className="flex space-x-6 text-sm text-gray-400">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
