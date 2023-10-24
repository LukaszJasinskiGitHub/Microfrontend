import React from "react";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import NavigationBar from "./components/NavigationBar";
import UnitAlfaControlApp from "./components/UnitAlfaControlApp";
import UnitBetaControlApp from "./components/UnitBetaControlApp";
import PanelChartsExampleApp from "./components/PanelChartsExampleApp";
import UnitAlfaMonitoringApp from "./components/UnitAlfaMonitoringApp";
import UnitBetaMonitoringApp from "./components/UnitBetaMonitoringApp";
import UnitGammaMonitoringApp from "./components/UnitGammaMonitoringApp";
import UnitGammaControlApp from "./components/UnitGammaControlApp";
import UnitDeltaMonitoringApp from "./components/UnitDeltaMonitoringApp";
import BalanceMonitoringApp from "./components/BalanceMonitoringApp";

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
          {/* <PanelChartsExampleApp /> */}
          <Stack
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            flexWrap="wrap"
          >
            <BalanceMonitoringApp />
            <UnitAlfaMonitoringApp />
            <UnitBetaMonitoringApp />
            <UnitGammaMonitoringApp />
            <UnitDeltaMonitoringApp />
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
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};
