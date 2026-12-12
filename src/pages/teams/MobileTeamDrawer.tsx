import { useRef, type TouchEvent } from "react"
import {
  Box,
  CardContent,
  Drawer,
  IconButton,
  Slide,
  Stack,
  Typography,
} from "@mui/material"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined"
import type { TeamSelection } from "./teamData"

type MobileTeamDrawerProps = {
  selectedTeam: TeamSelection | null
  onClose: () => void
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
              <IconButton
                aria-label="Mannschaftsdetails schließen"
                onClick={props.onClose}
              >
                <CloseOutlinedIcon />
              </IconButton>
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
