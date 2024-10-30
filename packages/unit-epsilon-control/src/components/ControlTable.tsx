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
    field: "generationPV1",
    headerName: "PV1",
    flex: 10,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generationPV2",
    headerName: "PV2",
    flex: 10,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generationPV3",
    headerName: "PV3",
    flex: 10,
    headerAlign: "center",
    align: "center",
  }, {
    field: "chargeLevelB1",
    headerName: "SOC Magazyn Bateryjny 1 [%]",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeB1",
    headerName: "Zadaj moc magazyn bateryjny 1 [%]",
    editable: true,
    flex: 28,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevelB2",
    headerName: "SOC Magazyn Bateryjny 2 [%]",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeB2",
    headerName: "Zadaj moc magazyn bateryjny 2 [%]",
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
    <div style={{ height: 550, width: "100%", overflowX: 'scroll' }}>
      <DataGrid
        sx={{ minWidth: 1800 }}
        rows={tableRows}
        loading={!tableRows.length}
        columns={columns}
        columnVisibilityModel={{ id: false }}
        localeText={{
          MuiTablePagination: {
            labelRowsPerPage: "Pozycje na stronie",
            labelDisplayedRows: function defaultLabelDisplayedRows({ from, to, count, }) {
              return `${from}–${to} z ${count !== -1 ? count : `więcej niż ${to}`}`;
            },
          },
        }}
        pageSizeOptions={[5, 10, 15, 20]}
      />
    </div>
  );
}

export default ControlTable;
