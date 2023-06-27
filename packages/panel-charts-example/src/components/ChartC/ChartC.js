import React from "react";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

import { data } from "./dataChartC";
import Papa from "papaparse";

export default function App() {
  const [parsedData, setParsedData] = React.useState([]);

  React.useEffect(() => {
    Papa.parse(data, {
      complete: function (results) {
        setParsedData(results.data);
      },
    });
  }, []);

  console.log(parsedData);

  const correctData = parsedData.map((data, index) => {
    return {
      name: `nr.${index}`,
      uv: data[0],
      pv: data[1],
      amt: data[2],
    };
  });

  console.log(correctData);

  return (
    <Stack
      component="section"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      sx={{ mb: 8, p: 0 }}
    >
      <Typography
        variant="h4"
        component="h2"
        sx={{ pb: 2, textTransform: "uppercase" }}
      >
        Unit Gamma
      </Typography>
      <LineChart
        width={1200}
        height={600}
        data={correctData}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="pv"
          stroke="#8884d8"
          activeDot={{ r: 8 }}
        />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <Line type="monotone" dataKey="amt" stroke="#ffc658" />
      </LineChart>
    </Stack>
  );
}
