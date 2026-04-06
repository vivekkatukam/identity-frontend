import { useState } from "react";
import { TextField, Button, Container, Typography, Card, CardContent } from "@mui/material";

import { verifyIdentity, getIdentity } from "../services/api";
import Loader from "../components/Loader";

function Verify() {
  const [form, setForm] = useState({
    id: ""
  });

  const [result, setResult] = useState("");
  const [identity, setIdentity] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleVerify = async () => {
    const idValue = form.id?.trim();
    if (!idValue) {
      setError("Please enter a valid user ID.");
      setResult("");
      setIdentity(null);
      return;
    }

    if (!/^[0-9]+$/.test(idValue)) {
      setError("User ID must be a number.");
      setResult("");
      setIdentity(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult("");
    setIdentity(null);

    try {
      const res = await verifyIdentity(idValue);
      setResult(res.data);
      if (res.data === "Identity Verified ✅") {
        try {
          const identityRes = await getIdentity(idValue);
          setIdentity(identityRes.data);
        } catch (err) {
          console.error("Failed to fetch identity details:", err);
          // Don't show error if verification succeeded but detail fetch fails
        }
      }
    } catch (err) {
      const message = err?.response?.data || err?.response?.statusText || err?.message || "Error verifying";
      setError(message);
    }

    setLoading(false);
  };

  return (
    <Container>
      <h2>Verify Identity</h2>

      <TextField
        label="User ID"
        name="id"
        type="number"
        value={form.id}
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <Button variant="contained" onClick={handleVerify} disabled={!form.id.trim()}>
        Verify
      </Button>

      {loading && <Loader />}
      {result && <Typography mt={2}>{result}</Typography>}
      {identity && (
        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Typography variant="h6">Identity Details</Typography>
            <Typography>Name: {identity.name}</Typography>
            <Typography>Email: {identity.email}</Typography>
            <Typography>Document Number: {identity.documentNumber}</Typography>
          </CardContent>
        </Card>
      )}
      {error && (
        <Typography mt={2} color="error">
          {error}
        </Typography>
      )}
    </Container>
  );
}

export default Verify;