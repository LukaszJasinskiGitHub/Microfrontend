import * as React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

// import { Vehicle } from '../../../interfaces';
import { createRowData } from "./utils";
// import { translations } from './translations';

const data = [
  {
    time: "01-02",
    price: "10",
    weather: "18",
    setCharge: "0",
    chargeLevel: "50",
  },
  {
    time: "02-03",
    price: "15",
    weather: "19",
    setCharge: "+10",
    chargeLevel: "60",
  },
  {
    time: "04-05",
    price: "5",
    weather: "17",
    setCharge: "+20",
    chargeLevel: "80",
  },
  {
    time: "05-06",
    price: "23",
    weather: "18",
    setCharge: "-40",
    chargeLevel: "40",
  },
  {
    time: "07-08",
    price: "22",
    weather: "14",
    setCharge: "+10",
    chargeLevel: "50",
  },
  {
    time: "08-09",
    price: "10",
    weather: "15",
    setCharge: "0",
    chargeLevel: "50",
  },
  {
    time: "09-10",
    price: "11",
    weather: "16",
    setCharge: "0",
    chargeLevel: "50",
  },
];

const columns = [
  { field: "id", headerName: "ID", width: 0 },
  { field: "time", headerName: "Godzina",  flex: 15 },
  { field: "price", headerName: "Cena",  flex: 20 },
  { field: "weather", headerName: "Pogoda", flex: 18 },
  { field: "setCharge", headerName: "Wartość", editable: true, flex: 18 },
  { field: "chargeLevel", headerName: "Poziom", editable: true, flex: 18},
];

const ControlTable = ({ vehicles, isLoading }) => {
 const [data1, setData1] = React.useState(data)

  const tableRows = React.useMemo(
    () =>
      data.map(({ time, price, weather, setCharge, chargeLevel }, index) =>
        createRowData(`${index}`, time, price, weather, setCharge, chargeLevel)
      ),
    [data]
  );

//   const handleRowEditCommit = React.useCallback(
//     (params) => {
//       console.log(params);
//         // const id = params.id;
//         // const key = params.field;
//         // const value = params.value; 
//       }, []
// );

const handleProcessRowUpdate = (newRow, oldRow) => {
  console.log(newRow, oldRow);
  let newArr = [...data1]
  newArr[id] = newRow;
  console.log(newArr);
  setData1(newArr)
}

console.log(data1);


  return (
    <div style={{ width: "100%" }}>
      <DataGrid
        // processRowUpdate={handleRowEditCommit}
        onCellModesModelChange={handleProcessRowUpdate}
        // processRowUpdate={handleProcessRowUpdate}
        onProcessRowUpdateError={(error) => console.log(error)}
        editMode="row"
        rows={tableRows}
        columns={columns}
        loading={isLoading || tableRows.length === 0}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 30 },
          },
        }}
        pageSizeOptions={[5, 10, 20, 30, 50, 100]}
        localeText={{
          // ...translations,
          MuiTablePagination: {
            labelRowsPerPage: "Pozycje na stronie",
            labelDisplayedRows: function defaultLabelDisplayedRows({
              from,
              to,
              count,
            }) {
              return `${from}–${to} z ${
                count !== -1 ? count : `więcej niż ${to}`
              }`;
            },
          },
        }}
      />
    </div>
  );
};

export default ControlTable;
