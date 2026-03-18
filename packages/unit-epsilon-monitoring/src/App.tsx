import React, { useState, FC } from "react";
import { Button, Stack } from "@mui/material";

import Chart from "./components/Chart/Chart";

export interface AppProps {
  simulateError?: boolean;
}

const App: FC<AppProps> = ({ simulateError }) => {
  const [throwError, setThrowError] = useState(false)

  const handleSimulateError = () => {
    setThrowError(true)
  }

  if (throwError) { throw new Error('Błąd w mikrofrontendzie unit-epsilon-monitoring!'); }


  return (
    <Stack direction="column" flexWrap="wrap" alignItems="center">
      <Chart />

      {simulateError && (<Button
        variant='contained'
        color="error"
        sx={{ mx: 1, mb: 3 }}
        onClick={handleSimulateError}
      >
        Symuluj awarię mikrofrontendu
      </Button>)}
    </Stack>
  );
};

export default App;