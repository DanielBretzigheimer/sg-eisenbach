import { useNavigate } from "react-router-dom"
import { Alert, Box, Link, Stack, Typography } from "@mui/material"
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined"
import { useEffect, useState } from "react"
import { RoutePath } from "../../RoutePath"
import { Royality } from "./Royality"
import { fetchRoyaltyHouses, type RoyaltyHouseRow } from "../../lib/royalty"

export function HistoricRoyality() {
  const nav = useNavigate()
  const [historicRoyalty, setHistoricRoyalty] = useState<
    RoyaltyHouseRow[] | null
  >(null)
  const [databaseError, setDatabaseError] = useState<string | null>(null)

  useEffect(() => {
    fetchRoyaltyHouses()
      .then((houses) => setHistoricRoyalty(houses.slice(1)))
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
        Vergangene Könige
      </Typography>
      {databaseError && (
        <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
          Die Datenbank konnte nicht erreicht werden. Es werden lokale Inhalte
          angezeigt. ({databaseError})
        </Alert>
      )}
      <Stack spacing={2}>
        {historicRoyalty?.map((royalty) => (
          <Royality
            key={royalty.year}
            year={String(royalty.year)}
            image={
              royalty.image_src
                ? {
                    src: royalty.image_src,
                    caption:
                      royalty.image_caption ?? `Königshaus ${royalty.year}`,
                  }
                : undefined
            }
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
        ))}
      </Stack>
    </Box>
  )
}
