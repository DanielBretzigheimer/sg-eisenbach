import { useLocation, useNavigate } from "react-router-dom"
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined"
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined"
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined"
import EventOutlinedIcon from "@mui/icons-material/EventOutlined"
import SportsScoreOutlinedIcon from "@mui/icons-material/SportsScoreOutlined"
import GpsFixedOutlinedIcon from "@mui/icons-material/GpsFixedOutlined"
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined"
import ContactMailOutlinedIcon from "@mui/icons-material/ContactMailOutlined"
import { NavigationTarget, navigationTargets } from "./navigation-target"

type NavigationDrawerProps = {
  open: boolean
  onClose: () => void
}

export default function NavigationDrawer(props: NavigationDrawerProps) {
  const navigate = useNavigate()
  const location = useLocation()

  function goTo(target: NavigationTarget) {
    navigate(`/${target.route}`)
    props.onClose()
  }

  function isActive(target: NavigationTarget) {
    return (
      location.pathname === `/${target.route}` ||
      location.pathname.startsWith(`/${target.route}/`)
    )
  }

  function getIcon(target: NavigationTarget) {
    switch (target.route) {
      case "home":
        return <HomeOutlinedIcon />
      case "jugend":
        return <GroupsOutlinedIcon />
      case "veranstaltungen":
        return <EventOutlinedIcon />
      case "mannschaften":
        return <SportsScoreOutlinedIcon />
      case "schießstaende":
        return <GpsFixedOutlinedIcon />
      case "verein":
        return <AccountBalanceOutlinedIcon />
      case "kontakt":
        return <ContactMailOutlinedIcon />
    }
  }

  return (
    <>
      <Drawer
        variant="temporary"
        anchor="right"
        open={props.open}
        onClose={props.onClose}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "88%", sm: 340 },
              maxWidth: "100%",
              borderTopLeftRadius: 24,
              borderBottomLeftRadius: 24,
            },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            px: 2,
            py: 1.5,
          }}
        >
          <Box sx={{ width: 52, mr: 1 }}>
            <img className="invert-dark" src="/images/logo.png" />
          </Box>
          <Typography sx={{ flexGrow: 1, fontWeight: 700 }}>
            SG Eisenbach
          </Typography>
          <IconButton aria-label="Menü schließen" onClick={props.onClose}>
            <CloseOutlinedIcon />
          </IconButton>
        </Stack>
        <Divider />
        <List sx={{ px: 1.5, py: 2 }}>
          {navigationTargets.map((target) => (
            <Box key={target.route} sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => goTo(target)}
                selected={isActive(target)}
                sx={{
                  borderRadius: 2,
                  minHeight: 52,
                  "&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 44,
                    color: isActive(target) ? "inherit" : "text.secondary",
                  }}
                >
                  {getIcon(target)}
                </ListItemIcon>
                <ListItemText
                  primary={target.label}
                  slotProps={{
                    primary: {
                      sx: {
                        fontWeight: isActive(target) ? 700 : 500,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </Box>
          ))}
        </List>
      </Drawer>
    </>
  );
}
