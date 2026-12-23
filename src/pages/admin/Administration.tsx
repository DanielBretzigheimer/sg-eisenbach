import { useEffect, useState, type FormEvent } from "react"
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material"
import { DataGrid, type GridColDef } from "@mui/x-data-grid"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker } from "@mui/x-date-pickers/DatePicker"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import dayjs, { type Dayjs } from "dayjs"
import "dayjs/locale/de"
import { supabase } from "../../lib/supabase"
import type { AppUserProfile, AppUserRole } from "../../lib/auth"

dayjs.locale("de")

const roleLabels: Record<AppUserRole, string> = {
  member: "Mitglied",
  reporter: "Reporter",
  admin: "Admin",
}

type CreateUserResult = {
  temporaryPassword: string
  email: string
}

const columns: GridColDef<AppUserProfile>[] = [
  { field: "firstname", headerName: "Vorname", flex: 1, minWidth: 140 },
  { field: "lastname", headerName: "Nachname", flex: 1, minWidth: 140 },
  {
    field: "birthday",
    headerName: "Geburtstag",
    flex: 1,
    minWidth: 130,
    valueGetter: (_value, row) => row.birthday ?? "—",
  },
  {
    field: "mail",
    headerName: "E-Mail",
    flex: 1,
    minWidth: 200,
    valueGetter: (_value, row) => row.mail ?? "—",
  },
  {
    field: "role",
    headerName: "Rolle",
    flex: 0.7,
    minWidth: 120,
    valueFormatter: (value: AppUserRole) => roleLabels[value],
  },
]

export function Administration() {
  const [users, setUsers] = useState<AppUserProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [createdCredentials, setCreatedCredentials] =
    useState<CreateUserResult | null>(null)
  const [firstname, setFirstname] = useState("")
  const [lastname, setLastname] = useState("")
  const [birthday, setBirthday] = useState<Dayjs | null>(null)
  const [mail, setMail] = useState("")
  const [role, setRole] = useState<AppUserRole>("member")

  async function loadUsers() {
    if (!supabase) return
    setLoading(true)
    setError(null)

    const { data, error: loadError } = await supabase
      .from("app_users")
      .select("*")
      .order("lastname", { ascending: true })

    if (loadError) {
      setError(loadError.message)
    } else {
      setUsers(data ?? [])
    }
    setLoading(false)
  }

  useEffect(() => {
    void loadUsers()
  }, [])

  async function handleCreateUser(event: FormEvent) {
    event.preventDefault()
    if (!supabase) {
      setError("Supabase ist nicht konfiguriert.")
      return
    }

    setError(null)
    setSuccess(null)
    setCreatedCredentials(null)

    const { data, error: functionError } = await supabase.functions.invoke(
      "create-app-user",
      {
        body: {
          firstname: firstname.trim(),
          lastname: lastname.trim(),
          birthday: birthday?.format("YYYY-MM-DD") ?? null,
          mail: mail.trim(),
          role,
        },
      },
    )

    if (functionError) {
      setError(functionError.message)
      return
    }

    const result = data as CreateUserResult
    setCreatedCredentials(result)
    setSuccess(
      `Benutzer ${firstname.trim()} ${lastname.trim()} wurde angelegt.`,
    )
    setFirstname("")
    setLastname("")
    setBirthday(null)
    setMail("")
    setRole("member")
    await loadUsers()
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
        Administration
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}
      {createdCredentials && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Temporäres Passwort für <strong>{createdCredentials.email}</strong>:{" "}
          <strong>{createdCredentials.temporaryPassword}</strong>
        </Alert>
      )}

      <Stack spacing={3}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography
              component="h2"
              variant="h5"
              sx={{ fontWeight: 700, mb: 2 }}
            >
              Benutzer anlegen
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="de">
              <Box component="form" onSubmit={handleCreateUser}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <TextField
                      label="Vorname"
                      value={firstname}
                      onChange={(event) => setFirstname(event.target.value)}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <TextField
                      label="Nachname"
                      value={lastname}
                      onChange={(event) => setLastname(event.target.value)}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <DatePicker
                      label="Geburtstag"
                      value={birthday}
                      onChange={(value) => setBirthday(value)}
                      slotProps={{ textField: { fullWidth: true } }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <TextField
                      label="E-Mail"
                      type="email"
                      value={mail}
                      onChange={(event) => setMail(event.target.value)}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <TextField
                      select
                      label="Rolle"
                      value={role}
                      onChange={(event) =>
                        setRole(event.target.value as AppUserRole)
                      }
                      fullWidth
                    >
                      <MenuItem value="member">Mitglied</MenuItem>
                      <MenuItem value="reporter">Reporter</MenuItem>
                      <MenuItem value="admin">Admin</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid size={12}>
                    <Button type="submit" variant="contained">
                      Benutzer erstellen
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </LocalizationProvider>
          </CardContent>
        </Card>
        <Box sx={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={users}
            columns={columns}
            loading={loading}
            disableRowSelectionOnClick
            pageSizeOptions={[10, 25, 50]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10, page: 0 } },
            }}
          />
        </Box>
      </Stack>
    </Box>
  )
}
