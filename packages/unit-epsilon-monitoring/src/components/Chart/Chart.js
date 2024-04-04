import React from "react";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

import { dataChart } from "./dataChart";
import Papa from "papaparse";

export default function ChartC() {
  const [parsedDataAll, setParsedDataAll] = React.useState([]);

  React.useEffect(() => {
    Papa.parse(dataChart, {
      complete: function (results) {
        setParsedDataAll(results.data);
      },
    });
  }, []);

  const correctData = parsedDataAll.map((data) => {
    return {
      date: data[0],
      L: data[1],
      GPV: data[2],
      GW: data[3],
      ZBSet: data[4],
      ZWSet: data[5],
      ZB: data[6],
      ZW: data[7],
      B: data[8],
    };
  });

  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{
        width: 800,
        height: 700,
        border: "1px solid gray",
        p: 2,
        mb: 2,
        mr: 2,
        boxShadow:
          "0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)",
      }}
    >
      <Stack
        component="section"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        sx={{ mb: 3, p: 0 }}
      >
        <Typography
          variant="h4"
          component="h2"
          sx={{ pb: 2, textTransform: "uppercase", textAlign: "center" }}
        >
          <strong>M3</strong> - Rye microgrid w Norwegii
        </Typography>
        <LineChart
          width={780}
          height={400}
          data={correctData}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis padding={{ top: 30, bottom: 120 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="L"
            name="Odbiór [kW]"
            stroke="#1769aa"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="GPV"
            name="Generacja PV [kW]  zmienic nazwyyyyyyyyyyy"
            stroke="#8884d8"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="GW"
            name="Generacja Wiatr [kW]"
            stroke="#82ca9d"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="ZBSet"
            name="Zadane zasobnik bateryjny [kW]"
            stroke="#ffc658"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="ZWSet"
            name="Zadane zasobnik wodorowy [kW]"
            stroke="#EAB07B"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="ZB"
            name="Zasobnik Bateryjny [kW]"
            stroke="#4615b2"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="ZW"
            name="Zasobnik Wodorowy [kW]"
            stroke="#00a0b2"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="B"
            name="Bilans [kW]"
            stroke="#f50057"
            dot={{ r: 1 }}
          />
        </LineChart>
      </Stack>
      <Typography gutterBottom variant="h2" component="div" sx={{ mt: 1 }}>
        <Stack
          component="section"
          flexDirection="column"
          justifyContent="center"
          sx={{ p: 0 }}
        >
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            <strong>G1-G3</strong> – jednofazowe instalacje
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            <strong>O1-O15</strong> – poszczególni odbiorcy w budynku
            wielorodzinnym
          </Typography> */}
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            Mieszkania 1 do 15 <strong>O1-O15</strong>: 500 kW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Bilans <strong>B1</strong>: -500 MW
          </Typography> */}
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja <strong>G1</strong>: 0 MW
          </Typography> */}
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            Odbiór <strong>O1</strong>: 500 kW
          </Typography> */}
          {/* <Typography sx={{ fontSize: 18 }}>
            Zasobnik <strong>Z1</strong>: brak
          </Typography> */}
        </Stack>
      </Typography>
    </Box>
  );
}
