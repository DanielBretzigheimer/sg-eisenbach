import { useNavigate } from "react-router-dom"
import { Box, Card, CardContent, Grid, Link, Typography } from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { RoutePath } from "../../RoutePath"

export function PrizeAndKingShooting() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Link
        component="button"
        type="button"
        onClick={() => nav(`/${RoutePath.Club}`)}
        underline="hover"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2 }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Zurück zum Verein
      </Link>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Preisschießen und Königsschießen
      </Typography>
      <Grid container spacing={3}>
        {[
          {
            title: "Preisschießen",
            text: [
              "Unser Preisschießen findet Ende jeden Jahres statt. Dabei wird in den Disziplinen Luftgewehr, Luftpistole, Sportpistole und Bogen um den besten Teiler bzw. Abstand zum Mittelpunkt der Scheibe geschossen.",
              "Für die besten Schützen gibt es an unserer Königsfeier verschiedene Preise zur Auswahl. Die Preise können während der Zeit des Preisschießens im Schützenhaus angesehen werden. Die Verteilung findet auf der Königsfeier nach Ende des Preisschießens statt.",
              "Zusätzlich wird während des Preisschießens auch unser Wanderpokal ausgeschossen. Hierzu erhält jeder Schütze in der Einlage fünf Schuss, von denen später einer ausgewürfelt und ausgewertet wird.",
            ],
          },
          {
            title: "Königsschießen",
            text: [
              "Das Königsschießen findet eine Woche vor unserer Königsfeier statt. Hierbei sind alle Mitglieder herzlich eingeladen beim traditionellen Schuss auf den Adler teilzunehmen.",
              "Zu Beginn wird die Reihenfolge der Schützen ausgelost und anschließend hat jeder Schütze einen Schuss, um zu versuchen den Adler zu Fall zu bringen.",
              "Für unsere Jugend gibt es immer ein separates Motiv wie z.B. einen Drachen. Die Proklamation des Schützenkönigs findet eine Woche später auf der Königsfeier statt.",
            ],
          },
          {
            title: "Königsfeier",
            text: [
              "Auf der Königsfeier findet die Proklamation des Schützenkönigs und seiner beiden Ritter statt.",
              "Zusätzlich erfolgt hier im Laufe des Abends die Verteilung der Preise aus dem Preisschießen und die Vergabe des Wanderpokals.",
            ],
          },
        ].map((section) => (
          <Grid
            key={section.title}
            size={{ xs: 12, md: section.title === "Königsfeier" ? 12 : 6 }}
          >
            <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography
                  component="h2"
                  variant="h5"
                  sx={{ fontWeight: 700, mb: 2 }}
                >
                  {section.title}
                </Typography>
                {section.text.map((text) => (
                  <Typography
                    key={text}
                    color="text.secondary"
                    sx={{ mb: 1.5 }}
                  >
                    {text}
                  </Typography>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
