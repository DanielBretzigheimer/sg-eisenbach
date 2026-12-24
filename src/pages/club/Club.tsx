import { useNavigate } from "react-router-dom"
import {
  Alert,
  Box,
  Card,
  CardActionArea,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material"
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined"
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined"
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined"
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined"
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined"
import { useEffect, useState } from "react"
import { RoutePath } from "../../RoutePath"
import { Royality } from "./Royality"
import { fetchRoyaltyHouses, type RoyaltyHouseRow } from "../../lib/royalty"

const fallbackRoyalty: RoyaltyHouseRow = {
  id: 0,
  created_at: "",
  year: 2026,
  image_src: "images/pages/events/2026/royal-shooting/royal-family.png",
  image_caption: "Königshaus 2026",
  adult_king: "Fabian Vad",
  adult_first_knight: "Ralf Horlebein",
  adult_second_knight: "Manuel Schott",
  adult_robin_hood: null,
  youth_king: "Sophie-Marie Kaiser",
  youth_first_knight: "Nilo Berger",
  youth_second_knight: "Ella Vad",
}

export function Club() {
  const nav = useNavigate()
  const [royalty, setRoyalty] = useState<RoyaltyHouseRow>(fallbackRoyalty)
  const [databaseError, setDatabaseError] = useState<string | null>(null)

  useEffect(() => {
    fetchRoyaltyHouses()
      .then((houses) => {
        if (houses[0]) setRoyalty(houses[0])
      })
      .catch((error: unknown) => {
        setDatabaseError(
          error instanceof Error
            ? error.message
            : "Die Supabase-Daten konnten nicht geladen werden.",
        )
      })
  }, [])

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Verein
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
          Mitgliedschaft, Tradition und Geschichte der Schützengesellschaft
          Eisenbach 1958 e.V.
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 5 }}>
        {[
          {
            title: "Satzung",
            icon: <DescriptionOutlinedIcon />,
            action: () =>
              window.open(
                "https://drive.google.com/file/d/1L8Xey6sd0iMmhM-MS_iOEmnOjOGGWKQO/view?usp=sharing",
                "_blank",
                "noopener,noreferrer",
              ),
          },
          {
            title: "Aufnahme",
            icon: <PersonAddAltOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/join`),
          },
          {
            title: "Preis- und Königsschießen",
            icon: <EmojiEventsOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/prize-and-king-shooting`),
          },
          {
            title: "Chronik",
            icon: <HistoryOutlinedIcon />,
            action: () => nav(`/${RoutePath.Club}/timeline`),
          },
        ].map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
              <CardActionArea
                onClick={item.action}
                sx={{ height: "100%", p: 2 }}
              >
                <Stack
                  direction="row"
                  sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center" }}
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
                      {item.icon}
                    </Box>
                    <Typography sx={{ fontWeight: 700 }}>
                      {item.title}
                    </Typography>
                  </Stack>
                  <ArrowForwardOutlinedIcon color="action" />
                </Stack>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {databaseError && (
        <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
          Die Datenbank konnte nicht erreicht werden. Es werden lokale Inhalte
          angezeigt. ({databaseError})
        </Alert>
      )}

      <Royality
        image={{
          src: royalty.image_src ?? fallbackRoyalty.image_src!,
          caption: royalty.image_caption ?? `Königshaus ${royalty.year}`,
        }}
        year={String(royalty.year)}
        adult={{
          king: royalty.adult_king,
          firstKnight: royalty.adult_first_knight,
          secondKnight: royalty.adult_second_knight,
          robinHood: royalty.adult_robin_hood ?? undefined,
        }}
        youth={{
          king: royalty.youth_king,
          firstKnight: royalty.youth_first_knight,
          secondKnight: royalty.youth_second_knight,
        }}
      />
      <Box sx={{ mt: 4 }}>
        <Link
          component="button"
          type="button"
          onClick={() => nav(`/${RoutePath.Club}/historic-royality`)}
          underline="hover"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          Vergangene Könige
          <ArrowForwardOutlinedIcon fontSize="small" />
        </Link>
      </Box>
    </Box>
  )
}
