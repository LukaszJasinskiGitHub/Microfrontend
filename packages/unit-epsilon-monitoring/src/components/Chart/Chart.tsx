import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import { Box, Stack, Typography } from "@mui/material";
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, } from "recharts";

import { dataChart } from "./dataChart";

export interface ParsedDataInterface {
  date: string;
  load: string | number;
  generationPV1: string | number;
  generationPV2: string | number;
  generationPV3: string | number;
  setCharge1: string | number;
  setCharge2: string | number;
  chargeLevel1: string | number;
  chargeLevel2: string | number;
  balance: string | number;
}

enum ParsedDataKeys {
  DATE = "date",
  LOAD = "load",
  GENERATION_PV1 = "generationPV1",
  GENERATION_PV2 = "generationPV2",
  GENERATION_PV3 = "generationPV3",
  SET_CHARGE1 = "setCharge1",
  SET_CHARGE2 = "setCharge2",
  CHARGE_LEVEL1 = "chargeLevel1",
  CHARGE_LEVEL2 = "chargeLevel2",
  BALANCE = "balance"
}


export default function ChartC() {
  const [parsedData, setParsedData] = useState<ParsedDataInterface[]>([]);

  useEffect(() => {
    Papa.parse(dataChart, {
      complete: function (results) {
        const transformedData = results.data.filter(item => item[0] !== '').map(item => ({
          // filtruje elementy, których pierwszy element to ''
          date: item[0],
          load: Number(item[1]),
          generationPV1: Number(item[2]),
          generationPV2: Number(item[3]),
          generationPV3: Number(item[4]),
          setCharge1: Number(item[5]),
          setCharge2: Number(item[6]),
          chargeLevel1: Number(item[7]),
          chargeLevel2: Number(item[8]),
          balance: Number(item[9]),
        }));

        setParsedData(transformedData);
      },
    });
  }, []);

  const dotProps = { r: 1 };
  const activeDotProps = { r: 6 };
  const lineType = "monotone";

  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{
        width: 800,
        height: 700,
        border: "1px solid gray",
        p: 2, mb: 2, mr: 2,
        boxShadow: "0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)",
      }}
    >
      <Stack component="section" flexDirection="column" justifyContent="center" alignItems="center" sx={{ mb: 3, p: 0 }}>
        <Typography variant="h4" component="h2" sx={{ pb: 2, textTransform: "uppercase", textAlign: "center" }}>
          <strong>M3</strong> - Mikrosieć „Robert Mondavi Institute's” w Stanach Zjednoczonych
        </Typography>

        <LineChart width={780} height={400} data={parsedData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={ParsedDataKeys.DATE} />
          <YAxis domain={['dataMin', 'auto']} padding={{ top: 10, bottom: 0 }} allowDataOverflow={false} />
          <Tooltip />
          <Legend />

          <Line
            dataKey={ParsedDataKeys.LOAD}
            name="Odbiór"
            stroke="#1769aa"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.GENERATION_PV1}
            name="PV1"
            stroke="#8884d8"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.GENERATION_PV2}
            name="PV2"
            stroke="#82ca9d"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.GENERATION_PV3}
            name="PV2"
            stroke="#ffc658"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.SET_CHARGE1}
            name="Zadane magazyn bateryjny 1"
            stroke="#EAB07B"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.SET_CHARGE2}
            name="Zadane magazyn bateryjny 2"
            stroke="#4615b2"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.CHARGE_LEVEL1}
            name="Magazyn Bateryjny 1"
            stroke="#00a0b2"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.CHARGE_LEVEL2}
            name="Magazyn Bateryjny 2"
            stroke="#b6a0b2"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
          />

          <Line
            dataKey={ParsedDataKeys.BALANCE}
            name="Bilans"
            stroke="#f50057"
            type={lineType}
            dot={dotProps}
            activeDot={activeDotProps}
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
