import React from "react";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";

import PanelAlfaApp from "./components/PanelAlfaApp";
import PanelBetaApp from "./components/PanelBetaApp";

export default () => {
  return (
    <Stack
      direction="row"
      spacing={2}
      divider={<Divider orientation="vertical" flexItem />}
    >
      <PanelAlfaApp />
      <PanelBetaApp />
    </Stack>
  );
};
