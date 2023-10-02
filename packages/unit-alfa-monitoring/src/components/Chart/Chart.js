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
      O1: data[1],
      G1: data[2],
      Z1: data[3],
      B1: data[4],
    };
  });

  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{
        width: 800,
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
          sx={{ pb: 2, textTransform: "uppercase" }}
        >
          Jednostka <strong>M1</strong>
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
          <YAxis padding={{ top: 30, bottom: 30 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="O1"
            stroke="#8884d8"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="G1"
            stroke="#82ca9d"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="Z1"
            stroke="#ffc658"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="B1"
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
