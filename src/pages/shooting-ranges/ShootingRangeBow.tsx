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

export function ShootingRangeBow() {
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
        Bogenplatz und Bogenhalle
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            variant="outlined"
            sx={{ height: "100%", borderRadius: 3, overflow: "hidden" }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Bogenplatz
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Unser Bogenplatz befindet sich hinter dem Schützenhaus. Er
                bietet bis zu 6 Schützen gleichzeitig die Möglichkeit auf
                unterschiedlichen Entfernungen zu schießen. Für Anfänger, Kinder
                und Jugendliche sind 2 Scheiben im Abstand von 10 Metern
                aufgestellt. Für Wettkämpfe wird wahlweise auf 18 oder 30 Metern
                geschossen. Die am weitesten entfernte Scheibe steht auf 40
                Metern.
              </Typography>
            </CardContent>
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/bow/bow.jpg"
              alt="Bogenplatz am Tag"
              sx={{ height: 260, objectFit: "cover" }}
            />
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Seit dem Jahr 2019 kann unser Bogenplatz auch beleuchtet werden,
                wodurch ein Benutzen des Platzes auch zu später Stunde möglich
                ist. Hierzu sind im Abstand von einigen Metern Laternen
                aufgestellt, die den gesamten Platz mit Licht erfüllen.
              </Typography>
              <Card
                variant="outlined"
                sx={{ borderRadius: 2, overflow: "hidden", mb: 2 }}
              >
                <CardMedia
                  component="img"
                  image="images/pages/shooting-ranges/bow/bow-night.jpg"
                  alt="Bogenplatz in der Nacht"
                  sx={{ height: 220, objectFit: "cover" }}
                />
              </Card>
              <Typography color="text.secondary">
                Der Schlüssel für den Bogenplatz kann im Schützenhaus vom
                Wirtschaftsdienst abgeholt werden. Vor der Benutzung des Platzes
                ist die Absperrkette aufzuhängen, welche den Fußweg parallel zum
                Platz absperrt. Auf dem Bogenplatz stehen verschiedene
                Sitzgelegenheiten für Zuschauer zur Verfügung. Getränke können
                aus dem Schützenhaus mitgenommen werden.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            variant="outlined"
            sx={{ height: "100%", borderRadius: 3, overflow: "hidden" }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Bogenhalle
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Die Bogenhalle nutzt den hinteren Teil des{" "}
                <Link
                  onClick={() => nav(`/${RoutePath.ShootingRanges}/50-meter`)}
                >
                  50 Meter Standes
                </Link>
                . Sie wurde im Jahr 2017 zusätzlich zum Bogenplatz errichtet, um
                auch im Winter den Bogensport ausüben zu können. In der Halle
                kann auf 10 oder 18 Metern geschossen werden. In der Mitte des
                50 Meter Standes wird ein Sicherungsnetz aufgespannt, das
                Pfeile, die ihr Ziel verfehlen, auffängt.
              </Typography>
            </CardContent>
            <CardMedia
              component="img"
              image="images/pages/shooting-ranges/bow/bow-hall.jpg"
              alt="Bogenhalle"
              sx={{ height: { xs: 260, md: 380 }, objectFit: "cover" }}
            />
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
