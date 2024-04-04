import React from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import NavigationBar from "./components/NavigationBar";
import UnitAlfaControlApp from "./components/UnitAlfaControlApp";
import UnitBetaControlApp from "./components/UnitBetaControlApp";
import UnitAlfaMonitoringApp from "./components/UnitAlfaMonitoringApp";
import UnitBetaMonitoringApp from "./components/UnitBetaMonitoringApp";
import UnitGammaMonitoringApp from "./components/UnitGammaMonitoringApp";
import UnitGammaControlApp from "./components/UnitGammaControlApp";
import UnitDeltaMonitoringApp from "./components/UnitDeltaMonitoringApp";
import UnitEpsilonMonitoringApp from "./components/UnitEpsilonMonitoringApp";
import UnitEpsilonControlApp from "./components/UnitEpsilonControlApp";

import "./App.css";

export default () => {
  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{ maxWidth: 1900, m: "0 auto" }}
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
            <UnitBetaMonitoringApp />
            <UnitGammaMonitoringApp />
            <UnitDeltaMonitoringApp />
            <UnitEpsilonMonitoringApp />
          </Stack>
        </Stack>

        <Stack flexDirection="column" alignItems="center">
          <Typography gutterBottom variant="h2" component="div" sx={{ mt: 8 }}>
            Panel Sterowania
          </Typography>
          <Stack
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            flexWrap="wrap"
          >
            <UnitAlfaControlApp />
            <UnitBetaControlApp />
            <UnitGammaControlApp />
            <UnitEpsilonControlApp />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};
