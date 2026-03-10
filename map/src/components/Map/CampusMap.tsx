import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Map, { Marker, Popup, NavigationControl, GeolocateControl } from 'react-map-gl';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './CampusMap.css';
import { useNavigate } from 'react-router-dom';
import { Users, Briefcase, Navigation, MessageSquare, X, GraduationCap, Trophy, Lightbulb, HelpCircle } from 'lucide-react';
import { institutions } from '../../data/institutions';
import { ForumView } from '../Chat/ForumView';
// No API Token Required for MapLibre/CartoDB Vector Tiles!

const CUSAT_BOUNDS: maplibregl.LngLatBoundsLike = [
    [76.310, 10.025], // Southwest coordinate [lng, lat]
    [76.340, 10.055]  // Northeast coordinate [lng, lat]
];

// Provide coordinates spanning the campus to draw an exact boundary polygon
const CAMPUS_POLYGON_COORDS = [
    [
        [76.315, 10.053], // NW
        [76.333, 10.050], // NE
        [76.335, 10.035], // E
        [76.326, 10.032], // SE
        [76.312, 10.036], // SW
        [76.315, 10.053]  // Close polygon
    ]
];

// Start from a full planetary view
const PLANETARY_CENTER = { longitude: 76.326, latitude: 10.041, zoom: 2.5, pitch: 0, bearing: 0 };
const CUSAT_CENTER = { longitude: 76.326, latitude: 10.041, zoom: 15.5 };

