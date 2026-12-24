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

export function ShootingRange50Meter() {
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
        50 Meter Stand
      </Typography>
      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography color="text.secondary">
            Unser 50 Meter Stand wird gleich zu mehreren Zwecken genutzt. Die
            ersten 10 Meter können als Luftgewehr und Luftpistolen Stand genutzt
            werden. Dahinter befindet sich ein Tor, dass wenn es geöffnet ist
            die restlichen 40 Meter zum Vorschein bringt. Die dazwischen
            befindlichen Stände können über ein selbst entwickeltes System
            angehoben und aus dem Sichtfeld entfernt werden. Der Stand kann nun
            zum schießen von KK-Gewehren genutzt werden.
          </Typography>
        </CardContent>
      </Card>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
          ["Geschlossen", "closed.jpg"],
          ["Offen", "open.jpg"],
        ].map(([label, file]) => (
          <Grid key={label} size={{ xs: 12, md: 6 }}>
            <Card
              variant="outlined"
              sx={{ borderRadius: 3, overflow: "hidden" }}
            >
              <CardMedia
                component="img"
                image={`images/pages/shooting-ranges/50-meter/${file}`}
                alt={label}
                sx={{ height: { xs: 260, md: 360 }, objectFit: "cover" }}
              />
              <CardContent sx={{ py: 2 }}>
                <Typography sx={{ fontWeight: 700 }}>{label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography color="text.secondary">
                Ebenfalls bietet der Stand zusätzlich zum stehend Schießen auch
                die Möglichkeit sitzend oder liegend zu schießen. Hierfür
                befindet sich im vorderen Bereich eine ausklappbare Liegefläche.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            variant="outlined"
            sx={{ height: "100%", borderRadius: 3, overflow: "hidden" }}
          >
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/50-meter/bow-hall.jpg"
              alt="Bogenhalle"
              sx={{ height: 220, objectFit: "cover" }}
            />
            <CardContent sx={{ p: 3 }}>
              <Typography color="text.secondary" sx={{ mb: 1 }}>
                Die letzten 20 Meter können zusätzlich als{" "}
                <Link onClick={() => nav(`/${RoutePath.ShootingRanges}/bow`)}>
                  Bogenhalle
                </Link>{" "}
                genutzt werden.
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>Bogenhalle</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
