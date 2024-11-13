import React, { useRef, useEffect } from "react";
import { Box, Button } from '@mui/material';
import { useLocation } from 'react-router-dom';

import { mount as mountUnitAlpha, unmount as unmountUnitAlpha } from 'unitAlfaControl/UnitAlfaControlApp';  // Zaimportuj mount z mikrofrontendu UnitGamma
import { mount as mountUnitBeta, unmount as unmountUnitBeta } from 'unitBetaControl/UnitBetaControlApp';    // Zaimportuj mount z mikrofrontendu UnitDelta
import { RoutesVars } from '../constants/constRoutes';

const unitAlfaControlProp = {
  simulateError: true
};

const unitBetaControlProp = {
  simulateError: true
};

const SimulationSecond = () => {
  const location = useLocation()
  const refAlpha = useRef(null);
  const refBeta = useRef(null);

  useEffect(() => {
    if (refAlpha.current) {
      mountUnitAlpha(refAlpha.current, unitAlfaControlProp); // Montowanie UnitAlpha
    }
    if (refBeta.current) {
      mountUnitBeta(refBeta.current, unitBetaControlProp); // Montowanie UnitBeta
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
      <Button variant='contained' sx={{ margin: 2 }} onClick={handleSimulateError}>Symuluj awarię w kontenerze</Button>
      <div ref={refAlpha} key="UnitAlfaControlApp"></div>
      <div ref={refBeta} key="UnitBetaControlApp"></div>
    </Box>
  );
};


export default SimulationSecond;