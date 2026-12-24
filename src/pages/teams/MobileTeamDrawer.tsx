import { useRef, type TouchEvent } from "react"
import {
  Box,
  CardContent,
  Drawer,
  IconButton,
  Slide,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import type { TeamSelection } from "./teamData"

type MobileTeamDrawerProps = {
  selectedTeam: TeamSelection | null
  onClose: () => void
  isAdmin?: boolean
  onEditTeam?: (team: NonNullable<TeamSelection["team"]>) => void
  onDeleteTeam?: (team: NonNullable<TeamSelection["team"]>) => void
}

export function MobileTeamDrawer(props: MobileTeamDrawerProps) {
  const touchStartY = useRef<number | null>(null)

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartY.current = event.touches[0]?.clientY ?? null
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const touchEndY = event.changedTouches[0]?.clientY
    if (
      touchStartY.current !== null &&
      touchEndY !== undefined &&
      touchEndY - touchStartY.current > 70
    ) {
      props.onClose()
    }
    touchStartY.current = null
  }

  return (
    <Drawer
      anchor="bottom"
      open={props.selectedTeam !== null}
      onClose={props.onClose}
      transitionDuration={{ enter: 280, exit: 220 }}
      slots={{
        transition: Slide,
      }}
      slotProps={{
        transition: {
          timeout: {
            enter: 280,
            exit: 220,
          },
        },
        paper: {
          sx: {
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            maxHeight: "85vh",
            overflow: "hidden",
          },
        },
      }}
    >
      {props.selectedTeam && (
        <Box
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          sx={{ maxHeight: "85vh", overflowY: "auto" }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              pt: 1,
              pb: 0.5,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 5,
                borderRadius: 999,
                bgcolor: "action.disabled",
              }}
            />
          </Box>
          <CardContent sx={{ px: 3, pb: 4 }}>
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography component="h2" variant="h5" sx={{ fontWeight: 700 }}>
                {props.selectedTeam.label}
              </Typography>
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center" }}
              >
                {props.isAdmin &&
                  props.selectedTeam.team &&
                  props.onEditTeam && (
                    <Tooltip title="Mannschaft bearbeiten">
                      <IconButton
                        size="small"
                        onClick={() => {
                          const team = props.selectedTeam?.team
                          if (team) props.onEditTeam?.(team)
                        }}
                        aria-label={`${props.selectedTeam.label} bearbeiten`}
                      >
                        <EditOutlinedIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                {props.isAdmin &&
                  props.selectedTeam.team &&
                  props.onDeleteTeam && (
                    <Tooltip title="Mannschaft löschen">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => {
                          const team = props.selectedTeam?.team
                          if (team) props.onDeleteTeam?.(team)
                        }}
                        aria-label={`${props.selectedTeam.label} löschen`}
                      >
                        <DeleteOutlinedIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                <IconButton
                  aria-label="Mannschaftsdetails schließen"
                  onClick={props.onClose}
                >
                  <CloseOutlinedIcon />
                </IconButton>
              </Stack>
            </Stack>
            <Box sx={{ "& h3": { display: "none" } }}>
              {props.selectedTeam.detail}
            </Box>
          </CardContent>
        </Box>
      )}
    </Drawer>
  )
}
