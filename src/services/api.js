
import axios from "axios";

const envBaseUrl = process.env.REACT_APP_API_BASE_URL;
const baseURL = envBaseUrl || "http://localhost:8080/api/blockchain";

if (typeof window !== "undefined" && !envBaseUrl && window.location.hostname !== "localhost") {
  console.warn(
    "REACT_APP_API_BASE_URL is not configured. Vercel production should set this to the backend URL. Falling back to localhost will fail in production."
  );
}

const API = axios.create({
  baseURL
});

// API Endpoints
export const registerIdentity = (identityData) => API.post("/register", identityData);
export const verifyIdentity = (id) => API.get(`/verify/${id}`);
export const getChain = () => API.get("/chain");
export const getIdentities = () => API.get("/identities");
export const getIdentity = (id) => API.get(`/identity/${id}`);

export default API;