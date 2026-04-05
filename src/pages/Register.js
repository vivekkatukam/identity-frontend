import { useState } from "react";
import { TextField, Button, Container } from "@mui/material";
import { toast } from "react-toastify";

import API from "../services/api";
import Loader from "../components/Loader";
import { validateForm } from "../utils/validation";

function Register() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    dob: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const error = validateForm(form);
    if (error) return toast.error(error);

    setLoading(true);

    try {
      const identityData = {
        name: form.name,
        email: form.dob, // assuming dob is used as email
        documentNumber: form.id
      };

      await API.post("/register", identityData);
      toast.success("Identity Registered");
    } catch {
      toast.error("Registration Failed");
    }

    setLoading(false);
  };

  return (
    <Container>
      <h2>Register Identity</h2>

      <TextField label="User ID" name="id" fullWidth margin="normal" onChange={handleChange} />
      <TextField label="Name" name="name" fullWidth margin="normal" onChange={handleChange} />
      <TextField type="date" label="Date of Birth" name="dob" fullWidth margin="normal" onChange={handleChange} />

      <Button variant="contained" onClick={handleSubmit}>
        Register
      </Button>

      {loading && <Loader />}
    </Container>
  );
}

export default Register;