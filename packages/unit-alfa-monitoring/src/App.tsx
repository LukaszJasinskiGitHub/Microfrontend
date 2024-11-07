import * as React from "react";
import Stack from "@mui/material/Stack";

import Chart from "./components/Chart/Chart";


export default () => {
  return (
    <Stack direction="row" flexWrap="wrap" justifyContent="center">
      <Chart />
    </Stack>
  );
};
