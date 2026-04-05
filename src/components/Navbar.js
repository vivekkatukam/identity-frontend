import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const nav = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>
          🔐 Identity Verification
        </Typography>

        <Button color="inherit" onClick={() => nav("/")}>Home</Button>
        <Button color="inherit" onClick={() => nav("/register")}>Register</Button>
        <Button color="inherit" onClick={() => nav("/verify")}>Verify</Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;