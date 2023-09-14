import * as React from "react";
import Stack from "@mui/material/Stack";

import ChartC from "./components/ChartC/ChartC";

export default () => {
  return (
    <Stack direction="row" flexWrap="wrap" justifyContent="center">
      <ChartC />
    </Stack>
  );
};
