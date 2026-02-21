import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const MapComponent = ({ location, hospitals, onSelectHospital }) => {
    const center = location ? [location.latitude, location.longitude] : [20.5937, 78.9629]; // Default to India center

    return (
        <MapContainer center={center} zoom={location ? 13 : 5} style={{ height: '400px', width: '100%', borderRadius: '0.5rem' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {/* User Location */}
            {location && (
                <Marker position={[location.latitude, location.longitude]}>
                    <Tooltip direction="top" offset={[0, -41]} opacity={1}>
                        <span style={{ fontWeight: 'bold' }}>📍 Your Location</span>
                    </Tooltip>
                    <Popup>Your Location</Popup>
                </Marker>
            )}

            {/* Hospitals */}
            {hospitals.map((item) => (
                item.location && (
                    <Marker
                        key={item._id}
                        position={[item.location.latitude, item.location.longitude]}
                        eventHandlers={{
                            click: () => onSelectHospital(item),
                        }}
                    >
                        {/* Hover Tooltip */}
                        <Tooltip
                            direction="top"
                            offset={[0, -41]}
                            opacity={1}
                            sticky={false}
                        >
                            <div style={{ minWidth: '160px', lineHeight: '1.5' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '2px' }}>
                                    🏥 {item.hospitalName}
                                </div>
                                <div style={{ fontSize: '12px', color: '#dc2626' }}>
                                    🩸 {item.bloodGroup} — {item.quantity} Units
                                </div>
                                {item.hospitalAddress && (
                                    <div style={{ fontSize: '11px', color: '#555', marginTop: '2px' }}>
                                        📌 {item.hospitalAddress}
                                    </div>
                                )}
                                <div style={{ fontSize: '11px', color: '#888', marginTop: '4px', fontStyle: 'italic' }}>
                                    Click marker for more options
                                </div>
                            </div>
                        </Tooltip>

                        {/* Click Popup */}
                        <Popup>
                            <div className="font-bold">{item.hospitalName}</div>
                            <div>{item.bloodGroup}: {item.quantity} Units</div>
                            <div className="text-sm mb-2">{item.hospitalAddress}</div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => onSelectHospital(item)}
                                    className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
                                >
                                    Request
                                </button>
                                <a
                                    href={`https://www.google.com/maps/dir/?api=1&destination=${item.location.latitude},${item.location.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700 no-underline"
                                >
                                    Get Directions
                                </a>
                            </div>
                        </Popup>
                    </Marker>
                )
            ))}
        </MapContainer>
    );
};

export default MapComponent;
