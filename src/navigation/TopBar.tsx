import AppBar from "@mui/material/AppBar"
import IconButton from "@mui/material/IconButton"
import Toolbar from "@mui/material/Toolbar"
import MenuIcon from "@mui/icons-material/Menu"
import Typography from "@mui/material/Typography"
import { Box, Button, Container, Stack, useMediaQuery } from "@mui/material"
import { navigationTargets } from "./navigation-target"
import { useLocation, useNavigate } from "react-router-dom"

type TopBarProps = {
  onOpenNavigation: () => void
}

export function TopBar(props: TopBarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const isDesktop = useMediaQuery("(min-width: 1200px)")

  function isActive(route: string) {
    return (
      location.pathname === `/${route}` ||
      location.pathname.startsWith(`/${route}/`)
    )
  }

  return (
    <AppBar
      position="fixed"
      color="inherit"
      enableColorOnDark
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(18, 18, 18, 0.92)"
            : "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Container disableGutters>
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }}>
          <Stack
            direction="row"
            spacing={1.25}
            sx={{
              alignItems: "center",
              flexGrow: 1,
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          >
            <Box
              sx={{
                width: { xs: 44, md: 52 },
                flexShrink: 0,
              }}
            >
              <img src="/images/logo.png" className="invert-dark" />
            </Box>
            <Typography
              sx={{
                fontWeight: 700,
                letterSpacing: "-0.01em",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                display: { xs: "none", sm: "block" },
              }}
            >
              SG Eisenbach 1958 e.V.
            </Typography>
          </Stack>
          {isDesktop &&
            navigationTargets.map((target) => (
              <Button
                key={target.route}
                variant="text"
                color="inherit"
                onClick={() => navigate(`/${target.route}`)}
                sx={{
                  mx: 0.25,
                  px: 1.25,
                  height: 40,
                  borderRadius: 2,
                  fontWeight: isActive(target.route) ? 700 : 500,
                  bgcolor: isActive(target.route)
                    ? "action.selected"
                    : "transparent",
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                {target.label}
              </Button>
            ))}
          {!isDesktop && (
            <IconButton
              onClick={props.onOpenNavigation}
              color="inherit"
              edge="end"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  )
}
