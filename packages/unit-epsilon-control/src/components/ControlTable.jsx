import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { DataGrid, GridCellModes } from "@mui/x-data-grid";

export default function ControlTable({ tableRows }) {
  const [selectedCellParams, setSelectedCellParams] = React.useState(null);
  const [cellModesModel, setCellModesModel] = React.useState({});
  const [data, setData] = React.useState();

  React.useEffect(() => {
    setData(tableRows);
  }, [tableRows]);

  function EditToolbar(props) {
    const { selectedCellParams, cellMode, cellModesModel, setCellModesModel } =
      props;

    const handleSaveOrEdit = () => {
      if (!selectedCellParams) {
        return;
      }
      const { id, field } = selectedCellParams;
      // console.log("5", selectedCellParams);
      // let newArr = [...data];
      // newArr[id] = { ...newArr[id], filed: field };
      // console.log("4", newArr);
      // setData(newArr);

      if (cellMode === "edit") {
        setCellModesModel({
          ...cellModesModel,
          [id]: {
            ...cellModesModel[id],
            [field]: { mode: GridCellModes.View },
          },
        });
      } else {
        setCellModesModel({
          ...cellModesModel,
          [id]: {
            ...cellModesModel[id],
            [field]: { mode: GridCellModes.Edit },
          },
        });
      }
    };

    const handleCancel = () => {
      if (!selectedCellParams) {
        return;
      }
      const { id, field } = selectedCellParams;
      setCellModesModel({
        ...cellModesModel,
        [id]: {
          ...cellModesModel[id],
          [field]: { mode: GridCellModes.View, ignoreModifications: true },
        },
      });
    };

    const handleMouseDown = (event) => {
      // Keep the focus in the cell
      event.preventDefault();
    };

    return (
      <Box sx={{ borderBottom: 1, borderColor: "divider", p: 1 }}>
        <Button
          onClick={handleSaveOrEdit}
          onMouseDown={handleMouseDown}
          disabled={!selectedCellParams}
          variant="outlined"
        >
          {cellMode === "edit" ? "Zapisz" : "Edytuj"}
        </Button>
        <Button
          onClick={handleCancel}
          onMouseDown={handleMouseDown}
          disabled={cellMode === "view"}
          variant="outlined"
          sx={{ ml: 1 }}
        >
          Anuluj
        </Button>
      </Box>
    );
  }

  const handleCellFocus = React.useCallback((event) => {
    const row = event.currentTarget.parentElement;
    const id = row.dataset.id;
    const field = event.currentTarget.dataset.field;
    setSelectedCellParams({ id, field });
  }, []);

  const cellMode = React.useMemo(() => {
    if (!selectedCellParams) {
      return "view";
    }
    const { id, field } = selectedCellParams;
    return cellModesModel[id]?.[field]?.mode || "view";
  }, [cellModesModel, selectedCellParams]);

  const handleCellKeyDown = React.useCallback(
    (params, event) => {
      if (cellMode === "edit") {
        // Prevents calling event.preventDefault() if Tab is pressed on a cell in edit mode
        event.defaultMuiPrevented = true;
      }
    },
    [cellMode]
  );

  const handleCellEditStop = (params, event) => {
    const { id, row } = params;
    console.log(params);
    let newArr = [...data];
    console.log("4", newArr);
    newArr[id - 1] = row;
    console.log(row);
    if (!!row.setChargeB) {
      newArr[id].chargeLevelB = newArr[id - 1].chargeLevelB + row.setChargeB;
    }
    if (!!row.setChargeW) {
      newArr[id].chargeLevelW = newArr[id - 1].chargeLevelW + row.setChargeW;
    }
    setData(newArr);
    // TODO: dodać check if more than 100%
    // event.defaultMuiPrevented = true;
  };
  if (!data) return <div>loading..</div>;

  return (
    <div style={{ height: 550, width: "100%" }}>
      <DataGrid
        rows={data}
        loading={!data.length}
        columns={columns}
        onCellKeyDown={handleCellKeyDown}
        cellModesModel={cellModesModel}
        onCellEditStop={handleCellEditStop}
        onCellE
        onCellModesModelChange={(model) => setCellModesModel(model)}
        slots={{
          toolbar: EditToolbar,
        }}
        slotProps={{
          toolbar: {
            cellMode,
            selectedCellParams,
            setSelectedCellParams,
            cellModesModel,
            setCellModesModel,
          },
          cell: {
            onFocus: handleCellFocus,
          },
        }}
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
        pageSizeOptions={[5, 10, 15, 20]}
      />
    </div>
  );
}

const columns = [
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
    headerName: "Generacja [kW]",
    flex: 15,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "generationW",
    headerName: "Generacja [kW]",
    flex: 20,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeB",
    headerName: "Zadaj moc zasobnik bateryjny",
    editable: true,
    flex: 28,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevelB",
    headerName: "SOC zasobnik bateryjny",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "setChargeW",
    headerName: "Zadaj moc zasobnik wodorowy",
    editable: true,
    flex: 28,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
  {
    field: "chargeLevelW",
    headerName: "SOC zasobnik wodorowy",
    flex: 25,
    type: "number",
    headerAlign: "center",
    align: "center",
  },
];

const rows = [
  {
    id: 1,
    time: "01:00-02:00",
    price: "10",
    weather: "18",
    setCharge: 0,
    chargeLevel: 20,
  },
  {
    id: 2,
    time: "02:00-03:00",
    price: "15",
    weather: "19",
    setCharge: 0,
    chargeLevel: 0,
  },
  {
    id: 3,
    time: "04:00-05:00",
    price: "5",
    weather: "17",
    setCharge: 0,
    chargeLevel: 0,
  },
  {
    id: 4,
    time: "05:00-06:00",
    price: "23",
    weather: "18",
    setCharge: 0,
    chargeLevel: 0,
  },
  {
    id: 5,
    time: "07:00-08:00",
    price: "22",
    weather: "14",
    setCharge: 0,
    chargeLevel: 0,
  },
  {
    id: 6,
    time: "08:00-09:00",
    price: "10",
    weather: "15",
    setCharge: 0,
    chargeLevel: 0,
  },
  {
    id: 7,
    time: "09:00-10:00",
    price: "11",
    weather: "16",
    setCharge: 0,
    chargeLevel: 0,
  },
];
// const rows = [
//   {
//     id: 1,
//     time: "01:00-02:00",
//     price: "10",
//     weather: "18",
//     setCharge: "0",
//     chargeLevel: "50",
//   },
//   {
//     id: 2,
//     time: "02:00-03:00",
//     price: "15",
//     weather: "19",
//     setCharge: "+10",
//     chargeLevel: "60",
//   },
//   {
//     id: 3,
//     time: "04:00-05:00",
//     price: "5",
//     weather: "17",
//     setCharge: "+20",
//     chargeLevel: "80",
//   },
//   {
//     id: 4,
//     time: "05:00-06:00",
//     price: "23",
//     weather: "18",
//     setCharge: "-40",
//     chargeLevel: "40",
//   },
//   {
//     id: 5,
//     time: "07:00-08:00",
//     price: "22",
//     weather: "14",
//     setCharge: "+10",
//     chargeLevel: "50",
//   },
//   {
//     id: 6,
//     time: "08:00-09:00",
//     price: "10",
//     weather: "15",
//     setCharge: "0",
//     chargeLevel: "50",
//   },
//   {
//     id: 7,
//     time: "09:00-10:00",
//     price: "11",
//     weather: "16",
//     setCharge: "0",
//     chargeLevel: "50",
//   },
// ];
