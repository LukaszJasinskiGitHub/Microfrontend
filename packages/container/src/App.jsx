import React, { Suspense, lazy } from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";

import NavigationBar from "./components/NavigationBar";

import "./App.css";

function App() {
  const UnitAlfaControlApp = lazy(() =>
    import("./components/UnitAlfaControlApp")
  );
  const UnitBetaControlApp = lazy(() =>
    import("./components/UnitBetaControlApp")
  );
  const UnitAlfaMonitoringApp = lazy(() =>
    import("./components/UnitAlfaMonitoringApp")
  );
  const UnitBetaMonitoringApp = lazy(() =>
    import("./components/UnitBetaMonitoringApp")
  );
  const UnitGammaMonitoringApp = lazy(() =>
    import("./components/UnitGammaMonitoringApp")
  );
  const UnitGammaControlApp = lazy(() =>
    import("./components/UnitGammaControlApp")
  );
  const UnitDeltaMonitoringApp = lazy(() =>
    import("./components/UnitDeltaMonitoringApp")
  );
  const UnitEpsilonMonitoringApp = lazy(() =>
    import("./components/UnitEpsilonMonitoringApp")
  );
  const UnitEpsilonControlApp = lazy(() =>
    import("./components/UnitEpsilonControlApp")
  );

  console.log("Dostępne mikrofrontendy:", __webpack_share_scopes__.default);
  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{ maxWidth: 1900, m: "0 auto" }}
    >
      <Suspense
        fallback={
          <Box
            sx={{ margin: 20 }}
            display="flex"
            alignItems="center"
            flexDirection="column"
          >
            <LinearProgress size="80px" sx={{ mb: 3, width: "100%" }} />
            <Typography gutterBottom variant="h2" component="div">
              Loading MicroFrontend...
            </Typography>
          </Box>
        }
      >
        <NavigationBar />
        <Box component="section" sx={{ px: 5, py: 10 }}>
          <Stack flexDirection="column" alignItems="center">
            <Typography gutterBottom variant="h2" component="div">
              Panel Monitorowania
            </Typography>
            <Stack
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
            >
              <UnitAlfaMonitoringApp />
              <UnitGammaMonitoringApp />
              <UnitEpsilonMonitoringApp />
              <UnitBetaMonitoringApp />
              <UnitDeltaMonitoringApp />
            </Stack>
          </Stack>

          <Stack flexDirection="column" alignItems="center">
            <Typography
              gutterBottom
              variant="h2"
              component="div"
              sx={{ mt: 8 }}
            >
              Panel Sterowania
            </Typography>
            <Stack
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
            >
              <UnitAlfaControlApp />
              <UnitGammaControlApp />
              <UnitEpsilonControlApp />
              <UnitBetaControlApp />
            </Stack>
          </Stack>
        </Box>
      </Suspense>
    </Box>
  );
}

export default App;
