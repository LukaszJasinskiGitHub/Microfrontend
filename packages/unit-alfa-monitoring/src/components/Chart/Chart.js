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

export default function Chart() {
  const [parsedDataAll, setParsedDataAll] = React.useState([]);

  React.useEffect(() => {
    Papa.parse(dataChart, {
      complete: function (results) {
        setParsedDataAll(results.data);
      },
    });
  }, []);

  const correctData = parsedDataAll.map((data, index) => {
    return {
      date: data[0],
      O: data[1],
      G: data[2],
      ZSet: data[3],
      Z: data[4],
      B: data[5],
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
          <strong>M1</strong> - laboratorium badawczo-dydaktyczne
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
          <YAxis padding={{ top: 10, bottom: 260 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="O"
            name="Odbiór [kW]"
            stroke="#8884d8"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="G"
            name="Generacja [kW]"
            stroke="#82ca9d"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="ZSet"
            name="Zasobnik zadane [kW]"
            stroke="#ab003c"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="Z"
            name="Zasobnik [kW]"
            stroke="#ffc658"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="B"
            name="Bilans [kW]"
            stroke="#6DB0F1"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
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
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Odbiór o charakterze <strong>urządzeń laboratoryjnych</strong>
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja fotowoltaiczna <strong>PV1</strong>: 12 kWp
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Zasobnik energii <strong>Z1</strong>: 5 kWh
          </Typography>
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            Bilans <strong>B1</strong>: -500 MW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja <strong>G1</strong>: 4000 MW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Odbiór <strong>O1</strong>: 4500 MW
          </Typography>
          <Typography sx={{ fontSize: 18 }}>
            Zasobnik <strong>Z1</strong>: 80 %
          </Typography> */}
        </Stack>
      </Typography>
    </Box>
  );
}