// Free High-Quality Satellite Basemap (Esri World Imagery)
const MAP_STYLE = {
    version: 8,
    sources: {
        'satellite': {
            type: 'raster',
            tiles: [
                'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            ],
            tileSize: 256,
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        }
    },
    layers: [
        {
            id: 'satellite-layer',
            type: 'raster',
            source: 'satellite',
            minzoom: 0,
            maxzoom: 22
        }
    ]
};

// Forum Categories
const FORUM_CATEGORIES = [
    { id: 'academic', name: 'Academic', icon: GraduationCap, color: '#0ea5e9' },
    { id: 'sports', name: 'Sports & Extra', icon: Trophy, color: '#f59e0b' },
    { id: 'project-help', name: 'Project Help', icon: Lightbulb, color: '#10b981' },
    { id: 'misc', name: 'Misc', icon: HelpCircle, color: '#8b5cf6' }
];

interface CampusMapProps {
    focusedInstitutionId?: string | null;
}

export const CampusMap: React.FC<CampusMapProps> = ({ focusedInstitutionId }) => {
    const mapRef = useRef<any>(null);
    const navigate = useNavigate();
    const [popupInfo, setPopupInfo] = useState<any | null>(null);
    const [showForum, setShowForum] = useState(false);
    const [activeForumCategory, setActiveForumCategory] = useState('academic');

    // Routing State
    const [routeStartId, setRouteStartId] = useState<string>('');
    const [routeEndId, setRouteEndId] = useState<string>('');
    const [routeGeoJSON, setRouteGeoJSON] = useState<any>(null);
    const [isRouting, setIsRouting] = useState(false);

    useEffect(() => {
        if (!mapRef.current) return;

        // Ensure the boundary is drawn as soon as the map loads
        const map = mapRef.current.getMap();
        map.on('style.load', () => {
            if (!map.getSource('campus-boundary')) {
                map.addSource('campus-boundary', {
                    type: 'geojson',
                    data: {
                        type: 'Feature',
                        properties: {},
                        geometry: {
                            type: 'Polygon',
                            coordinates: CAMPUS_POLYGON_COORDS
                        }
                    }
                });

                // Add subtle filled area
                map.addLayer({
                    id: 'campus-fill',
                    type: 'fill',
                    source: 'campus-boundary',
                    paint: {
                        'fill-color': '#0ea5e9',
                        'fill-opacity': 0.05
                    }
                });

                // Add distinct dashed border line
                map.addLayer({
                    id: 'campus-border',
                    type: 'line',
                    source: 'campus-boundary',
                    paint: {
                        'line-color': '#0ea5e9',
                        'line-width': 3,
                        'line-dasharray': [2, 4],
                        'line-opacity': 0.8
                    }
                });
            }
        });

        // Cinematic "Earth to Campus" swoop animation
        setTimeout(() => {
            mapRef.current?.flyTo({
                center: [CUSAT_CENTER.longitude, CUSAT_CENTER.latitude],
                zoom: CUSAT_CENTER.zoom,
                pitch: 65,
                bearing: -20,
                duration: 6500, // Dramatic long duration
                essential: true
            });
        }, 1500); // Wait a moment after loading to start the swoop

    }, []);

    useEffect(() => {
        if (focusedInstitutionId && mapRef.current) {
            const inst = institutions.find(i => i.id === focusedInstitutionId);
            if (inst) {
                // Leaflet position is [lat, lng], Mapbox expects [lng, lat]
                const lat = (inst.position as any)[0];
                const lng = (inst.position as any)[1];

                mapRef.current.flyTo({
                    center: [lng, lat],
                    zoom: 18,
                    duration: 1500,
                    essential: true
                });

                setTimeout(() => {
                    setPopupInfo(inst);
                }, 1200);
            }
        }
    }, [focusedInstitutionId]);

    // Free Open Source Routing Machine (OSRM) API Integration
    useEffect(() => {
        if (routeStartId && routeEndId && routeStartId !== routeEndId) {
            setIsRouting(true);
            const startNode = institutions.find(i => i.id === routeStartId);
            const endNode = institutions.find(i => i.id === routeEndId);

            if (startNode && endNode) {
                const startLngLat = `${(startNode.position as any)[1]},${(startNode.position as any)[0]}`;
                const endLngLat = `${(endNode.position as any)[1]},${(endNode.position as any)[0]}`;

                // Fetch walking route from OSRM
                fetch(`https://router.project-osrm.org/route/v1/foot/${startLngLat};${endLngLat}?overview=full&geometries=geojson`)
                    .then(res => res.json())
                    .then(data => {
                        if (data.routes && data.routes[0]) {
                            const geometry = data.routes[0].geometry;
                            setRouteGeoJSON({
                                type: 'Feature',
                                properties: {},
                                geometry: geometry
                            });

                            // Automate Camera to perfectly frame the 3D route
                            if (mapRef.current) {
                                // Calculate bounding box for the route
                                const coordinates = geometry.coordinates;
                                const bounds = coordinates.reduce((bounds: any, coord: any) => {
                                    return bounds.extend(coord);
                                }, new maplibregl.LngLatBounds(coordinates[0], coordinates[0]));

                                mapRef.current.fitBounds(bounds, {
                                    padding: 80,
                                    pitch: 60, // Keep it 3D tilted!
                                    bearing: -10,
                                    duration: 2000
                                });
                            }
                        }
                        setIsRouting(false);
                    })
                    .catch(err => {
                        console.error('Routing failed:', err);
                        setIsRouting(false);
                    });
            }
        } else {
            setRouteGeoJSON(null);
        }
    }, [routeStartId, routeEndId]);

    // Handle drawing the route imperatively to avoid react-map-gl v7 compat bugs with MapLibre
    useEffect(() => {
        if (!mapRef.current) return;
        const map = mapRef.current.getMap();

        // Wait for style to load if it hasn't already
        if (!map.isStyleLoaded()) {
            map.once('styledata', updateRoute);
            return;
        }
        updateRoute();

        function updateRoute() {
            if (!routeGeoJSON) {
                if (map.getLayer('route-glow')) map.removeLayer('route-glow');
                if (map.getLayer('route-core')) map.removeLayer('route-core');
                if (map.getSource('my-route')) map.removeSource('my-route');
                return;
            }

            if (map.getSource('my-route')) {
                map.getSource('my-route').setData(routeGeoJSON);
            } else {
                map.addSource('my-route', {
                    type: 'geojson',
                    data: routeGeoJSON
                });

                map.addLayer({
                    id: 'route-glow',
                    type: 'line',
                    source: 'my-route',
                    paint: {
                        'line-color': '#0ea5e9',
                        'line-width': 12,
                        'line-blur': 10,
                        'line-opacity': 0.6
                    }
                });

                map.addLayer({
                    id: 'route-core',
                    type: 'line',
                    source: 'my-route',
                    layout: {
                        'line-join': 'round',
                        'line-cap': 'round'
                    },
                    paint: {
                        'line-color': '#38bdf8',
                        'line-width': 4
                    }
                });
            }
        }
    }, [routeGeoJSON]);



    return (
        <div className="campus-map-wrapper" style={{ height: '100%', width: '100%', borderRadius: 'inherit', overflow: 'hidden', position: 'relative' }}>

            {/* Route Selection Floating UI overlay */}
            <div style={{ position: 'absolute', top: '6rem', left: '1rem', zIndex: 10, background: 'rgba(28, 28, 34, 0.85)', backdropFilter: 'blur(24px)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '320px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-pure)', fontWeight: 'bold' }}>
                    <Navigation size={18} color="var(--color-brand-secondary)" />
                    Get Directions
                </div>
                <select
                    value={routeStartId}
                    onChange={e => setRouteStartId(e.target.value)}
                    style={{ background: 'var(--bg-surface-3)', border: '1px solid var(--border-strong)', color: 'var(--text-pure)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', width: '100%', outline: 'none' }}
                >
                    <option value="">Select Starting Point...</option>
                    {institutions.map(inst => (
                        <option key={inst.id} value={inst.id}>{inst.name}</option>
                    ))}
                </select>
                <select
                    value={routeEndId}
                    onChange={e => setRouteEndId(e.target.value)}
                    style={{ background: 'var(--bg-surface-3)', border: '1px solid var(--border-strong)', color: 'var(--text-pure)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', width: '100%', outline: 'none' }}
                >
                    <option value="">Select Destination...</option>
                    {institutions.map(inst => (
                        <option key={inst.id} value={inst.id}>{inst.name}</option>
                    ))}
                </select>
                {isRouting && <div style={{ color: 'var(--color-accent)', fontSize: '0.8rem', textAlign: 'center' }}>Calculating Route...</div>}
                {(routeStartId || routeEndId) && (
                    <button
                        onClick={() => { setRouteStartId(''); setRouteEndId(''); setRouteGeoJSON(null); }}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer', marginTop: '0.25rem' }}
                    >
                        Clear Route
                    </button>
                )}
            </div>

            {/* Active Route Details (Lower Left Sidebar) */}
            {(routeStartId && routeEndId && isRouting === false && routeGeoJSON) && (
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 10, background: 'rgba(28, 28, 34, 0.90)', backdropFilter: 'blur(24px)', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255, 255, 255, 0.15)', display: 'flex', flexDirection: 'column', gap: '1rem', width: '320px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>
                        Active Route
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative' }}>
                        {/* Connecting Line Graphic */}
                        <div style={{ position: 'absolute', left: '7px', top: '14px', bottom: '14px', width: '2px', background: 'var(--border-strong)' }}></div>

                        {/* Start Point */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-brand-secondary)', border: '4px solid rgba(28, 28, 34, 1)', zIndex: 2, flexShrink: 0, marginTop: '2px' }}></div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>From</div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-pure)', fontWeight: '500' }}>
                                    {institutions.find(i => i.id === routeStartId)?.name}
                                </div>
                            </div>
                        </div>

                        {/* End Point */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginTop: '0.5rem' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-accent)', border: '4px solid rgba(28, 28, 34, 1)', zIndex: 2, flexShrink: 0, marginTop: '2px' }}></div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>To</div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-pure)', fontWeight: '500' }}>
                                    {institutions.find(i => i.id === routeEndId)?.name}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Forum Launcher Button (Bottom Left) */}
            <button
                onClick={() => setShowForum(true)}
                className="forum-launcher-btn"
                style={{
                    position: 'absolute',
                    bottom: '1.5rem',
                    left: (routeStartId && routeEndId && routeGeoJSON) ? '350px' : '1.5rem',
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1.5rem',
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    boxShadow: '0 8px 32px rgba(234, 88, 12, 0.4)',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    width: '240px'
                }}
            >
                <div className="btn-icon">
                    <MessageSquare size={20} fill="currentColor" />
                </div>
                <span>Campus Forum</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '2px' }}>
                    <div className="pulse-dot"></div>
                    <div className="pulse-dot" style={{ animationDelay: '0.2s' }}></div>
                </div>
            </button>

            {/* Forum Modal Overlay - rendered via Portal to escape overflow:hidden */}
            {showForum && createPortal(
                <div className="forum-modal-overlay">
                    <div className="forum-modal-content">
                        <button className="close-forum-btn" onClick={() => setShowForum(false)}>
                            <X size={24} />
                        </button>

                        <div className="forum-sidebar">
                            <div className="sidebar-header">
                                <h2 className="text-gradient">TOPICS</h2>
                            </div>
                            <div className="category-list">
                                {FORUM_CATEGORIES.map(cat => {
                                    const IconComponent = cat.icon;
                                    return (
                                        <button
                                            key={cat.id}
                                            className={`category-item ${activeForumCategory === cat.id ? 'active' : ''}`}
                                            onClick={() => setActiveForumCategory(cat.id)}
                                        >
                                            <IconComponent size={20} style={{ color: activeForumCategory === cat.id ? 'white' : cat.color }} />
                                            <span>{cat.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="forum-main-area">
                            <div className="forum-view-wrapper">
                                <div className="category-hero" style={{ 
                                    background: `linear-gradient(to bottom, ${FORUM_CATEGORIES.find(c => c.id === activeForumCategory)?.color}22, transparent)`,
                                    padding: '2rem',
                                    borderRadius: '2rem 2rem 0 0',
                                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                                }}>
                                    <h2 style={{ fontSize: '2rem', fontWeight: 900, textTransform: 'uppercase', fontStyle: 'italic' }}>
                                        {FORUM_CATEGORIES.find(c => c.id === activeForumCategory)?.name}
                                    </h2>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                        Showing activity for the {activeForumCategory} channel
                                    </p>
                                </div>
                                <div className="forum-content-scroller" style={{ height: 'calc(90vh - 120px)', overflowY: 'auto' }}>
                                    <ForumView roomId={activeForumCategory} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            <Map
                // @ts-ignore
                mapLib={maplibregl}
                ref={mapRef}
                initialViewState={PLANETARY_CENTER}
                mapStyle={MAP_STYLE as any}
                maxBounds={CUSAT_BOUNDS}
                minZoom={2} // Allow zooming out entirely to see the globe
                style={{ width: '100%', height: '100%' }}
            >
                <GeolocateControl position="top-right" />
                <NavigationControl position="top-right" visualizePitch={true} />



                {/* Note: 3D Buildings require Mapbox vector tiles or an OSM vector server. 
                    Since we want a 100% free solution without tokens, we use CartoDB raster tiles 
                    which gives a beautiful dark map with 3D camera pitch, but no buildings popping out. */}

                {institutions.map(inst => {
                    const lat = (inst.position as any)[0];
                    const lng = (inst.position as any)[1];

                    return (
                        <Marker
                            key={inst.id}
                            longitude={lng}
                            latitude={lat}
                            onClick={e => {
                                e.originalEvent.stopPropagation();
                                navigate(`/institution/${inst.id}`); // Navigate directly on click since hover shows the popup
                            }}
                        >
                            <div
                                className="custom-leaflet-marker"
                                onMouseEnter={() => setPopupInfo(inst)}
                                onMouseLeave={() => setPopupInfo(null)}
                                style={{
                                    width: '20px',
                                    height: '20px',
                                    backgroundColor: inst.color,
                                    borderRadius: '50%',
                                    boxShadow: `0 0 15px ${inst.color}`,
                                    cursor: 'pointer',
                                    border: '2px solid rgba(255,255,255,0.8)'
                                }}
                            />
                        </Marker>
                    );
                })}

                {popupInfo && (
                    <Popup
                        anchor="bottom"
                        longitude={(popupInfo.position as any)[1]}
                        latitude={(popupInfo.position as any)[0]}
                        onClose={() => setPopupInfo(null)}
                        closeButton={false}
                        className="premium-mapbox-popup"
                        offset={15}
                        style={{ padding: 0 }}
                    >
                        <div
                            className="popup-content-card"
                            onClick={() => navigate(`/institution/${popupInfo.id}`)}
                            style={{ cursor: 'pointer', padding: '1rem', background: 'rgba(28, 28, 34, 0.95)', backdropFilter: 'blur(24px)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255, 255, 255, 0.08)', width: '280px', color: 'white' }}
                        >
                            <div className="popup-category" style={{ color: popupInfo.color, fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', marginBottom: '4px' }}>
                                {popupInfo.category}
                            </div>
                            <h3 className="popup-title" style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{popupInfo.name}</h3>
                            <p className="popup-desc" style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '0 0 12px 0' }}>{popupInfo.description}</p>

                            {popupInfo.events && popupInfo.events.length > 0 && (
                                <div className="popup-events" style={{ marginBottom: '12px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                    {popupInfo.events.slice(0, 3).map((evt: string, idx: number) => (
                                        <span key={idx} style={{ background: 'var(--bg-surface-3)', border: '1px solid var(--border-subtle)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', color: 'var(--text-secondary)' }}>{evt}</span>
                                    ))}
                                    {popupInfo.events.length > 3 && (
                                        <span style={{ padding: '2px 6px', fontSize: '10px', color: 'var(--text-muted)' }}>+{popupInfo.events.length - 3} more</span>
                                    )}
                                </div>
                            )}

                            <div className="popup-stats" style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                                <div className="stat-item" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-pure)' }}>
                                    <Users size={14} color="var(--color-brand-secondary)" />
                                    <span>{popupInfo.facultyCount}</span>
                                </div>
                                {popupInfo.placementRate !== 'N/A' && (
                                    <div className="stat-item" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-pure)' }}>
                                        <Briefcase size={14} color="var(--color-accent)" />
                                        <span>{popupInfo.placementRate}</span>
                                    </div>
                                )}
                            </div>

                            <div className="popup-action" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-brand-secondary)', fontSize: '13px', fontWeight: 'bold' }}>
                                View Details &rarr;
                            </div>
                        </div>
                    </Popup>
                )}
            </Map>
        </div>
    );
};
