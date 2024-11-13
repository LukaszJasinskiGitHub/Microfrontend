import React, { useRef, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';

import { mount as mountUnitAlpha, unmount as unmountUnitAlpha } from 'unitAlfaMonitoring/UnitAlfaMonitoringApp';  // Zaimportuj mount z mikrofrontendu UnitAlpha
import { mount as mountUnitBeta, unmount as unmountUnitBeta } from 'unitBetaMonitoring/UnitBetaMonitoringApp';    // Zaimportuj mount z mikrofrontendu UnitBeta
import { RoutesVars } from '../constants/constRoutes';


const unitAlfaMonitoringProp = {
  simulateError: true
};

const unitBetaMonitoringProp = {
  simulateError: true
};

const SimulationFirst = () => {
  const location = useLocation()
  const refAlpha = useRef(null);
  const refBeta = useRef(null);

  useEffect(() => {
    if (refAlpha.current) {
      mountUnitAlpha(refAlpha.current, unitAlfaMonitoringProp);
    }
    if (refBeta.current) {
      mountUnitBeta(refBeta.current, unitBetaMonitoringProp);
    }

    return () => {
      if (refAlpha.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitAlpha(refAlpha.current);
      }
      if (refBeta.current && location.pathname !== RoutesVars.SIMULATION_FIRST) {
        unmountUnitBeta(refBeta.current);
      }
    };
  }, [location.pathname]);

  return (
    <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "50px auto" }}>
      <div ref={refAlpha} key="refUnitAlfaMonitoringApp"></div>
      <div ref={refBeta} key="refUnitBetaMonitoringApp"></div>
    </Box>
  );
};

export default SimulationFirst;