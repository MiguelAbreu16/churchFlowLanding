import { useState, useEffect } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  Container,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  alpha,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LangToggle from "./LangToggle";
import LogoMark from "./LogoMark";
import { goToSection } from "./scrollToSection";
import { useHomeStart } from "../home/HomeStartProvider";

const APP_URL = import.meta.env.VITE_APP_URL || "http://localhost:5173";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { openStart } = useHomeStart();

  const NAV_LINKS = [
    { label: t("nav.tour"), sectionId: "recorrido" },
    { label: t("nav.demos"), sectionId: "live-demos" },
    { label: t("nav.modules"), sectionId: "modules" },
    { label: t("nav.howItWorks"), sectionId: "how-it-works" },
    { label: t("nav.pricing"), to: "/pricing" },
    { label: t("nav.faq"), sectionId: "faq" },
    { label: t("nav.contact"), to: "/contacto" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loginUrl = `${APP_URL}/login`;

  const handleNav = (link) => {
    setMobileOpen(false);
    if (link.sectionId) {
      goToSection(navigate, location.pathname, link.sectionId);
      return;
    }
    if (link.to) navigate(link.to);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: scrolled ? "rgba(255, 255, 255, 0.92)" : "#fff",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: `1px solid ${
          scrolled ? alpha(theme.palette.divider, 0.55) : "transparent"
        }`,
        py: { xs: 0.75, md: 1 },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          px: { xs: 2.5, sm: 3.5, md: 4, lg: 5 },
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            gap: { md: 2, lg: 3 },
            minHeight: { xs: 68, md: 80 },
            py: { xs: 0.5, md: 0.75 },
          }}
        >
          <Box
            component={Link}
            to="/"
            aria-label="Kahal Zerem"
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              flexShrink: 0,
              pr: { md: 1 },
            }}
          >
            <LogoMark size={48} markSize={42} showLabel />
          </Box>

          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              minWidth: 0,
              px: 2,
            }}
          >
            <Stack
              direction="row"
              spacing={0.25}
              alignItems="center"
              sx={{
                flexWrap: "nowrap",
                px: 1.25,
                py: 0.5,
                borderRadius: 999,
                bgcolor: alpha(theme.palette.primary.main, 0.04),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
              }}
            >
              {NAV_LINKS.map((link) => (
                <Box
                  key={link.sectionId || link.to}
                  component="button"
                  type="button"
                  onClick={() => handleNav(link)}
                  sx={{
                    appearance: "none",
                    border: 0,
                    background: "transparent",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    color: "#475569",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    whiteSpace: "nowrap",
                    px: 1.75,
                    py: 1.1,
                    borderRadius: 999,
                    transition: "background-color 0.15s, color 0.15s",
                    "&:hover": {
                      color: "primary.main",
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  {link.label}
                </Box>
              ))}
            </Stack>
          </Box>

          <Stack
            direction="row"
            spacing={{ md: 1.25, lg: 1.5 }}
            alignItems="center"
            sx={{
              display: { xs: "none", md: "flex" },
              flexShrink: 0,
              pl: { md: 1 },
            }}
          >
            <LangToggle />
            <Button
              variant="text"
              onClick={() => {
                window.location.href = loginUrl;
              }}
              sx={{
                height: 42,
                minHeight: 42,
                minWidth: "auto",
                px: 2,
                fontWeight: 600,
                color: "#475569",
                whiteSpace: "nowrap",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: alpha(theme.palette.primary.main, 0.06),
                  color: "primary.main",
                },
              }}
            >
              {t("nav.login")}
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => openStart({ mode: "trial", planId: "pro" })}
              sx={{
                height: 42,
                minHeight: 42,
                minWidth: "auto",
                px: 2.5,
                whiteSpace: "nowrap",
                borderRadius: 2,
                boxShadow: "none",
                fontWeight: 700,
                "&:hover": { boxShadow: "none" },
              }}
            >
              {t("nav.freeTrial")}
            </Button>
            <IconButton
              sx={{
                display: { xs: "none", md: "inline-flex", lg: "none" },
                color: "#0F172A",
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
                width: 42,
                height: 42,
              }}
              onClick={() => setMobileOpen(true)}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
          </Stack>

          <Stack
            direction="row"
            spacing={1.25}
            alignItems="center"
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <LangToggle />
            <IconButton
              sx={{
                color: "#0F172A",
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
                width: 42,
                height: 42,
              }}
              onClick={() => setMobileOpen(true)}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        // MUI v9: PaperProps is ignored — width must go on slotProps.paper
        // or the drawer shrink-wraps to the buttons (looks ~25% wide).
        slotProps={{
          paper: {
            sx: {
              boxSizing: "border-box",
              width: {
                xs: "92vw",
                sm: "50vw",
                md: "40vw",
              },
              minWidth: {
                xs: 320,
                sm: 380,
                md: 420,
              },
              maxWidth: "100vw",
              bgcolor: "#fff",
              px: { xs: 3, sm: 3.5, md: 4 },
              py: { xs: 3, sm: 3.5, md: 4 },
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3.5,
            gap: 2,
          }}
        >
          <LogoMark size={44} markSize={38} showLabel />
          <IconButton
            onClick={() => setMobileOpen(false)}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 2,
              width: 44,
              height: 44,
              flexShrink: 0,
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List
          disablePadding
          sx={{ display: "flex", flexDirection: "column", gap: 1 }}
        >
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.sectionId || link.to}
              onClick={() => handleNav(link)}
              sx={{
                minHeight: 52,
                px: 2.25,
                py: 1.5,
                borderRadius: 2.5,
                color: "text.primary",
              }}
            >
              <ListItemText
                primary={link.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                      fontSize: "1.05rem",
                      lineHeight: 1.3,
                    },
                  },
                }}
              />
            </ListItemButton>
          ))}
          <Box
            sx={{
              display: { xs: "none", md: "block", lg: "none" },
              mt: 1.5,
              mb: 0.5,
              px: 0.5,
            }}
          >
            <LangToggle />
          </Box>
          <Stack spacing={1.5} sx={{ mt: 3 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => {
                setMobileOpen(false);
                openStart({ mode: "trial", planId: "pro" });
              }}
              sx={{
                height: 52,
                minHeight: 52,
                borderRadius: 2.5,
                fontWeight: 700,
                fontSize: "1rem",
              }}
            >
              {t("nav.freeTrial")}
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                window.location.href = loginUrl;
              }}
              sx={{
                height: 52,
                minHeight: 52,
                borderRadius: 2.5,
                color: "text.primary",
                borderColor: "divider",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              {t("nav.login")}
            </Button>
          </Stack>
        </List>
      </Drawer>
    </AppBar>
  );
}
