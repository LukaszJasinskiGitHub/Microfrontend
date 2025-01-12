import React, { useRef, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { Box, Button } from '@mui/material';

import { mount as mountUnitAlphaMonitoring, unmount as unmountUnitAlphaMonitoring } from 'unitAlfaMonitoring/UnitAlfaMonitoringApp';
import { mount as mountUnitBetaMonitoring, unmount as unmountUnitBetaMonitoring } from 'unitBetaMonitoring/UnitBetaMonitoringApp';
import { mount as mountUnitAlphaControl, unmount as unmountUnitAlphaControl } from 'unitAlfaControl/UnitAlfaControlApp';
import { mount as mountUnitBetaControl, unmount as unmountUnitBetaControl } from 'unitBetaControl/UnitBetaControlApp';
import { RoutesVars } from '../constants/constRoutes';


const unitAlfaMonitoringProp = {
  simulateError: true
};

const unitBetaMonitoringProp = {
  simulateError: true
};

const unitAlfaControlProp = {
  simulateError: true
};

const unitBetaControlProp = {
  simulateError: true
};


const SimulationFirst = () => {
  const location = useLocation()
  const refAlphaMonitoring = useRef(null);
  const refBetaMonitoring = useRef(null);
  const refAlphaControl = useRef(null);
  const refBetaControl = useRef(null);

  useEffect(() => {
    if (refAlphaMonitoring.current) {
      mountUnitAlphaMonitoring(refAlphaMonitoring.current, unitAlfaMonitoringProp);
    }
    if (refBetaMonitoring.current) {
      mountUnitBetaMonitoring(refBetaMonitoring.current, unitBetaMonitoringProp);
    }

    if (refAlphaControl.current) {
      mountUnitAlphaControl(refAlphaControl.current, unitAlfaControlProp);
    }
    if (refBetaControl.current) {
      mountUnitBetaControl(refBetaControl.current, unitBetaControlProp);
    }


    return () => {
      if (refAlphaMonitoring.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitAlphaMonitoring(refAlphaMonitoring.current);
      }
      if (refBetaMonitoring.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitBetaMonitoring(refBetaMonitoring.current);
      }
      if (refAlphaControl.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitAlphaControl(refAlphaControl.current);
      }
      if (refBetaControl.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitBetaControl(refBetaControl.current);
      }
    };
  }, [location.pathname]);

  const handleSimulateError = () => {
    throw new Error('Błąd w mikrofrontendzie!');
  }

  return (
    <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "50px auto" }}>
      <Button variant='contained' sx={{ my: 2 }} onClick={handleSimulateError}>Symuluj awarię w kontenerze</Button>
      <div ref={refAlphaMonitoring} key="UnitAlfaMonitoringApp"></div>
      <div ref={refBetaMonitoring} key="UnitBetaMonitoringApp"></div>
      <div ref={refAlphaControl} key="UnitAlfaControlApp"></div>
      <div ref={refBetaControl} key="UnitBetaControlApp"></div>
    </Box>
  );
};

export default SimulationFirst;