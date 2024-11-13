// MicrofrontendsGroup2.js
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { mount as mountUnitAlpha, unmount as unmountUnitAlpha } from 'unitAlfaControl/UnitAlfaControlApp';  // Zaimportuj mount z mikrofrontendu UnitGamma
import { mount as mountUnitBeta, unmount as unmountUnitBeta } from 'unitBetaControl/UnitBetaControlApp';    // Zaimportuj mount z mikrofrontendu UnitDelta
import { RoutesVars } from '../constants/constRoutes';
import { Box, Button } from '@mui/material';

const SimulationSecond = () => {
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
      if (refAlpha.current && location.pathname !== RoutesVars.SIMULATION_SECOND) {
        unmountUnitAlpha(refAlpha.current); // Odmontowywanie UnitAlpha
      }
      if (refBeta.current && location.pathname !== RoutesVars.SIMULATION_SECOND) {
        unmountUnitBeta(refBeta.current); // Odmontowywanie UnitBeta
      }
    };
  }, [location.pathname]);

  const handleSimulateError = () => {
    throw new Error('Błąd w mikrofrontendzie!');
  }

  return (
    <Box component="section" flexDirection="column" sx={{ maxWidth: 1900, m: "50px auto" }}>
      <Button variant='contained' sx={{ margin: 2 }} onClick={handleSimulateError}>Symuluj Error</Button>
      <div ref={refAlpha} key="UnitAlfaControlApp"></div>
      <div ref={refBeta} key="UnitBetaControlApp"></div>
    </Box>
  );
};


export default SimulationSecond;