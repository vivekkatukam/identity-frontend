import { useState } from "react";
import { Container, Typography, Button, List, ListItem, ListItemText } from "@mui/material";

import { getIdentities } from "../services/api";

function Home() {
  const [identities, setIdentities] = useState([]);

  const handleGetIdentities = async () => {
    try {
      const res = await getIdentities();
      setIdentities(res.data);
    } catch (error) {
      console.error("Error fetching identities:", error);
    }
  };

  return (
    <Container>
      <Typography variant="h4" mt={5}>
        Blockchain Identity System
      </Typography>

      <Typography mt={2}>
        Secure • Decentralized • Tamper-proof
      </Typography>

      <Button variant="contained" onClick={handleGetIdentities} sx={{ mt: 2 }}>
        View Identities
      </Button>

      {identities.length > 0 && (
        <List sx={{ mt: 2 }}>
          {identities.map((identity) => (
            <ListItem key={identity.id}>
              <ListItemText
                primary={`ID: ${identity.id} - ${identity.name}`}
                secondary={`Email: ${identity.email}, Document: ${identity.documentNumber}`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
}

export default Home;