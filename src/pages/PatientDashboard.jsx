import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import MapComponent from '../components/Map';
import { Search } from 'lucide-react';

const PatientDashboard = () => {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('search');
    const [bloodGroup, setBloodGroup] = useState('A+');
    const [searchResults, setSearchResults] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);

    // For request modal
    const [selectedInventory, setSelectedInventory] = useState(null);
    const [requestQuantity, setRequestQuantity] = useState(1);

    useEffect(() => {
        if (user && user.location && user.location.latitude) {
            setLocation(user.location);
        } else if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setLocation({
                        latitude: pos.coords.latitude,
                        longitude: pos.coords.longitude
                    });
                },
                (err) => console.error(err)
            );
        }

        if (activeTab === 'requests') {
            fetchRequests();
        }
    }, [user, activeTab]);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            if (!user?.uid) return;
            const q = query(collection(db, 'requests'), where('userId', '==', user.uid));
            const querySnapshot = await getDocs(q);
            const reqs = querySnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
            // Client-side sort
            reqs.sort((a, b) => b.requestDate?.seconds - a.requestDate?.seconds);
            setMyRequests(reqs);
        } catch (err) {
            console.error("Error fetching requests:", err);
        }
        setLoading(false);
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const q = query(collection(db, 'inventory'), where('bloodGroup', '==', bloodGroup));
            const querySnapshot = await getDocs(q);
            const results = querySnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
            setSearchResults(results);
        } catch (err) {
            console.error("Error searching inventory:", err);
        }
        setLoading(false);
    };

    const handleDeleteRequest = async (id) => {
        if (window.confirm('Are you sure you want to cancel this request?')) {
            try {
                await deleteDoc(doc(db, 'requests', id));
                fetchRequests();
                alert('Request cancelled successfully.');
            } catch (err) {
                console.error("Error cancelling request:", err);
                alert('Failed to cancel request');
            }
        }
    };

    const handleRequestConfirm = async () => {
        if (!selectedInventory) return;
        try {
            await addDoc(collection(db, 'requests'), {
                userId: user.uid,
                userName: user.name,
                userAddress: user.address || 'No Address',
                userLocation: user.location || null,
                hospitalId: selectedInventory.hospitalId,
                hospitalName: selectedInventory.hospitalName,
                hospitalAddress: selectedInventory.hospitalAddress,
                bloodGroup: selectedInventory.bloodGroup,
                quantity: parseInt(requestQuantity),
                status: 'pending',
                requestDate: Timestamp.now()
            });
            alert('Request sent successfully!');
            setSelectedInventory(null);
            setActiveTab('requests');
        } catch (err) {
            console.error("Error creating request:", err);
            alert('Failed to send request');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Patient Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Welcome, {user?.name}
                    </p>
                </div>
            </div>

            <div className="mt-8">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('search')}
                            className={`${activeTab === 'search'
                                ? 'border-red-500 text-red-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Search Donors
                        </button>
                        <button
                            onClick={() => setActiveTab('requests')}
                            className={`${activeTab === 'requests'
                                ? 'border-red-500 text-red-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            My Requests
                        </button>
                    </nav>
                </div>

                <div className="mt-6">
                    {activeTab === 'search' ? (
                        <div className="space-y-6">
                            <div className="bg-white shadow p-4 rounded-lg flex items-center space-x-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                                    <select
                                        value={bloodGroup}
                                        onChange={(e) => setBloodGroup(e.target.value)}
                                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
                                    >
                                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                    </select>
                                </div>
                                <div className="self-end">
                                    <button
                                        onClick={handleSearch}
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none"
                                    >
                                        <Search className="h-4 w-4 mr-2" /> Search
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2 bg-white shadow rounded-lg p-1 z-0">
                                    <MapComponent location={location} hospitals={searchResults} onSelectHospital={setSelectedInventory} />
                                </div>

                                <div className="bg-white shadow rounded-lg overflow-hidden lg:col-span-1 max-h-[500px] overflow-y-auto">
                                    <div className="px-4 py-5 border-b border-gray-200">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900">Available Hospitals</h3>
                                    </div>
                                    <ul className="divide-y divide-gray-200">
                                        {searchResults.length === 0 ? <p className="p-4 text-center text-gray-500">No hospitals found.</p> :
                                            searchResults.map(item => (
                                                <li key={item._id} className="p-4 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedInventory(item)}>
                                                    <div className="flex justify-between">
                                                        <div className="font-medium">{item.hospitalName}</div>
                                                        <div className="text-red-600 font-bold">{item.quantity} Units</div>
                                                    </div>
                                                    <div className="text-sm text-gray-500 mt-1">{item.hospitalAddress}</div>
                                                </li>
                                            ))
                                        }
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {loading ? <p className="p-4 text-center text-gray-500">Loading...</p> :
                                    myRequests.length === 0 ? <p className="p-4 text-center text-gray-500">No requests made yet.</p> :
                                        myRequests.map((request) => (
                                            <li key={request._id} className="px-4 py-4 sm:px-6">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex flex-col">
                                                        <p className="text-sm font-medium text-red-600 truncate">
                                                            {request.hospitalName || 'Unknown Hospital'}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {request.hospitalAddress}
                                                        </p>
                                                    </div>
                                                    <div className="flex flex-col items-end">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                request.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                                                                    request.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                        'bg-red-100 text-red-800'}`}>
                                                            {request.status}
                                                        </span>
                                                        <p className="mt-1 text-sm text-gray-500">
                                                            {request.requestDate?.toDate().toLocaleDateString()}
                                                        </p>

                                                        {request.status === 'pending' && (
                                                            <button
                                                                onClick={() => handleDeleteRequest(request._id)}
                                                                className="mt-2 text-xs text-red-600 hover:text-red-800 hover:underline"
                                                            >
                                                                Cancel Request
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </li>
                                        ))
                                }
                            </ul>
                        </div>
                    )}
                </div>

                {selectedInventory && (
                    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Request Blood from {selectedInventory.hospitalName}</h3>
                            <p className="mb-4">Available: {selectedInventory.quantity} Units of {selectedInventory.bloodGroup}</p>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Quantity Required</label>
                                <input
                                    type="number"
                                    min="1"
                                    max={selectedInventory.quantity}
                                    value={requestQuantity}
                                    onChange={(e) => setRequestQuantity(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                />
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => setSelectedInventory(null)}
                                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleRequestConfirm}
                                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                                >
                                    Confirm Request
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientDashboard;
