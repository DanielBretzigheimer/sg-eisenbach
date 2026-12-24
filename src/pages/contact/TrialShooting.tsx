import { useNavigate } from "react-router-dom"
import {
  Box,
  Card,
  CardContent,
  Grid,
  Link,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { RoutePath } from "../../RoutePath"

export function TrailShooting() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Link
        component="button"
        type="button"
        onClick={() => nav(`/${RoutePath.Contact}`)}
        underline="hover"
        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2 }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Alle Kontaktinfos
      </Link>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Schnuppertraining
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography gutterBottom>
                „Ziel des Sportschießens ist es, mit seinem Sportgerät die Mitte
                der Schießscheibe, durch Einklang von Körper und Geist, zu
                treffen.“
              </Typography>
              <Typography gutterBottom>
                Dieses erfordert viel Disziplin, Übung und Training, sowohl
                körperlich als auch mental.
              </Typography>
              <Typography gutterBottom>
                Ein unverbindliches Schnuppertraining ist jederzeit nach kurzer
                Terminabsprache zu unseren Öffnungs- und Trainingszeiten
                möglich. Wir führen euch gerne über unsere Anlage, welche
                folgende Möglichkeiten bietet, um die{" "}
                <b>Faszination dieser olympischen Sportart</b> selbst zu
                erfahren:
              </Typography>
              <ul>
                <li>
                  14 elektronische Stände (10 Meter) für Druckluftwaffen
                  (Luftgewehr, Luftpistole).
                </li>
                <li>
                  1 elektronischer Stand (10 Meter) für
                  Licht-/Laserpunktschießen (Gewehr).
                </li>
                <li>
                  4 elektronische Stände (50 Meter) für Kleinkalibergewehre.
                </li>
                <li>
                  5 Stände (25 Meter) für Klein- und Großkaliberpistolen mit
                  einer Duellanlage.
                </li>
                <li>
                  Bogenplatz (10 bis 40 Meter) inkl. Flutlicht, im Winter in
                  unserer Bogenhalle.
                </li>
              </ul>
              <Typography gutterBottom>
                Eine Einweisung in die Sicherheitsvorschriften und das gewählte
                Sportgerät gehört natürlich dazu.
              </Typography>
              <Typography>
                Die Schützengesellschaft Eisenbach 1958 e.V. verfügt über eine
                vielfältige Auswahl an Vereinswaffen für alle angebotenen
                Disziplinen, um Gastschützen, Anfängern und Interessenten den
                Schießsport unter fachkundiger Anleitung näherbringen zu können.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ fontWeight: 700, mb: 2 }}
              >
                Altersgrenzen und Regeln
              </Typography>
              <ul>
                <li>
                  Lichtpunktgewehr kann bei uns ab 6 Jahren geschossen werden.
                </li>
                <li>
                  Kinder ab 12 Jahre dürfen Druckluftwaffen bei Anwesenheit oder
                  mit schriftlicher Erlaubnis eines Erziehungsberechtigten
                  schießen.
                </li>
                <li>
                  Jugendliche ab 14 Jahre dürfen Kleinkaliberwaffen bei
                  Anwesenheit oder mit schriftlicher Erlaubnis eines
                  Erziehungsberechtigten schießen.
                </li>
                <li>
                  Ab 18 Jahren stehen alle vorhandenen Kaliber frei zur
                  Verfügung. Der Einstieg erfolgt in der Regel über
                  Druckluftwaffen.
                </li>
              </ul>
              <Typography color="text.secondary">
                Ein Altersnachweis ist immer erforderlich.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card
        variant="outlined"
        sx={{ borderRadius: 3, overflow: "hidden", mt: 3 }}
      >
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Typography
            component="h2"
            variant="h5"
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Schieß-/Standgebühren
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Pro Person und Trainingseinheit:
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                <TableCell>Luftdruckwaffen</TableCell>
                <TableCell>Feuerwaffen</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>für Gastschützen *</TableCell>
                <TableCell>2,50 €</TableCell>
                <TableCell>3,50 €</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>für Mitglieder</TableCell>
                <TableCell>1,00 €</TableCell>
                <TableCell>1,00 €</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>für Kinder und Jugendliche</TableCell>
                <TableCell>0,50 €</TableCell>
                <TableCell>-</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Typography variant="caption">* = inkl. Versicherung</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Hinzu kommen die Kosten für Diabolos (Luftdruckwaffen) bzw. Munition
            (Feuerwaffen). Munition für Feuerwaffen kann ausschließlich zum
            sofortigen Verbrauch auf den Schießstand erworben werden.
          </Typography>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mt: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography
            component="h2"
            variant="h5"
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Ansprechpartner
          </Typography>
          <Grid container spacing={2}>
            {[
              [
                "Christian Otterstedt",
                "Gesamtsportleiter",
                "sportleiter-gewehr@sg-eisenbach1958.de",
              ],
              [
                "Daniel Bretzigheimer",
                "Jugendleiter",
                "1.jl@sg-eisenbach1958.de",
              ],
              [
                "Jochen Beez",
                "Sportleiter Pistole",
                "sportleiter-pistole@sg-eisenbach1958.de",
              ],
              ["Manuel Schott", "Bogen", "info@sg-eisenbach1958.de"],
            ].map(([name, role, email]) => (
              <Grid key={email} size={{ xs: 12, sm: 6 }}>
                <Card
                  variant="outlined"
                  sx={{ height: "100%", borderRadius: 2 }}
                >
                  <CardContent>
                    <Typography sx={{ fontWeight: 700 }}>{name}</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {role}
                    </Typography>
                    <Link href={`mailto:${email}`}>E-Mail</Link>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}
