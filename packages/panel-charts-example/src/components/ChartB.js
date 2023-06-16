import React from "react";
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

import { data } from "./data";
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
    <>
      <BarChart
        width={500}
        height={300}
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
        <ReferenceLine y={0} stroke="#000" />
        <Bar dataKey="pv" fill="#8884d8" />
        <Bar dataKey="uv" fill="#82ca9d" />
        <Bar dataKey="amt" fill="#ffc658" />
      </BarChart>
      <LineChart
        width={500}
        height={300}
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
    </>
  );
}
