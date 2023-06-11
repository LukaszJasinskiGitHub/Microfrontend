import React from "react";
import { mount } from "panelAlfa/PanelAlfaApp";
import PanelAlfaApp from "./components/PanelAlfaApp";

console.log(mount);

export default () => {
  return (
    <div>
      <div>container app</div>
      <PanelAlfaApp />
    </div>
  );
};
