import React, { useRef, useEffect } from "react";

import { mount, unmount } from "unitEpsilonMonitoring/UnitEpsilonMonitoringApp";
import { RoutesVars } from "../constants/constRoutes";

export default () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      mount(ref.current);
    }

    return () => {
      if (ref.current && location.pathname !== RoutesVars.HOME) {
        unmount(ref.current);
      }
    };
  }, [location.pathname]);

  return <div ref={ref} />;
};
