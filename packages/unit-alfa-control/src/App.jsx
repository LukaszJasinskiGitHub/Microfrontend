import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ControlTable from "./components/ControlTable"

export default () => {
  const [counter, setCounter] = React.useState(2);
  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{ width: 800 }}
    >
      <ControlTable />
    </Box>
  );
};
{/* <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT5N9_ZJh5JlElRbOPG1bZqSLyWwUnrDqYbF5__Ae1wZ70gTcxHCrf2m99I2niR-5TsC8vJUJxCcfOiH5_gkuHyMNUTfDFq3K6r5S-XAg5opjUB9E8DEO67vA&usqp=CAE"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Zasobnik Alfa
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontStyle: "italic", color: 'green' }}
        >
          Dostępne akcje żeby zmienić pobór mocy z sieci
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: "bold", mt: 2 }}
        >
          Ilość podłączonych modułów: {counter}
        </Typography>
      </CardContent>
      <CardActions sx={{ pt: 0 }}>
        <Button size="small" onClick={() => setCounter(counter + 1)}>
          Dodaj
        </Button>
        <Button size="small" onClick={() => setCounter(counter - 1)}>
          Usuń
        </Button>
      </CardActions>
    </Card> */}