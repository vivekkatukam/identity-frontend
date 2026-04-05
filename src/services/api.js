
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/blockchain"
});

// API Endpoints
export const registerIdentity = (identityData) => API.post("/register", identityData);
export const verifyIdentity = (id) => API.get(`/verify/${id}`);
export const getChain = () => API.get("/chain");
export const getIdentities = () => API.get("/identities");
export const getIdentity = (id) => API.get(`/identity/${id}`);

export default API;