import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material"
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined"
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined"
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined"
import { BullseyeArrow } from "mdi-material-ui"

type Event = {
  title: string
  date: string
}

export function Youth() {
  const events: Event[] = [
    {
      title: "Jahresabschlusswanderung",
      date: "03.01.2027",
    },
    {
      title: "Gaujugendtag",
      date: "21.02.2027, 14:00 Uhr",
    },
    {
      title: "JVS* Termin 1",
      date: "14.04.2027, 18:00 Uhr",
    },
    {
      title: "JVS* Termin 2",
      date: "21.04.2027, 18:00 Uhr",
    },
    {
      title: "JVS* Termin 3",
      date: "28.04.2027, 18:00 Uhr",
    },
  ]
  const disciplines = [
    {
      title: "Luft-/Lichtgewehr",
      image: "images/pages/youth/rifle.jpg",
    },
    {
      title: "Blasrohr",
      image: "images/pages/youth/blow-gun.jpg",
    },
    {
      title: "Bogen",
      image: "images/pages/youth/bow.jpg",
    },
  ]
  const leaders = [
    {
      name: "Daniel Bretzigheimer",
      image: "images/pages/youth/youth-leader-1.jpg",
      email: "mailto:1.jl@sg-eisenbach1958.de",
    },
    {
      name: "Willi Korn",
      image: "images/pages/youth/youth-leader-2.jpg",
    },
  ]

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Jugend
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Gemeinsam Sport erleben, neue Fähigkeiten kennenlernen und Freunde
          finden.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Card
            variant="outlined"
            sx={{
              height: "100%",
              borderRadius: 3,
              borderColor: "divider",
              overflow: "hidden",
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center", mb: 2 }}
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
                  <BullseyeArrow />
                </Box>
                <Typography
                  component="h2"
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  Jugendtraining
                </Typography>
              </Stack>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ mb: 3 }}
              >
                <Chip
                  icon={<ScheduleOutlinedIcon />}
                  label="Dienstags"
                  variant="outlined"
                />
                <Chip label="18:00 bis 20:00 Uhr" variant="outlined" />
              </Stack>

              <Typography sx={{ mb: 2 }}>
                Unser Jugendtraining findet jeden Dienstag außer in den
                bayrischen Schulferien statt. Interessierte dürfen in dieser
                Zeit gerne vorbeischauen und das Training ansehen oder an einem
                Probetraining teilnehmen.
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
            md: 6,
          }}
        >
          <Card
            variant="outlined"
            sx={{
              height: "100%",
              borderRadius: 3,
              borderColor: "divider",
            }}
          >
            <CardContent sx={{ p: 0, pb: "0 !important" }}>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  px: { xs: 3, md: 4 },
                  pt: { xs: 3, md: 4 },
                  pb: 3,
                }}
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
                  <CalendarMonthOutlinedIcon />
                </Box>
                <Typography
                  component="h2"
                  variant="h5"
                  sx={{ fontWeight: 700 }}
                >
                  Ausflüge und Termine
                </Typography>
              </Stack>

              {events.length === 0 ? (
                <Box
                  sx={{
                    minHeight: 180,
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                    bgcolor: "action.hover",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    px: 3,
                  }}
                >
                  <CalendarMonthOutlinedIcon
                    sx={{ mb: 1.5, fontSize: 36, color: "text.secondary" }}
                  />
                  <Typography sx={{ color: "text.secondary" }}>
                    Aktuell sind keine weiteren Termine für dieses Jahr geplant.
                  </Typography>
                </Box>
              ) : (
                <Table
                  sx={{
                    "& tbody tr:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableBody>
                    {events.map((e) => (
                      <TableRow key={`${e.date}-${e.title}`}>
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
      </Grid>

      <Box sx={{ mb: 5 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "end", mb: 2.5 }}
        >
          <Box>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 700 }}>
              Unsere Angebote
            </Typography>
          </Box>
        </Stack>
        <Grid container spacing={2}>
          {disciplines.map((discipline) => (
            <Grid
              key={discipline.title}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <Card
                variant="outlined"
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                  transition: "transform 180ms ease, box-shadow 180ms ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={discipline.image}
                  alt={discipline.title}
                  sx={{ aspectRatio: "1 / 1", objectFit: "cover" }}
                />
                <Divider />
                <CardContent sx={{ py: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {discipline.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ mb: 4 }} />
      <Box>
        <Typography
          component="h2"
          variant="h4"
          sx={{ fontWeight: 700, mb: 2.5 }}
        >
          Jugendleiter
        </Typography>
        <Grid container spacing={2}>
          {leaders.map((leader) => {
            const content = (
              <>
                <CardMedia
                  component="img"
                  image={leader.image}
                  alt={leader.name}
                  sx={{
                    height: { xs: 280, sm: 320, md: 300 },
                    objectFit: "contain",
                    objectPosition: "center top",
                    bgcolor: "action.hover",
                  }}
                />
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {leader.name}
                    </Typography>
                    {leader.email && (
                      <EmailOutlinedIcon
                        color="primary"
                        aria-label="E-Mail senden"
                      />
                    )}
                  </Stack>
                </CardContent>
              </>
            )

            return (
              <Grid
                key={leader.name}
                size={{
                  xs: 12,
                  sm: 6,
                  md: 3,
                }}
              >
                <Card
                  variant="outlined"
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  {leader.email ? (
                    <CardActionArea
                      component="a"
                      href={leader.email}
                      sx={{ height: "100%" }}
                    >
                      {content}
                    </CardActionArea>
                  ) : (
                    content
                  )}
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
