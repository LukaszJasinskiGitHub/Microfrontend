import React, { useEffect, useState } from "react";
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
    flex: 25,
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
    flex: 22,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevel",
    headerName: "SOC [%]",
    flex: 18,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setCharge",
    headerName: "Zadaj wartość [%]",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
    editable: true,
  },
];

const ControlTable = ({ tableRows }: { tableRows: ParsedDataInterface[] }) => {
  if (!tableRows) return <div>Ładowanie..</div>;

  return (
    <div style={{ height: 550, width: "100%", overflowX: 'scroll', }}>
      <DataGrid
        sx={{ minWidth: 1400 }}
        rows={tableRows}
        columns={columns}
        loading={!tableRows.length}
        disableRowSelectionOnClick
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
