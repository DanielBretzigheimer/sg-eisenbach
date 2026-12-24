import { useNavigate } from "react-router-dom"
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Link,
  Typography,
} from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { RoutePath } from "../../RoutePath"

export function ShootingRange10Meter() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Link
        component="button"
        type="button"
        onClick={() => nav(`/${RoutePath.ShootingRanges}`)}
        underline="hover"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          mb: 2,
        }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Alle Schießstände
      </Link>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        10 Meter Stand
      </Typography>

      <Card
        variant="outlined"
        sx={{ borderRadius: 3, overflow: "hidden", mb: 3 }}
      >
        <CardMedia
          component="img"
          image="images/pages/shooting-ranges/10-meter/range-view.jpg"
          alt="10 Meter Stand"
          sx={{ height: { xs: 260, md: 420 }, objectFit: "cover" }}
        />
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography color="text.secondary">
            Unser 10 Meter Stand besteht aus zwei sich nebeneinander
            befindlichen Räumen. Im ersten Raum befinden sich die Stände eins
            bis vier. Über ein Tor hinter den 10 Meter Ständen lässt sich der
            Stand öffnen und wird somit zum{" "}
            <Link onClick={() => nav(`/${RoutePath.ShootingRanges}/50-meter`)}>
              50 Meter
            </Link>{" "}
            Stand. Im zweiten Raum befinden sich die restlichen 10 Stände. Somit
            stehen insgesamt 14 Stände für Luftgewehr und Luftpistole zur
            Verfügung.
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Card
            variant="outlined"
            sx={{ height: "100%", borderRadius: 3, overflow: "hidden" }}
          >
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/10-meter/range-count.jpg"
              alt="Elektronische Schießstände"
              sx={{ height: 220, objectFit: "cover" }}
            />
            <CardContent sx={{ p: 3 }}>
              <Typography
                component="h2"
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 700 }}
              >
                Elektronische Schießstände
              </Typography>
              <Typography gutterBottom color="text.secondary">
                Die Schießstände sind von DISAG und werden über einen Touch
                Bildschirm gesteuert, der bei jedem Stand verfügbar ist.
              </Typography>
              <Typography color="text.secondary">
                Jeder Stand besitzt die Möglichkeit zwischen Luftgewehr und
                Luftpistole zu wechseln.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Card
            variant="outlined"
            sx={{ height: "100%", borderRadius: 3, overflow: "hidden" }}
          >
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/10-meter/touch-score.jpg"
              alt="DISAG Touch Score"
              sx={{ height: 220, objectFit: "cover" }}
            />
            <CardContent sx={{ p: 3 }}>
              <Typography
                component="h2"
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 700 }}
              >
                DISAG Touch Score
              </Typography>
              <Typography gutterBottom color="text.secondary">
                Für den Trainingsbetrieb kann selbst die Sportart und die Anzahl
                an Schüssen ausgewählt werden.
              </Typography>
              <Typography color="text.secondary">
                Bei Wettkämpfen wird über einen zentralen Computer der Stand mit
                der entsprechenden Disziplin eingerichtet.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
