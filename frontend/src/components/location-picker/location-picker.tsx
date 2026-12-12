import { Icon, Marker } from 'leaflet';
import { useRef, useEffect } from 'react';

import type { City, Location } from '../../types/types';

import { MAP_ICON_ANCHOR, MAP_ICON_SIZE, URL_MARKER_DEFAULT, ZOOM } from '../../const';
import useMap from '../../hooks/use-map';

type LocationPickerProps = {
  city: City;
  onChange: ({ lat, lng }: { lat: number; lng: number }) => void;
  location: Location;
};

const CUSTOM_ICON = new Icon({
  iconUrl: URL_MARKER_DEFAULT,
  iconSize: MAP_ICON_SIZE,
  iconAnchor: MAP_ICON_ANCHOR,
});

const LocationPicker = ({ city, onChange, location }: LocationPickerProps) => {
  const mapRef = useRef<HTMLElement | null>(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    let marker: Marker;
    if (map) {
      map.setView(
        {
          lat: location.latitude,
          lng: location.longitude,
        },
        ZOOM
      );

      marker = new Marker(
        {
          lat: location.latitude,
          lng: location.longitude,
        },
        {
          draggable: true,
          icon: CUSTOM_ICON,
        }
      );

      marker.on('moveend', (evt) => {
        onChange(evt.target.getLatLng());
      });

      marker.addTo(map);
    }

    return () => {
      if (map) {
        map.removeLayer(marker);
      }
    };
  }, [map, location, onChange]);

  return <section className="location-picker__map" ref={mapRef}></section>;
};

export default LocationPicker;
