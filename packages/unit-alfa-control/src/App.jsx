import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ControlTable from "./components/ControlTable";

export default () => {
  const [counter, setCounter] = React.useState(2);
  return (
    <Box
      component="section"
      flexDirection="column"
      sx={{ width: 800, border: '1px solid gray', p: 2, boxShadow: '0px 3px 1px -2px rgb(0 0 0 / 20%), 0px 2px 2px 0px rgb(0 0 0 / 14%), 0px 1px 5px 0px rgb(0 0 0 / 12%)' }}
    >
      <Typography gutterBottom variant="h2" component="div" sx={{mt: 2, fontSize: 30}}>
        Zasobnik <strong>M1</strong>
      </Typography>
      <Typography gutterBottom variant="h2" component="div" sx={{mt: 1, mb:3, fontSize: 16}}>
        Wartość wyjściowa naładowania <strong>50%</strong>
      </Typography>
      <ControlTable />
      {/* <Box sx={{ width: 800,height: 150 }}    /> */}
    </Box>
  );
};
{
  /* <Card sx={{ maxWidth: 345, m: 2 }}>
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
    </Card> */
}
