import { useState } from "react";
import { Container, Typography, Button, List, ListItem, ListItemText } from "@mui/material";

import API from "../services/api";

function Home() {
  const [chain, setChain] = useState([]);

  const handleGetChain = async () => {
    try {
      const res = await API.get("/chain");
      setChain(res.data);
    } catch (error) {
      console.error("Error fetching chain:", error);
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

      <Button variant="contained" onClick={handleGetChain} sx={{ mt: 2 }}>
        View Blockchain
      </Button>

      {chain.length > 0 && (
        <List sx={{ mt: 2 }}>
          {chain.map((block, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={`Block ${index + 1}`}
                secondary={`Data: ${block.data}, Hash: ${block.hash}, Prev: ${block.previousHash}`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
}

export default Home;