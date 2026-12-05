const apiUrl = process.env.REACT_APP_API_URL;
const mapTileUrl = process.env.REACT_APP_MAP_TILE_URL;

if (!apiUrl) {
  throw new Error('REACT_APP_API_URL is not defined. Create frontend/.env from frontend/.env.example.');
}

if (!mapTileUrl) {
  throw new Error('REACT_APP_MAP_TILE_URL is not defined. Create frontend/.env from frontend/.env.example.');
}

export const API_URL = apiUrl.replace(/\/+$/, '');
export const MAP_TILE_URL = mapTileUrl;
