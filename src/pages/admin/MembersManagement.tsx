import { useEffect, useState } from "react"
import { Alert, Box } from "@mui/material"
import {
  DataGrid,
  GridActionsCellItem,
  type GridColDef,
} from "@mui/x-data-grid"
import AddOutlinedIcon from "@mui/icons-material/AddOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"
import { supabase } from "../../lib/supabase"
import type { AppUserProfile, AppUserRole } from "../../lib/auth"
import { UserFormDialog, type CreateUserResult } from "./UserFormDialog"
import { GridActionToolbar } from "../../controls/GridActionToolbar"
import { ConfirmDeleteDialog } from "../../controls/ConfirmDeleteDialog"

const roleLabels: Record<AppUserRole, string> = {
  member: "Mitglied",
  reporter: "Reporter",
  admin: "Admin",
}

export function MembersManagement() {
  const [users, setUsers] = useState<AppUserProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [createdCredentials, setCreatedCredentials] =
    useState<CreateUserResult | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<AppUserProfile | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AppUserProfile | null>(null)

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

  function openAddUser() {
    setEditingUser(null)
    setFormOpen(true)
  }

  function openEditUser(user: AppUserProfile) {
    setEditingUser(user)
    setFormOpen(true)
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
    {
      field: "actions",
      type: "actions",
      headerName: "",
      width: 110,
      getActions: ({ row }) => [
        <GridActionsCellItem
          key="edit"
          icon={<EditOutlinedIcon />}
          label="Bearbeiten"
          onClick={() => openEditUser(row)}
        />,
        <GridActionsCellItem
          key="delete"
          icon={<DeleteOutlinedIcon />}
          label="Löschen"
          onClick={() => setDeleteTarget(row)}
        />,
      ],
    },
  ]

  return (
    <Box>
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

      <Box sx={{ height: 520, width: "100%" }}>
        <DataGrid
          label="Mitglieder"
          rows={users}
          columns={columns}
          loading={loading}
          disableRowSelectionOnClick
          pageSizeOptions={[10, 25, 50]}
          slots={{
            toolbar: () => (
              <GridActionToolbar
                actions={[
                  {
                    label: "Mitglied hinzufügen",
                    onClick: openAddUser,
                    icon: <AddOutlinedIcon />,
                  },
                ]}
                showQuickFilter
              />
            ),
          }}
          showToolbar
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
          }}
        />
      </Box>

      <UserFormDialog
        open={formOpen}
        user={editingUser}
        onClose={() => setFormOpen(false)}
        onSaved={(created) => {
          setFormOpen(false)
          setEditingUser(null)
          if (created) {
            setCreatedCredentials(created)
            setSuccess(`Mitglied wurde angelegt.`)
          } else {
            setCreatedCredentials(null)
            setSuccess(`Mitglied wurde gespeichert.`)
          }
          void loadUsers()
        }}
      />
      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        title="Mitglied löschen?"
        elementName={
          deleteTarget
            ? `${deleteTarget.firstname} ${deleteTarget.lastname}`
            : ""
        }
        onConfirm={async () => {
          if (!supabase || !deleteTarget) {
            throw new Error("Mitglied konnte nicht gefunden werden.")
          }
          const { error: functionError } = await supabase.functions.invoke(
            "create-app-user",
            {
              body: {
                operation: "delete",
                userId: deleteTarget.id,
              },
            },
          )
          if (functionError) throw new Error(functionError.message)
        }}
        onClose={(deleted) => {
          setDeleteTarget(null)
          if (deleted) {
            setCreatedCredentials(null)
            setSuccess(`Mitglied wurde gelöscht.`)
            void loadUsers()
          }
        }}
      />
    </Box>
  )
}
