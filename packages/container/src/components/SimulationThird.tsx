
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { mount as mountUnitAlpha, unmount as unmountUnitAlpha } from 'unitAlfaMonitoring/UnitAlfaMonitoringApp';  // Zaimportuj mount z mikrofrontendu UnitAlpha
import { mount as mountUnitBeta, unmount as unmountUnitBeta } from 'unitBetaControl/UnitBetaControlApp';    // Zaimportuj mount z mikrofrontendu UnitDelta
import { RoutesVars } from '../constants/constRoutes';
import { Box } from '@mui/material';


const SimulationThird = () => {
  const location = useLocation()
  const refAlpha = useRef(null);
  const refBeta = useRef(null);

  useEffect(() => {
    if (refAlpha.current) {
      mountUnitAlpha(refAlpha.current); // Montowanie UnitAlpha
    }
    if (refBeta.current) {
      mountUnitBeta(refBeta.current); // Montowanie UnitBeta
    }

    return () => {
      if (refAlpha.current && location.pathname !== RoutesVars.SIMULATION_THIRD) {
        unmountUnitAlpha(refAlpha.current); // Odmontowywanie UnitAlpha
      }
      if (refBeta.current && location.pathname !== RoutesVars.SIMULATION_THIRD) {
        unmountUnitBeta(refBeta.current); // Odmontowywanie UnitBeta
      }
    };
  }, [location.pathname]);

  return (
    <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "50px auto" }}>
      <div ref={refAlpha} key="refUnitAlfaMonitoringApp"></div>
      <div ref={refBeta} key="UnitBetaControlApp"></div>
    </Box>
  );
};

export default SimulationThird;