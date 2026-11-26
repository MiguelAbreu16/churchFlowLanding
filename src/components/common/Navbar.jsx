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
  ListItem,
  ListItemText,
  Stack,
  alpha,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LangToggle from "./LangToggle";
import LogoMark from "./LogoMark";

const APP_URL = import.meta.env.VITE_APP_URL || "http://localhost:5173";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const NAV_LINKS = [
    { label: t("nav.tour"), to: "/#recorrido" },
    { label: t("nav.demos"), to: "/#live-demos" },
    { label: t("nav.modules"), to: "/#modules" },
    { label: t("nav.howItWorks"), to: "/#how-it-works" },
    { label: t("nav.pricing"), to: "/pricing" },
    { label: t("nav.faq"), to: "/#faq" },
    { label: t("nav.contact"), to: "/contacto" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loginUrl = `${APP_URL}/login`;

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
              spacing={0.5}
              alignItems="center"
              sx={{
                flexWrap: "nowrap",
                px: 1.5,
                py: 0.75,
                borderRadius: 999,
                bgcolor: alpha(theme.palette.primary.main, 0.04),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
              }}
            >
              {NAV_LINKS.map((link) => (
                <Box
                  key={link.to}
                  component={Link}
                  to={link.to}
                  sx={{
                    color: "#475569",
                    textDecoration: "none",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    whiteSpace: "nowrap",
                    px: 1.5,
                    py: 1,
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
              onClick={() => navigate("/register")}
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
              {t("nav.startTrial")}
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
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: 340,
            bgcolor: "#fff",
            p: 3.5,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <LogoMark size={44} markSize={38} showLabel />
          <IconButton
            onClick={() => setMobileOpen(false)}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 2,
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List
          disablePadding
          sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}
        >
          {NAV_LINKS.map((link) => (
            <ListItem
              key={link.to}
              component={Link}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              sx={{
                height: 48,
                minHeight: 48,
                px: 2,
                borderRadius: 2,
                color: "text.primary",
                textDecoration: "none",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <ListItemText
                primary={link.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      lineHeight: 1.2,
                    },
                  },
                }}
              />
            </ListItem>
          ))}
          <Box
            sx={{
              display: { xs: "none", md: "block", lg: "none" },
              mt: 1.5,
              mb: 0.5,
            }}
          >
            <LangToggle />
          </Box>
          <Stack spacing={1.25} sx={{ mt: 2.5 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => {
                setMobileOpen(false);
                navigate("/register");
              }}
              sx={{ height: 48, minHeight: 48, borderRadius: 2, fontWeight: 700 }}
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
                height: 48,
                minHeight: 48,
                borderRadius: 2,
                color: "text.primary",
                borderColor: "divider",
                fontWeight: 600,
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
