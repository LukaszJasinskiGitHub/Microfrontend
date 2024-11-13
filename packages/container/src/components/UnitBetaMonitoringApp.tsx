import React, { useRef, useEffect } from "react";

import { mount, unmount } from "unitBetaMonitoring/UnitBetaMonitoringApp";
import { RoutesVars } from "../constants/constRoutes";

export default () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      mount(ref.current);
    }

    return () => {
      if (ref.current && location.pathname !== RoutesVars.HOME) {
        unmount(ref.current); // Odmontowywanie
      }
    };
  }, [location.pathname]);

  return <div ref={ref} />;
};
