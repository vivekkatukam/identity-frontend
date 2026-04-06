
import axios from "axios";

const defaultBaseURL = window.location.hostname === "localhost"
  ? "http://localhost:8080/api/blockchain"
  : "/api/blockchain";
const baseURL = process.env.REACT_APP_API_BASE_URL || defaultBaseURL;
if (!process.env.REACT_APP_API_BASE_URL && window.location.hostname !== "localhost") {
  console.info("Using same-origin API path. Ensure Vercel rewrites /api to the backend.");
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