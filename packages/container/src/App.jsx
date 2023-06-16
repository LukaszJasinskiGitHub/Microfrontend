import React from "react";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";

import NavigationBar from "./components/NavigationBar";

import PanelAlfaApp from "./components/PanelAlfaApp";
import PanelBetaApp from "./components/PanelBetaApp";
import PanelChartsExampleApp from "./components/PanelChartsExampleApp";

import "./App.css"
export default () => {
  return (
    <>
      <NavigationBar />
      <Stack direction="row" spacing={2}>
        <PanelAlfaApp />
        <PanelBetaApp />
      </Stack>
      <PanelChartsExampleApp />
    </>
  );
};
