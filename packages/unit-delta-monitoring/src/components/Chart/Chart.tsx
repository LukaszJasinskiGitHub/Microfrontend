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
      PV1: data[1],
      PV2: data[2],
      PV3: data[3],
      O1: data[4],
      O2: data[5],
      O3: data[6],
      O4: data[7],
      O5: data[8],
      O6: data[9],
      O7: data[10],
      O8: data[11],
      O9: data[12],
      O10: data[13],
      O11: data[14],
      O12: data[15],
      O13: data[16],
      O14: data[17],
      O15: data[18],
      PSum: data[19],
      OSum: data[20],
      B: data[21],
    };
  });

  // const dataArray = ["date", "PV1", "PV2", "PV3", "O1"];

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
          <strong>M5</strong> - Dom wielorodzinny z instalacjami
          fotowoltaicznymi w Portugalii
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
          <YAxis padding={{ top: 30, bottom: 130 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="PV1" stroke="#8884d8" dot={{ r: 1 }} />
          <Line type="monotone" dataKey="PV2" stroke="#82ca9d" dot={{ r: 1 }} />
          <Line type="monotone" dataKey="PV3" stroke="#ffc658" dot={{ r: 1 }} />
          <Line
            type="monotone"
            dataKey="O1"
            name="Odbiorca1"
            stroke="#EAB07B"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O2"
            name="Odbiorca2"
            stroke="#FFE4F6"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O3"
            name="Odbiorca3"
            stroke="#F6B4D5"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O4"
            name="Odbiorca4"
            stroke="#C7FEB8"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O5"
            name="Odbiorca5"
            stroke="#1769aa"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O6"
            name="Odbiorca6"
            stroke="#ab003c"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O7"
            name="Odbiorca7"
            stroke="#ff9100"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O8"
            name="Odbiorca8"
            stroke="#b26500"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O9"
            name="Odbiorca9"
            stroke="#834bff"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O10"
            name="Odbiorca10"
            stroke="#4615b2"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O11"
            name="Odbiorca11"
            stroke="#14a37f"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O12"
            name="Odbiorca12"
            stroke="#ab003c"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O13"
            name="Odbiorca13"
            stroke="#f50057"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O14"
            name="Odbiorca14"
            stroke="#8ab200"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="O15"
            name="Odbiorca15"
            stroke="#00a0b2"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="PSum"
            name="PV Łącznie"
            stroke="#b2a300"
            dot={{ r: 1 }}
          />
          <Line
            type="monotone"
            dataKey="OSum"
            name="Odbiór Łącznie"
            stroke="#357a38"
            dot={{ r: 1 }}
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
            <strong>G1-G3</strong> – jednofazowe instalacje
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            <strong>O1-O15</strong> – poszczególni odbiorcy w budynku
            wielorodzinnym
          </Typography>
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
