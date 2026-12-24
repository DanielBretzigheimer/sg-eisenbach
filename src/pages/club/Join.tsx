import {
  Alert,
  AlertTitle,
  Box,
  Card,
  CardContent,
  Grid,
  Link,
  Typography,
} from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { RoutePath } from "../../RoutePath"
import { useNavigate } from "react-router-dom"

export function Join() {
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
        Aufnahme
      </Typography>

      <Alert
        severity="info"
        variant="outlined"
        sx={{ borderRadius: 3, mb: 3, alignItems: "center" }}
      >
        <AlertTitle>Wichtiger Hinweis</AlertTitle>
        Der Mitgliedsbeitrag erhöht sich <strong>ab 2027</strong>. Die
        Abrechnung erfolgt im November 2026. Von den neuen Beiträgen werden 5 €
        direkt für die Jugendarbeit verwendet.
        <Link
          component="button"
          type="button"
          onClick={() => nav(`/${RoutePath.Club}/membership-fee-increase`)}
          sx={{ display: "block", mt: 1 }}
        >
          Weitere Informationen zur Beitragserhöhung
        </Link>
      </Alert>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Mitgliedsbeiträge (jährlich)
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Ab 2027:
              </Typography>
              <Box component="ul" sx={{ pl: 2.5 }}>
                <li>
                  <Typography>
                    Schüler/Jugendliche (0 - 17 Jahre) 15,- €
                  </Typography>
                </li>
                <li>
                  <Typography>Junioren (18 - 20 Jahre) 20,- €</Typography>
                </li>
                <li>
                  <Typography>Erwachsene (ab 21 Jahren) 50,- €</Typography>
                </li>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Aufnahmeantrag
              </Typography>
              <Typography color="text.secondary">
                Der Antrag kann im Schützenhaus abgeholt werden oder alternativ{" "}
                <Link href="https://drive.google.com/file/d/1ZpDfFSnyYtRlmFLJ9k5pNOjTsMS9FZom/view">
                  hier
                </Link>{" "}
                heruntergeladen werden. Nach dem Ausfüllen kann der Antrag im
                Schützenhaus abgegeben werden.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
