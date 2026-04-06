import { useState } from "react";
import { TextField, Button, Container } from "@mui/material";
import { toast } from "react-toastify";

import { registerIdentity } from "../services/api";
import Loader from "../components/Loader";
import { validateForm } from "../utils/validation";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    documentNumber: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const error = validateForm(form);
    if (error) return toast.error(error);

    setLoading(true);

    try {
      await registerIdentity({
        name: form.name,
        email: form.email,
        documentNumber: form.documentNumber
      });
      toast.success("Identity Registered");
      setForm({ name: "", email: "", documentNumber: "" });
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Registration Failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h2>Register Identity</h2>

      <TextField
        label="Name"
        name="name"
        value={form.name}
        fullWidth
        margin="normal"
        onChange={handleChange}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        fullWidth
        margin="normal"
        onChange={handleChange}
      />
      <TextField
        label="Document Number"
        name="documentNumber"
        value={form.documentNumber}
        fullWidth
        margin="normal"
        onChange={handleChange}
      />

      <Button variant="contained" onClick={handleSubmit}>
        Register
      </Button>

      {loading && <Loader />}
    </Container>
  );
}

export default Register;