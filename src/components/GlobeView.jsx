import { useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';

// Loaded lazily from About so the globe library doesn't block the first paint.
const GlobeView = () => {
    const globeRef = useRef();

    useEffect(() => {
        globeRef.current?.pointOfView({ lat: 20, lng: 80 });
    }, []);

    const pointsData = [{
        lat: 28.7, lng: 77.1, pointAltitude: 5, size: 0.1, color: 'white'
    }]

    const arcsData = [
        { lat: 51.50, lng: 0.12 },        // UK
        { lat: 37.3875, lng: -122.0575 },     // USA
        { lat: 25.2048, lng: 55.2708 },       // Dubai
        { lat: 1.35, lng: 103.81 },       // Singapore
        { lat: -25.27, lng: 133.77 }      // Australia
    ].map(location => (
        {
            startLat: pointsData[0].lat,
            startLng: pointsData[0].lng,
            endLat: location.lat,
            endLng: location.lng,
            color: ['orange', 'white']
        }
    ))

    return (
        <Globe ref={globeRef}
            height={326}
            width={326}
            backgroundColor="rgba(0, 0, 0, 0)"
            backgroundImageOpacity={0.5}
            showAtmosphere
            showGraticules
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            pointsData={pointsData}
            pointAltitude={0.5}
            pointRadius={0.5}
            pointColor={'color'}
            arcColor={'color'}
            arcStroke={1}
            arcAltitude={0.35}
            arcsData={arcsData}
        />
    );
};

export default GlobeView;
