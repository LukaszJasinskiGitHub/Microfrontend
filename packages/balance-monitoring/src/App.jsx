import * as React from "react";
import Stack from "@mui/material/Stack";

import ChartD from "./components/ChartD/ChartD";

export default () => {
  return (
    <Stack direction="row" flexWrap="wrap" justifyContent="center">
      <ChartD />
    </Stack>
  );
};
