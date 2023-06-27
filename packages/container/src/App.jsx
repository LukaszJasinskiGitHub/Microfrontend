import React from "react";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import NavigationBar from "./components/NavigationBar";

import UnitAlfaApp from "./components/UnitAlfaApp";
import UnitBetaApp from "./components/UnitBetaApp";
import PanelChartsExampleApp from "./components/PanelChartsExampleApp";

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
        <PanelChartsExampleApp />
        <Stack flexDirection="column" alignItems="center">
          <Typography gutterBottom variant="h2" component="div" sx={{mt: 8}}>
            Panel Monitorowania
          </Typography>
          <Stack flexDirection="row" justifyContent="center">
            <UnitAlfaApp />
            <UnitBetaApp />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};
