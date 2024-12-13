import React, { useRef, useEffect } from "react";
import { Box, Button, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';

import { mount as mountUnitBetaMonitoring, unmount as unmountUnitBetaMonitoring } from 'unitBetaMonitoring/UnitBetaMonitoringApp';
import { mount as mountUnitBetaControl, unmount as unmountUnitBetaControl } from 'unitBetaControl/UnitBetaControlApp';
import { RoutesVars } from '../constants/constRoutes';

const unitBetaMonitoringProp = {
  simulateError: false,
  isReversedData: true
};

const unitBetaControlProp = {
  simulateError: false
};

const SimulationSecond = () => {
  const location = useLocation()
  const refBetaMonitoring = useRef(null);
  const refBetaControl = useRef(null);

  useEffect(() => {
    if (refBetaMonitoring.current) {
      mountUnitBetaMonitoring(refBetaMonitoring.current, unitBetaMonitoringProp);
    }
    if (refBetaControl.current) {
      mountUnitBetaControl(refBetaControl.current, unitBetaControlProp);
    }

    return () => {
      if (refBetaMonitoring.current && location.pathname !== RoutesVars.SIMULATION_SECOND) {
        unmountUnitBetaMonitoring(refBetaMonitoring.current);
      }
      if (refBetaControl.current && location.pathname !== RoutesVars.SIMULATION_SECOND) {
        unmountUnitBetaControl(refBetaControl.current);
      }
    };
  }, [location.pathname]);

  const handleSimulateError = () => {
    throw new Error('Błąd w mikrofrontendzie!');
  }

  return (
    <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "50px auto" }}>
      <div ref={refBetaMonitoring} key="UnitBetaMonitoring"></div>
      <div ref={refBetaControl} key="UnitBetaControlApp"></div>
    </Box>
  );
};


export default SimulationSecond;