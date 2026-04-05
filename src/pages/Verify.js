import { useState } from "react";
import { TextField, Button, Container, Typography } from "@mui/material";

import { verifyIdentity } from "../services/api";
import Loader from "../components/Loader";

function Verify() {
  const [form, setForm] = useState({
    id: ""
  });

  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleVerify = async () => {
    const idValue = form.id?.trim();
    if (!idValue) {
      setError("Please enter a valid user ID.");
      setResult("");
      return;
    }

    if (!/^[0-9]+$/.test(idValue)) {
      setError("User ID must be a number.");
      setResult("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await verifyIdentity(idValue);
      setResult(res.data);
    } catch (err) {
      const message = err?.response?.data || err?.response?.statusText || err?.message || "Error verifying";
      setError(message);
      setResult("");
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
      {error && (
        <Typography mt={2} color="error">
          {error}
        </Typography>
      )}
    </Container>
  );
}

export default Verify;