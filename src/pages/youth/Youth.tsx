import {
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material"
import { CaptionImage } from "../../controls/CaptionImage"

type Event = {
  title: string
  date: string
}

export function Youth() {
  const events: Event[] = []

  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          mt: 1,
          mb: 2
        }}>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Jugend Training
              </Typography>
              <Typography gutterBottom>
                Unser Jugendtraining findet jeden Dienstag (außer in den
                bayrischen Schulferien) von 18:00 bis 20:00 Uhr statt.
                Interessierte dürfen in dieser Zeit gerne vorbeischauen und sich
                das Training ansehen oder an einem Probetraining teilnehmen.
              </Typography>
              <Typography>
                Unser Training findet hauptsächlich mit dem Luft-/Lichtgewehr
                statt. Wenn es im Sommer sehr heiß ist, gehen wir aber auch auf
                den Bogenplatz oder trainieren mit dem Blasrohr.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Jugend Ausflüge und Termine
              </Typography>
              {events.length === 0 ? (
                <Typography sx={{
                  color: "text.secondary"
                }}>
                  Aktuell sind keine weiteren Termine für dieses Jahr geplant.
                </Typography>
              ) : (
                <Table>
                  <TableBody>
                    {events.map((e) => (
                      <TableRow key={e.title}>
                        <TableCell>{e.date}</TableCell>
                        <TableCell>{e.title}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell colSpan={2}>
                        <Typography variant="caption">
                          * = Jugend Vergleich Schießen
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid
          size={{
            xs: 6,
            md: 3
          }}>
          <CaptionImage
            src="images/pages/youth/rifle.jpg"
            label="Luft-/Lichtgewehr"
          />
        </Grid>
        <Grid
          size={{
            xs: 6,
            md: 3
          }}>
          <CaptionImage
            src="images/pages/youth/blow-gun.jpg"
            label="Blasrohr"
          />
        </Grid>
        <Grid
          size={{
            xs: 6,
            md: 3
          }}>
          <CaptionImage src="images/pages/youth/bow.jpg" label="Bogen" />
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography variant="h4">Jugendleiter</Typography>
        </Grid>
        <Grid
          size={{
            xs: 6,
            md: 3
          }}>
          <CaptionImage
            src="images/pages/youth/youth-leader-1.jpg"
            label="Daniel Bretzigheimer"
            onClick={() =>
              (window.location.href = "mailto:1.jl@sg-eisenbach1958.de")
            }
          />
        </Grid>
        <Grid
          size={{
            xs: 6,
            md: 3
          }}>
          <CaptionImage
            src="images/pages/youth/youth-leader-2.jpg"
            label="Willi Korn"
          />
        </Grid>
      </Grid>
    </>
  );
}
