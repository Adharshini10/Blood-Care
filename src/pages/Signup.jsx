import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [role, setRole] = useState('user'); // 'user' or 'hospital'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        bloodGroup: 'A+',
        address: '',
        latitude: '',
        longitude: ''
    });

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const { name, email, password, confirmPassword, phone, bloodGroup, address, latitude, longitude } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const dataToSubmit = {
            name,
            email,
            password,
            phone,
            address,
            location: {
                latitude: parseFloat(latitude) || 0,
                longitude: parseFloat(longitude) || 0
            }
        };

        if (role === 'user') {
            dataToSubmit.bloodGroup = bloodGroup;
        }

        const result = await register(dataToSubmit, role);
        if (result.success) {
            if (role === 'hospital') {
                navigate('/hospital-dashboard');
            } else {
                navigate('/dashboard');
            }
        } else {
            setError(result.error);
        }
    };

    const getLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData({
                    ...formData,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
            }, (error) => {
                console.error("Error getting location:", error);
                setError("Could not get location. Please enter manually if needed.");
            });
        } else {
            setError("Geolocation is not supported by this browser.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 pt-24 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Create an account
                </h2>
                <div className="mt-4 flex justify-center space-x-4">
                    <button
                        onClick={() => setRole('user')}
                        className={`px-4 py-2 rounded-md ${role === 'user' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    >
                        Patient / User
                    </button>
                    <button
                        onClick={() => setRole('hospital')}
                        className={`px-4 py-2 rounded-md ${role === 'hospital' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    >
                        Hospital
                    </button>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={onSubmit}>
                        {error && <div className="text-red-600 text-sm text-center">{error}</div>}

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                {role === 'hospital' ? 'Hospital Name (Login Code)' : 'Name'}
                            </label>
                            <input name="name" type="text" required value={name} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                            {role === 'hospital' && (
                                <p className="mt-1 text-xs text-gray-500">
                                    Please remember this name exactly. You will need it to potential login as a hospital.
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input name="email" type="email" required value={email} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input name="password" type="password" required value={password} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                            <input name="confirmPassword" type="password" required value={confirmPassword} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone</label>
                            <input name="phone" type="text" required value={phone} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                        </div>

                        {role === 'user' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                                <select name="bloodGroup" value={bloodGroup} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm">
                                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                </select>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Address</label>
                            <input name="address" type="text" required={role === 'hospital'} value={address} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Latitude</label>
                                <input name="latitude" type="number" step="any" value={latitude} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Longitude</label>
                                <input name="longitude" type="number" step="any" value={longitude} onChange={onChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm" />
                            </div>
                        </div>

                        <button type="button" onClick={getLocation} className="w-full bg-gray-200 text-gray-700 py-2 rounded-md hover:bg-gray-300 text-sm">
                            Use Current Location
                        </button>

                        <div>
                            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                                Sign up
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <Link to="/login" className="text-sm text-red-600 hover:text-red-500">
                            Already have an account? Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
