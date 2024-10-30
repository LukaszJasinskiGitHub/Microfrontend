import React, { useEffect, useMemo, useState } from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Papa from "papaparse";

import ControlTable from "./components/ControlTable";
import { dataControl } from "./data/dataControl";
import { createRowData } from "./components/utils";

export interface ParsedDataInterface {
  id: string | number;
  date: string;
  price: string;
  temperature: string;
  load: string;
  generation: string;
  setCharge: string | number;
}

export default () => {
  const [parsedDataAll, setParsedDataAll] = useState<ParsedDataInterface[]>([]);

  useEffect(() => {
    Papa.parse(dataControl, {
      complete: function (results) {
        const transformedData = results.data.filter(item => item[0] !== '').map(item => ({
          // filtruje elementy, których pierwszy element to ''
          id: item[0],
          date: item[1],
          price: item[2],
          temperature: item[3],
          load: item[4],
          generation: item[5],
          setCharge: item[6],
        }));

        setParsedDataAll(transformedData);
      },
    });
  }, []);

  const tableRows = useMemo(() => parsedDataAll && parsedDataAll.map((data, index) => {
    const { id, date, price, temperature, load, generation, setCharge } = data;

    return createRowData(id, date, price, temperature, load, generation, setCharge);
  }), [parsedDataAll]
  );

  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{
        width: 1400,
        border: "1px solid gray",
        p: 2, mb: 2, mr: 2,
        boxShadow: "0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)",
      }}
    >
      <Typography gutterBottom variant="h2" component="div" sx={{ mt: 2, fontSize: 30 }}>
        Magazyn <strong>M4</strong>
      </Typography>

      <Typography gutterBottom variant="h2" component="div" sx={{ mt: 1, mb: 3, fontSize: 16 }}>
        Wartość wyjściowa naładowania{" "} ???
        {/* <strong>{tableRows[0]?.chargeLevel}%</strong> */}
      </Typography>
      {tableRows && <ControlTable tableRows={tableRows} />}
    </Box>
  );
};
