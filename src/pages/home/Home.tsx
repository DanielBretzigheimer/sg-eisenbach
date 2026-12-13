import { useNavigate } from "react-router-dom"
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material"
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined"
import { ImageCarousel } from "../../controls/ImageCarousel"
import { RoutePath } from "../../RoutePath"
import { RecentEvents } from "./RecentEvents"
import { HomeAlert } from "./HomeAlert"

export function Home() {
  const navigate = useNavigate()

  return (
    <Box>
      <HomeAlert
        title="Beitragserhöhung ab 2027"
        content="An der letzten Jahreshauptversammlung wurde einstimmig beschlossen, den Mitgliedsbeitrag zu erhöhen. Der Mitgliedsbeitrag erhöht sich ab 2027 auf 50 €. Die Jugend ist von der Erhöhung ausgenommen."
        action={{
          text: "Details",
          target: `/${RoutePath.Club}/membership-fee-increase`,
        }}
      />
      <Grid container spacing={3} sx={{ my: { xs: 2, md: 3 } }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            variant="outlined"
            sx={{
              height: "100%",
              borderRadius: 3,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h1"
                variant="h3"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Herzlich willkommen
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, mb: 2, color: "text.primary" }}
              >
                Schützengesellschaft Eisenbach 1958 e.V.
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Wir freuen uns, dass Sie den Weg zu uns gefunden haben und laden
                Sie herzlich ein, sich über unseren Verein und unser
                vielfältiges Angebot zu informieren. Bei uns finden Sie nicht
                nur ein anspruchsvolles sportliches Programm, sondern auch eine
                lebendige Gemeinschaft, die das Schießen als Hobby und
                Leidenschaft teilt.
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                Auf unserer Website finden Sie auch Informationen zu kommenden{" "}
                <Link onClick={() => navigate(`/${RoutePath.Events}`)}>
                  Veranstaltungen
                </Link>
                . Außerdem bieten wir auch die Möglichkeit, bei uns ein{" "}
                <Link
                  onClick={() =>
                    navigate(`/${RoutePath.Contact}/trial-shooting`)
                  }
                >
                  Schnuppertraining
                </Link>{" "}
                zu absolvieren und die Faszination des Schießsports selbst zu
                erleben. Interessierte können sich über die{" "}
                <Link onClick={() => navigate(`/${RoutePath.Contact}`)}>
                  Kontaktmöglichkeiten
                </Link>{" "}
                mit uns in Verbindung setzen. Wir stehen Ihnen gerne für Fragen
                zur Verfügung!
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardOutlinedIcon />}
                  onClick={() => navigate(`/${RoutePath.Events}`)}
                >
                  Veranstaltungen
                </Button>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardOutlinedIcon />}
                  onClick={() =>
                    navigate(`/${RoutePath.Contact}/trial-shooting`)
                  }
                >
                  Schnuppertraining
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            variant="outlined"
            sx={{
              height: "100%",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <CardMedia
              component="img"
              image="images/pages/home/cover.jpg"
              alt="Schützenhaus"
              sx={{
                height: "100%",
                minHeight: { xs: 280, md: 520 },
                objectFit: "cover",
              }}
            />
          </Card>
        </Grid>
      </Grid>

      <RecentEvents />

      <Box sx={{ mt: { xs: 2, md: 3 } }}>
        <Typography
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700, mb: 2.5 }}
        >
          Eindrücke vom Schützenhaus
        </Typography>
        <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
          <ImageCarousel
            images={[
              {
                src: "images/pages/home/cover.jpg",
                caption: "Schützenhaus",
              },
              {
                src: "images/pages/home/outside.jpg",
                caption: "Außensitzbereich neben dem Schützenhaus",
              },
              {
                src: "images/pages/home/views.jpg",
                caption: "Aussicht vom Schützenhaus",
              },
            ]}
          />
        </Card>
      </Box>
    </Box>
  )
}
