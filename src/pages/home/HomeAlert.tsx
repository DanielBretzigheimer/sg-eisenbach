import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Alert, AlertTitle, IconButton, Tooltip } from "@mui/material"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import { supabase } from "../../lib/supabase"
import type { Tables } from "../../lib/database.types"

type ClubAlert = Tables<"club_alerts">

export function HomeAlert() {
  const navigate = useNavigate()
  const [alert, setAlert] = useState<ClubAlert | null>(null)

  useEffect(() => {
    if (!supabase) return

    void supabase
      .from("club_alerts")
      .select("*")
      .eq("location", "home")
      .maybeSingle()
      .then(({ data }) => setAlert(data?.active ? data : null))
  }, [])

  if (!alert) return null

  return (
    <Alert
      severity={alert.type}
      variant="outlined"
      sx={{
        borderRadius: 3,
      }}
      action={
        <Tooltip title="Weitere Informationen">
          <IconButton
            color="inherit"
            size="small"
            aria-label="Weitere Informationen"
            onClick={() => {
              if (!alert.action_link) return
              if (alert.action_link.startsWith("http")) {
                window.open(alert.action_link, "_blank", "noopener,noreferrer")
                return
              }
              if (alert.action_link.startsWith("/")) {
                navigate(alert.action_link)
                return
              }
              document
                .getElementById(alert.action_link)
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }}
          >
            <InfoOutlinedIcon />
          </IconButton>
        </Tooltip>
      }
    >
      <AlertTitle>{alert.title}</AlertTitle>
      {alert.detail}
    </Alert>
  )
}
