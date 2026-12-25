import { useNavigate } from "react-router-dom"
import { Stack } from "@mui/material"
import Box from "@mui/material/Box"
import Link from "@mui/material/Link"
import Typography from "@mui/material/Typography"
import { RoutePath } from "../RoutePath"
import { useAuth } from "../lib/auth"

export function Footer() {
  const navigate = useNavigate()
  const { profile, signOut } = useAuth()

  return (
    <Box
      sx={{
        gap: 2,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        pb: 2,
      }}
    >
      <Stack
        sx={{
          flexGrow: 1,
        }}
      >
        <Typography variant="caption">
          © {new Date().getFullYear()} SG Eisenbach 1958 e.V.
        </Typography>
      </Stack>
      <Link onClick={() => navigate(`/${RoutePath.Imprint}`)}>Impressum</Link>
      <Link onClick={() => navigate(`/${RoutePath.DataProtection}`)}>
        Datenschutz
      </Link>
      {profile?.role === "admin" && (
        <Link onClick={() => navigate(`/${RoutePath.Administration}`)}>
          Administration
        </Link>
      )}
      <Link
        onClick={() => {
          if (profile) void signOut()
          else navigate(`/${RoutePath.Login}`)
        }}
      >
        {profile ? "Abmelden" : "Anmelden"}
      </Link>
    </Box>
  )
}
