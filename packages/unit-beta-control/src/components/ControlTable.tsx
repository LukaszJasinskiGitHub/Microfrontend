import * as React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

import { ParsedDataInterface } from "../App";

const columns: GridColDef[] = [
  {
    field: "id",
    headerName: "ID",
    width: 10,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "date",
    headerName: "Data",
    flex: 20,
  },
  {
    field: "price",
    headerName: "Cena [zł]",
    flex: 20,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "temperature",
    headerName: "Temp (°C)",
    flex: 20,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "load",
    headerName: "Odbiór [kW]",
    flex: 20,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generation",
    headerName: "Generacja [kW]",
    flex: 20,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setCharge",
    headerName: "Zadaj wartość mocy ładownia pojazdu [%]",
    editable: true,
    flex: 30,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
];

const ControlTable = ({ tableRows }: { tableRows: ParsedDataInterface[] }) => {
  if (!tableRows) return <div>Ładowanie..</div>;

  return (
    <div style={{ height: 550, width: "100%", overflowX: 'scroll' }}>
      <DataGrid
        rows={tableRows}
        loading={!tableRows.length}
        columns={columns}
        pageSizeOptions={[5, 10, 15, 20, 100]}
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

