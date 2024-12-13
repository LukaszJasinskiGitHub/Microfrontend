import React, { Suspense, lazy, useEffect } from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import NavigationBar from "./components/NavigationBar";
// const UnitAlfaControlApp = lazy(() => import("./components/UnitAlfaControlApp"));
// const UnitBetaControlApp = lazy(() => import("./components/UnitBetaControlApp"));
const UnitAlfaMonitoringApp = lazy(() => import("./components/UnitAlfaMonitoringApp"));
// const UnitBetaMonitoringApp = lazy(() => import("./components/UnitBetaMonitoringApp"));
// const UnitGammaMonitoringApp = lazy(() => import("./components/UnitGammaMonitoringApp"));
// const UnitGammaControlApp = lazy(() => import("./components/UnitGammaControlApp"));
// const UnitDeltaMonitoringApp = lazy(() => import("./components/UnitDeltaMonitoringApp"));
// const UnitEpsilonMonitoringApp = lazy(() => import("./components/UnitEpsilonMonitoringApp"));
// const UnitEpsilonControlApp = lazy(() => import("./components/UnitEpsilonControlApp"));
// const SimulationFirst = lazy(() => import("./components/SimulationFirst"));
// const SimulationSecond = lazy(() => import("./components/SimulationSecond"));
// const SimulationThird = lazy(() => import("./components/SimulationThird"));

import "./App.css";
import { RoutesVars } from "./constants/constRoutes";

const App = () => {
  const MissingRoute = () => <Navigate to={{ pathname: RoutesVars.HOME }} replace />;

  return (
    <BrowserRouter>
      <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "0 auto" }}>
        <NavigationBar />

        <Suspense fallback={
          <Box sx={{ margin: 20 }} display="flex" alignItems="center" flexDirection="column">
            <LinearProgress sx={{ mb: 3, width: "100%", height: 10 }} />
            <Typography gutterBottom variant="h2" component="div">Ładowanie Microfrontendu...</Typography>
          </Box>
        }>
          <Routes>
            <Route path={RoutesVars.HOME} element={
              <Box component="section" sx={{ px: 5, py: 10 }}>
                <Stack flexDirection="column" alignItems="center">
                  <Typography variant="h2">Panel Monitorowania</Typography>
                  <Stack flexDirection="row" alignItems="center" justifyContent="center" flexWrap="wrap">
                    <UnitAlfaMonitoringApp />
                    {/* <UnitGammaMonitoringApp /> */}
                    {/* <UnitEpsilonMonitoringApp /> */}
                    {/* <UnitBetaMonitoringApp /> */}
                    {/* <UnitDeltaMonitoringApp /> */}
                  </Stack>
                </Stack>

                <Stack flexDirection="column" alignItems="center" sx={{ mt: 8 }}>
                  <Typography variant="h2">Panel Sterowania</Typography>
                  <Stack flexDirection="row" alignItems="center" justifyContent="center" flexWrap="wrap">
                    {/* <UnitAlfaControlApp /> */}
                    {/* <UnitGammaControlApp /> */}
                    {/* <UnitEpsilonControlApp /> */}
                    {/* <UnitBetaControlApp /> */}
                  </Stack>
                </Stack>
              </Box>
            } />
            {/* <Route path={RoutesVars.SIMULATION_FIRST} element={<SimulationFirst key="SimulationFirst" />} />
            <Route path={RoutesVars.SIMULATION_SECOND} element={<SimulationSecond key="SimulationSecond" />} />
            <Route path={RoutesVars.SIMULATION_THIRD} element={<SimulationThird key="SimulationThird" />} /> */}
            <Route path="*" element={<MissingRoute />} />
          </Routes>
        </Suspense>
      </Box>

    </BrowserRouter>
  );
}

export default App;
