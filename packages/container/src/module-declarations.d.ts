type UnmountFunction = (el: HTMLElement) => void;
type MountFunction = (
  el: HTMLElement,
  props?: { simulateError: boolean }
) => void;

declare module "unitAlfaControl/UnitAlfaControlApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitAlfaMonitoring/UnitAlfaMonitoringApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitBetaControl/UnitBetaControlApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitBetaMonitoring/UnitBetaMonitoringApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitDeltaMonitoring/UnitDeltaMonitoringApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitEpsilonControl/UnitEpsilonControlApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitEpsilonMonitoring/UnitEpsilonMonitoringApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitGammaControl/UnitGammaControlApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}

declare module "unitGammaMonitoring/UnitGammaMonitoringApp" {
  const mount: MountFunction;
  const unmount: UnmountFunction;
  export { mount, unmount };
}
