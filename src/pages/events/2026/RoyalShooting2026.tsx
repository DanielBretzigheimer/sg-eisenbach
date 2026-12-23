import { Stack, Typography } from "@mui/material"
import { Royality } from "../../club/Royality"

export function RoyalShooting2026() {
  return (
    <Stack sx={{ gap: 2 }}>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700 }}>
        Königsschießen 2026
      </Typography>
      <Typography>
        Den Königstitel holte sich in diesem Jahr Fabian Vad. Ihm zur Seite
        stehen Ralf Horlebein als 1. Ritter und Manuel Schott als 2. Ritter. Bei
        der Jugend wurde Sophie-Marie Kaiser zur Königin ernannt. Ihr zur Seite
        stehen Nilo Berger als 1. Ritter und Ella Vad als 2. Ritter.
      </Typography>
      <Royality
        year="2026"
        image={{
          src: "images/pages/events/2026/royal-shooting/royal-family.png",
          caption: "Königshaus 2026",
        }}
        adult={{
          king: "Fabian Vad",
          firstKnight: "Ralf Horlebein",
          secondKnight: "Manuel Schott",
        }}
        youth={{
          king: "Sophie-Marie Kaiser",
          firstKnight: "Nilo Berger",
          secondKnight: "Ella Vad",
        }}
      />
    </Stack>
  )
}
