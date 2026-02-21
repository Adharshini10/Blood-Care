import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, addDoc, deleteDoc, updateDoc, doc, Timestamp } from 'firebase/firestore';
import { Plus, Trash2, Check, X, AlertCircle } from 'lucide-react';

const HospitalDashboard = () => {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'requests'
    const [inventory, setInventory] = useState([]);
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form state for adding inventory
    const [hospitalName, setHospitalName] = useState('');
    const [doctorName, setDoctorName] = useState('');
    const [bloodGroup, setBloodGroup] = useState('A+');
    const [quantity, setQuantity] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setHospitalName(user.name || '');
            fetchData();
        }
    }, [user, activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'inventory') {
                const q = query(collection(db, 'inventory'), where('hospitalId', '==', user.uid));
                const querySnapshot = await getDocs(q);
                setInventory(querySnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() })));
            } else {
                const q = query(collection(db, 'requests'), where('hospitalId', '==', user.uid));
                const querySnapshot = await getDocs(q);
                const reqs = querySnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
                reqs.sort((a, b) => b.requestDate?.seconds - a.requestDate?.seconds);
                setRequests(reqs);
            }
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleAddInventory = async (e) => {
        e.preventDefault();
        if (!quantity || quantity <= 0) {
            setError('Please enter a valid quantity');
            return;
        }
        try {
            await addDoc(collection(db, 'inventory'), {
                hospitalId: user.uid,
                hospitalName: hospitalName || user.name,
                doctorName: doctorName || 'Staff',
                hospitalAddress: user.address,
                location: user.location,
                bloodGroup,
                quantity: parseInt(quantity),
                lastUpdated: Timestamp.now()
            });
            setQuantity('');
            // Keep hospitalName as is, maybe clear doctorName? Let's keep it for convenience.
            setError('');
            fetchData(); // Refresh list
        } catch (err) {
            console.error(err);
            setError('Failed to add inventory');
        }
    };

    const handleDeleteInventory = async (id) => {
        if (window.confirm('Are you sure you want to remove this item?')) {
            try {
                await deleteDoc(doc(db, 'inventory', id));
                fetchData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleRequestStatus = async (id, status) => {
        try {
            const reqRef = doc(db, 'requests', id);
            await updateDoc(reqRef, { status });
            // Note: In a real app, we should also transactionally update inventory here
            // For now, simpler implementation
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to update status');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Hospital Dashboard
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
                            onClick={() => setActiveTab('inventory')}
                            className={`${activeTab === 'inventory'
                                ? 'border-red-500 text-red-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Inventory Management
                        </button>
                        <button
                            onClick={() => setActiveTab('requests')}
                            className={`${activeTab === 'requests'
                                ? 'border-red-500 text-red-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                            Incoming Requests
                        </button>
                    </nav>
                </div>

                <div className="mt-6">
                    {activeTab === 'inventory' ? (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            {/* Add Inventory Form */}
                            <div className="bg-white shadow sm:rounded-lg p-6 h-fit">
                                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Add Blood Stock</h3>
                                <form onSubmit={handleAddInventory} className="space-y-4">
                                    {error && <p className="text-red-500 text-sm">{error}</p>}

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Hospital Name</label>
                                        <input
                                            type="text"
                                            value={hospitalName}
                                            onChange={(e) => setHospitalName(e.target.value)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                            placeholder="Enter Hospital Name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Doctor / Staff Name</label>
                                        <input
                                            type="text"
                                            value={doctorName}
                                            onChange={(e) => setDoctorName(e.target.value)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                            placeholder="Who is adding this stock?"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                                        <select
                                            value={bloodGroup}
                                            onChange={(e) => setBloodGroup(e.target.value)}
                                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
                                        >
                                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Quantity (Units/ml)</label>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(e.target.value)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                                            placeholder="e.g. 10"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Update Stock
                                    </button>
                                </form>
                            </div>

                            {/* Inventory List */}
                            <div className="bg-white shadow sm:rounded-lg overflow-hidden">
                                <div className="px-4 py-5 sm:px-6">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">Current Inventory</h3>
                                </div>
                                <ul className="divide-y divide-gray-200">
                                    {loading ? <p className="p-4 text-center text-gray-500">Loading...</p> :
                                        inventory.length === 0 ? <p className="p-4 text-center text-gray-500">No inventory added yet.</p> :
                                            inventory.map((item) => (
                                                <li key={item._id} className="px-4 py-4 sm:px-6 flex items-center justify-between hover:bg-gray-50">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
                                                            {item.bloodGroup}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {item.hospitalName}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                By: {item.doctorName || 'Staff'}
                                                            </div>
                                                            <div className="text-sm text-gray-900">
                                                                {item.quantity} Units
                                                            </div>
                                                            <div className="text-xs text-gray-400">
                                                                {item.lastUpdated?.toDate().toLocaleDateString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => handleDeleteInventory(item._id)}
                                                        className="text-red-400 hover:text-red-600"
                                                    >
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </li>
                                            ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200">
                                {loading ? <p className="p-4 text-center text-gray-500">Loading...</p> :
                                    requests.length === 0 ? <p className="p-4 text-center text-gray-500">No requests found.</p> :
                                        requests.map((request) => (
                                            <li key={request._id} className="block hover:bg-gray-50">
                                                <div className="px-4 py-4 sm:px-6">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center">
                                                            <p className="text-sm font-medium text-red-600 truncate">
                                                                {request.userName || 'Unknown User'}
                                                            </p>
                                                            <span className={`ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                    request.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                                                                        request.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                                            'bg-red-100 text-red-800'}`}>
                                                                {request.status}
                                                            </span>
                                                        </div>
                                                        <div className="ml-2 flex-shrink-0 flex flex-col items-end">
                                                            <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                                                {request.bloodGroup} - {request.quantity} Units
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-500">
                                                                {request.userAddress || 'Address not available'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="mt-2 sm:flex sm:justify-between">
                                                        <div className="sm:flex">
                                                            <p className="flex items-center text-sm text-gray-500">
                                                                Request Date: {request.requestDate?.toDate().toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 space-x-2">
                                                            {request.status === 'pending' && (
                                                                <>
                                                                    <button
                                                                        onClick={() => handleRequestStatus(request._id, 'accepted')}
                                                                        className="flex items-center px-3 py-1 border border-transparent rounded-md text-xs font-medium text-white bg-green-600 hover:bg-green-700"
                                                                    >
                                                                        <Check className="h-3 w-3 mr-1" /> Accept
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleRequestStatus(request._id, 'rejected')}
                                                                        className="flex items-center px-3 py-1 border border-transparent rounded-md text-xs font-medium text-white bg-red-600 hover:bg-red-700"
                                                                    >
                                                                        <X className="h-3 w-3 mr-1" /> Reject
                                                                    </button>
                                                                </>
                                                            )}
                                                            {request.status === 'accepted' && (
                                                                <button
                                                                    onClick={() => handleRequestStatus(request._id, 'completed')}
                                                                    className="flex items-center px-3 py-1 border border-transparent rounded-md text-xs font-medium text-white bg-blue-600 hover:bg-blue-700"
                                                                >
                                                                    <Check className="h-3 w-3 mr-1" /> Mark Completed
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HospitalDashboard;
