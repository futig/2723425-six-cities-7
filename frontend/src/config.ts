const API_URL_VALUE = process.env.REACT_APP_API_URL;
const MAP_TILE_URL_VALUE = process.env.REACT_APP_MAP_TILE_URL;

if (!API_URL_VALUE) {
  throw new Error('REACT_APP_API_URL is not defined. Create frontend/.env from frontend/.env.example.');
}

if (!MAP_TILE_URL_VALUE) {
  throw new Error('REACT_APP_MAP_TILE_URL is not defined. Create frontend/.env from frontend/.env.example.');
}

export const API_URL = API_URL_VALUE.replace(/\/+$/, '');
export const MAP_TILE_URL = MAP_TILE_URL_VALUE;
