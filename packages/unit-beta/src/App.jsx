import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default () => {
  const [counter, setCounter] = React.useState(5);
  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQM6xQ3u0g18kMu0HC6Csu9At9C5cTqC2ujzPMD888ekWqaJ63uLphvs8273LbmnWP_0NRy3A5VF56aGLVwCS8lSMF9v8_EE2mBRqre4H6czlsJv06GpAA4&usqp=CAE"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Zasobnik Beta
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{fontStyle: 'italic', color: 'red'}}>
          Brak możliwości redukcji poboru mocy z sieci
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: "bold", mt: 2 }}
        >
          Ilość podłączonych modułów: {counter}
        </Typography>
      </CardContent>
      <CardActions sx={{pt: 0}}>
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
