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

  const correctData = parsedDataAll.map((data) => {
    return {
      date: data[0],
      O: data[1],
      G: data[2],
      PESet: data[3],
      PE: data[4],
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
          <strong>M4</strong> – Dom jednorodzinny z instalacją fotowoltaiczną i
          pojazdem elektrycznym w Wielkiej Brytanii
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
          <YAxis padding={{ top: 0, bottom: 30 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="O"
            name="Odbiór"
            stroke="#8884d8"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="G"
            name="Generacja"
            stroke="#82ca9d"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="PESet"
            name="Pojazd elektryczny zadany harmonogram"
            stroke="#ab003c"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="PE"
            name="Pojazd elektryczny ładowanie"
            stroke="#ffc658"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="B"
            name="Bilans"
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
            Odbiór o średnim rocznym zapotrzebowaniu:
            <strong>11 kWh/dzień</strong>
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Ładowarka pojazdów elektrycznych: <strong>3 kW</strong>
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja fotowoltaiczna: <strong>3,3 kWp</strong>
          </Typography>
          {/* <Typography sx={{ pb: 1, fontSize: 18 }}>
            Bilans <strong>B1</strong>: -500 kW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja <strong>G1</strong>: 4000 kW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Odbiór <strong>O1</strong>: 4500 kW
          </Typography>
          <Typography sx={{ fontSize: 18 }}>
            Zasobnik <strong>Z1</strong>: 80 %
          </Typography> */}
        </Stack>
      </Typography>
    </Box>
  );
}
