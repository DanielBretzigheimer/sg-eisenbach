import { useNavigate } from "react-router-dom"
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  IconButton,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material"
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined"
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined"
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined"
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined"
import EventOutlinedIcon from "@mui/icons-material/EventOutlined"
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined"
import { RoutePath } from "../../RoutePath"

export default function Contact() {
  const nav = useNavigate()

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Kontakt
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Öffnungszeiten, Anfahrt und Ansprechpartner der Schützengesellschaft
          Eisenbach.
        </Typography>
      </Box>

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
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center", mb: 2.5 }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  }}
                >
                  <AccessTimeOutlinedIcon />
                </Box>
                <Typography
                  component="h2"
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  Öffnungszeiten
                </Typography>
              </Stack>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell>Dienstag</TableCell>
                    <TableCell>18:00 - 21:00 Uhr</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Freitag</TableCell>
                    <TableCell>19:00 - 23:00 Uhr</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Samstag</TableCell>
                    <TableCell>15:00 - 18:00 Uhr</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Sonntag</TableCell>
                    <TableCell>09:00 - 12:00 Uhr</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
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
            <CardActionArea
              onClick={() =>
                (window.location.href = "https://goo.gl/maps/55MD6xgH3XLEAhPb8")
              }
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center", mb: 2 }}
                >
                  <LocationOnOutlinedIcon color="primary" />
                  <Typography
                    component="h2"
                    variant="h5"
                    sx={{ fontWeight: 700 }}
                  >
                    Anfahrt
                  </Typography>
                  <IconButton size="small" sx={{ ml: "auto !important" }}>
                    <ArrowForwardOutlinedIcon />
                  </IconButton>
                </Stack>
                <Typography>Schützengesellschaft Eisenbach</Typography>
                <Typography>Naturparkstraße 3</Typography>
                <Typography>63785 Obernburg am Main</Typography>
              </CardContent>
            </CardActionArea>
            <Divider />
            <Stack divider={<Divider flexItem />}>
              <CardContent sx={{ px: { xs: 3, md: 4 }, py: 2.5 }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <PhoneOutlinedIcon color="primary" />
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Telefon
                    </Typography>
                    <Link href="tel:+49 151 54622550">+49 151 54622550</Link>
                  </Box>
                </Stack>
              </CardContent>
              <CardContent sx={{ px: { xs: 3, md: 4 }, py: 2.5 }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <MailOutlineOutlinedIcon color="primary" />
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      E-Mail
                    </Typography>
                    <Link href="mailto:info@sg-eisenbach1958.de">
                      info@sg-eisenbach1958.de
                    </Link>
                  </Box>
                </Stack>
              </CardContent>
              <CardActionArea
                onClick={() => nav(`/${RoutePath.Contact}/trial-shooting`)}
              >
                <CardContent sx={{ px: { xs: 3, md: 4 }, py: 2.5 }}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center" }}
                  >
                    <EventOutlinedIcon color="primary" />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Schnuppertraining
                      </Typography>
                      <Typography sx={{ fontWeight: 700 }}>
                        Mehr erfahren
                      </Typography>
                    </Box>
                    <ArrowForwardOutlinedIcon color="action" />
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Stack>
          </Card>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={2}>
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
                <CardContent sx={{ p: { xs: 3, md: 4 }, pb: 1 }}>
                  <Typography
                    component="h2"
                    variant="h5"
                    sx={{ fontWeight: 700 }}
                  >
                    Vorstandschaft
                  </Typography>
                </CardContent>
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell>1. Schützenmeister</TableCell>
                      <TableCell>
                        <Link href="mailto:1.sm@sg-eisenbach1958.de">
                          Wolfgang Heß
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2. Schützenmeister</TableCell>
                      <TableCell>
                        <Link href="mailto:2.sm@sg-eisenbach1958.de">
                          Manuel Schott
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Sportleiter</TableCell>
                      <TableCell>
                        <Link href="mailto:sportleiter-gewehr@sg-eisenbach1958.de">
                          Christian Otterstedt
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Sportleiter Pistole</TableCell>
                      <TableCell>
                        <Link href="mailto:sportleiter-pistole@sg-eisenbach1958.de">
                          Jochen Beez
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Schriftführer</TableCell>
                      <TableCell>
                        <Link href="mailto:sf@sg-eisenbach1958.de">
                          Angela Hepp
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Kassier</TableCell>
                      <TableCell>
                        <Link href="mailto:kassier@sg-eisenbach1958.de">
                          Sandra Schott
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Jugendleiter</TableCell>
                      <TableCell>
                        <Link href="mailto:1.jl@sg-eisenbach1958.de">
                          Daniel Bretzigheimer
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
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
                  image="images/pages/contact/board.jpg"
                  alt="Vorstandschaft"
                  sx={{
                    width: "100%",
                    height: "auto",
                    maxHeight: { xs: 420, md: 360 },
                    objectFit: "contain",
                    bgcolor: "action.hover",
                  }}
                />
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Von links nach rechts: Daniel Bretzigheimer, Jochen Beez,
                    Manuel Schott, Sandra Schott, Wolfgang Heß, Angela Hepp,
                    Christian Otterstedt
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  )
}
