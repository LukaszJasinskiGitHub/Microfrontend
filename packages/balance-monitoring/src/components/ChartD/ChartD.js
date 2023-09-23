import React from "react";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Papa from "papaparse";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

import { data } from "./dataChartD";

export default function ChartD() {
  const [parsedData, setParsedData] = React.useState([]);

  React.useEffect(() => {
    Papa.parse(data, {
      complete: function (results) {
        setParsedData(results.data);
      },
    });
  }, []);

  const correctData = parsedData.map((data, index) => {
    return {
      date: `${index}`,
      Gsum: data[0],
      Osum: data[1],
      Zsum: data[2],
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
          <strong>Bilans</strong>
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
          <YAxis padding={{ top: 10, bottom: 20 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="Osum"
            stroke="#8884d8"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="Gsum"
            stroke="#82ca9d"
            dot={{ r: 1 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="Zsum"
            stroke="#ffc658"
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
            Bilans <strong>Bsum</strong>: -4000 MW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Generacja <strong>Gsum</strong>: 16000 MW
          </Typography>
          <Typography sx={{ pb: 1, fontSize: 18 }}>
            Odbiór <strong>Osum</strong>: 20000 MW
          </Typography>
          <Typography sx={{ fontSize: 18 }}>
            Zasobnik <strong>Zsum</strong>: 80 %
          </Typography>
          {/* <Typography sx={{ fontSize: 18 }}>
            Cena <strong>11:00-12:00</strong>: 123 zł
          </Typography> */}
        </Stack>
      </Typography>
    </Box>
  );
}
