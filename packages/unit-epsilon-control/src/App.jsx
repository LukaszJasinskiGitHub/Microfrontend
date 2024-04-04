import * as React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ControlTable from "./components/ControlTable";
import Papa from "papaparse";

import { dataControl } from "./data/dataControl";
import { createRowData } from "./components/utils";

export default () => {
  const [parsedDataAll, setParsedDataAll] = React.useState([]);

  React.useEffect(() => {
    Papa.parse(dataControl, {
      complete: function (results) {
        setParsedDataAll(results.data);
      },
    });
  }, []);

  const tableRows = React.useMemo(
    () =>
      parsedDataAll &&
      parsedDataAll.map((data) => {
        return createRowData(
          data[0],
          data[1],
          data[2],
          data[3],
          data[4],
          data[5],
          data[6],
          data[7],
          data[9],
          data[8],
          data[10],
          data[11]
        );
      }),
    [parsedDataAll]
  );

  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{
        width: 1600,
        border: "1px solid gray",
        p: 2,
        mb: 2,
        mr: 2,
        boxShadow:
          "0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)",
      }}
    >
      <Typography
        gutterBottom
        variant="h2"
        component="div"
        sx={{ mt: 2, fontSize: 30 }}
      >
        Magazyn <strong>M3</strong>
      </Typography>
      <Typography
        gutterBottom
        variant="h2"
        component="div"
        sx={{ mt: 1, mb: 3, fontSize: 16 }}
      >
        Wartość wyjściowa naładowania{" "}
        <strong>{tableRows[0]?.chargeLevel}%</strong>
      </Typography>
      {tableRows && <ControlTable tableRows={tableRows} />}
    </Box>
  );
};
