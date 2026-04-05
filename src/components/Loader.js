import { CircularProgress, Box } from "@mui/material";

function Loader() {
  return (
    <Box textAlign="center" mt={3}>
      <CircularProgress />
    </Box>
  );
}

export default Loader;