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

export function ShootingRange25Meter() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Link
        component="button"
        type="button"
        onClick={() => nav(`/${RoutePath.ShootingRanges}`)}
        underline="hover"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2 }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Alle Schießstände
      </Link>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        25 Meter Stand
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Unser 25 Meter Stand befindet sich hinter unserem 10 Meter
                Stand. Er ist über einen separaten Eingang zugänglich. Der Stand
                kann zum Schießen von Sportpistolen, Vorderlader Pistolen und
                gebraucht Pistolen genutzt werden.
              </Typography>
              <Typography color="text.secondary">
                Zusätzlich zu den normalen Scheiben befinden sich auf diesem
                Stand auch Duell Scheiben. Hierbei ist die Zielscheibe nur für
                eine zuvor gewählte Zeit dem Schützen zugewandt und wird
                automatisch gedreht.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/25-meter/range.jpg"
              alt="25 Meter Stand"
              sx={{ height: { xs: 260, md: 360 }, objectFit: "cover" }}
            />
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, p: 2 }}>
        <Box sx={{ maxWidth: 400, mx: "auto" }}>
          <Link href="https://openresa.com/club/sge">
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/25-meter/range-booking.svg"
              alt="25 Meter Stand buchen"
              sx={{ height: 90, objectFit: "contain" }}
            />
          </Link>
        </Box>
      </Card>

      <Card
        variant="outlined"
        sx={{ borderRadius: 3, overflow: "hidden", p: 2 }}
      >
        <Typography component="h2" variant="h5" sx={{ fontWeight: 700, p: 1 }}>
          Standplan
        </Typography>
        <CardMedia
          component="img"
          image="images/pages/shooting-ranges/25-meter/occupancy-plan.png"
          alt="Standplan 25 Meter"
          sx={{ height: "auto", objectFit: "contain" }}
        />
      </Card>
    </Box>
  )
}
