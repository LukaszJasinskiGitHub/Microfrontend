import * as React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

import { ParsedDataInterface } from "../App";

const columns: GridColDef[] = [
  {
    field: "id",
    headerName: "ID",
    width: 0,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "date",
    headerName: "Data",
    flex: 15,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "price",
    headerName: "Cena [zł]",
    flex: 13,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "temperature",
    headerName: "Temp (°C)",
    flex: 13,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "load",
    headerName: "Odbiór [kW]",
    flex: 15,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generationPV",
    headerName: "Generacja PV [kW]",
    flex: 15,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generationW",
    headerName: "Generacja Wiatr [kW]",
    flex: 15,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevelB",
    headerName: "SOC zasobnik bateryjny [%]",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeB",
    headerName: "Zadaj moc magazyn bateryjny [%]",
    editable: true,
    flex: 28,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevelW",
    headerName: "SOC magazyn wodorowy [%]",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeW",
    headerName: "Zadaj moc magazyn wodorowy [%]",
    editable: true,
    flex: 28,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
];


const ControlTable = ({ tableRows }: { tableRows: ParsedDataInterface[] }) => {
  if (!tableRows) return <div>Ładowanie..</div>;

  return (
    <div style={{ height: 550, width: "100%", overflowX: 'scroll', }}>
      <DataGrid
        rows={tableRows}
        columns={columns}
        sx={{ minWidth: 1600 }}
        loading={!tableRows.length}
        pageSizeOptions={[5, 10, 15, 20]}
        columnVisibilityModel={{ id: false }}
        localeText={{
          MuiTablePagination: {
            labelRowsPerPage: "Pozycje na stronie",
            labelDisplayedRows: function defaultLabelDisplayedRows({ from, to, count, }) {
              return `${from}–${to} z ${count !== -1 ? count : `więcej niż ${to}`}`;
            },
          },
        }}
      />
    </div>
  );
}
export default ControlTable;
