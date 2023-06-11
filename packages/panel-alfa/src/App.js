import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default () => {
  const [counter, setCounter] = React.useState(0);
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://hymon.pl/wp-content/uploads/2022/02/ile-energii-produkuje-panel-fotowoltaiczny.jpg"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Panel Alfa
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Najpopularniejszą metodą produkcji energii elektrycznej ze słońca
          stanowią obecnie panele fotowoltaiczne. Wartość wyprodukowanej przez
          nie energii jest dość trudna do oszacowania, jednak możliwa.
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: "bold", mt: 1 }}
        >
          Ilość podłączonych modułów: {counter}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => setCounter(counter + 1)}>
          Dodaj
        </Button>
        <Button size="small" onClick={() => setCounter(counter - 1)}>
          Usuń
        </Button>
      </CardActions>
    </Card>
  );
};
