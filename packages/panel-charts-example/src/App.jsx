import * as React from "react";
import Stack from "@mui/material/Stack";

import ChartA from "./components/ChartA/ChartA";
import ChartB from "./components/ChartB/ChartB";
import ChartC from "./components/ChartC/ChartC";
import ChartD from "./components/ChartD/ChartD";

export default () => {
  const [counter, setCounter] = React.useState(0);
  return (
    <Stack direction="row" flexWrap="wrap" justifyContent="center">
      {/* <ChartA /> */}
      {/* <ChartB /> */}
      <ChartD />
      <ChartC />
    </Stack>
  );
};
