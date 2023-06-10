import React from "react";
import { mount } from "panelAlfa/PanelAlfaApp";
import PanelAlfaApp from "./components/PanelAlfaApp";

console.log(mount);

export default () => {
  return (
    <div>
      <div>container</div>
      <PanelAlfaApp />
    </div>
  );
};
