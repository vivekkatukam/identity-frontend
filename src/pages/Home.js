import { useState } from "react";
import {
  Container,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";

import { getChain, getIdentities } from "../services/api";

function Home() {
  const [identities, setIdentities] = useState([]);
  const [chain, setChain] = useState([]);
  const [chainError, setChainError] = useState(null);

  const handleGetIdentities = async () => {
    try {
      const res = await getIdentities();
      setIdentities(res.data);
    } catch (error) {
      console.error("Error fetching identities:", error);
    }
  };

  const handleGetChain = async () => {
    try {
      const res = await getChain();
      setChain(res.data);
      setChainError(null);
    } catch (error) {
      console.error("Error fetching chain:", error);
      setChain([]);
      setChainError("Unable to load blockchain chain. Please try again.");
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

      <Button variant="contained" onClick={handleGetIdentities} sx={{ mt: 2, mr: 2 }}>
        View Identities
      </Button>
      <Button variant="outlined" onClick={handleGetChain} sx={{ mt: 2 }}>
        View Chain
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

      {chainError && (
        <Typography color="error" mt={2}>
          {chainError}
        </Typography>
      )}

      {chain.length > 0 && (
        <TableContainer component={Paper} sx={{ mt: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Data</TableCell>
                <TableCell>Hash</TableCell>
                <TableCell>Previous Hash</TableCell>
                <TableCell>Timestamp</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {chain.map((block) => (
                <TableRow key={block.id}>
                  <TableCell>{block.id}</TableCell>
                  <TableCell>{block.data?.substring(0, 40)}...</TableCell>
                  <TableCell>{block.hash?.substring(0, 20)}...</TableCell>
                  <TableCell>
                    {block.previousHash === "0"
                      ? "Genesis"
                      : `${block.previousHash?.substring(0, 20)}...`}
                  </TableCell>
                  <TableCell>{new Date(block.timestamp).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}

export default Home;