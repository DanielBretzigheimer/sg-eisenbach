import { useEffect, useState, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material"
import { useNavigate } from "react-router-dom"
import { RoutePath } from "../../RoutePath"
import { useAuth } from "../../lib/auth"

export function Login() {
  const { profile, signIn, signOut, loading } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setError(null)
  }, [profile])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const signedInProfile = await signIn(email.trim(), password)
      if (signedInProfile?.role === "admin") {
        navigate(`/${RoutePath.Administration}`)
      }
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : "Anmeldung fehlgeschlagen.",
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (profile) {
    return (
      <Box sx={{ py: { xs: 2, md: 4 }, maxWidth: 560 }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
          Angemeldet
        </Typography>
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography sx={{ mb: 2 }}>
              Angemeldet als <strong>{profile.firstname} {profile.lastname}</strong>.
            </Typography>
            {profile.role === "admin" && (
              <Button
                variant="contained"
                onClick={() => navigate(`/${RoutePath.Administration}`)}
                sx={{ mb: 1, mr: 1 }}
              >
                Administration öffnen
              </Button>
            )}
            <Button
              variant="outlined"
              onClick={() => void signOut()}
            >
              Abmelden
            </Button>
          </CardContent>
        </Card>
      </Box>
    )
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, maxWidth: 560 }}>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Anmeldung
      </Typography>
      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="E-Mail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
                fullWidth
              />
              <TextField
                label="Passwort"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                fullWidth
              />
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
              >
                {submitting ? "Anmeldung läuft..." : "Anmelden"}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
