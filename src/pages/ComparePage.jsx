import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import Check from "@mui/icons-material/Check";
import Close from "@mui/icons-material/Close";
import Remove from "@mui/icons-material/Remove";
import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import SeoHead from "../components/common/SeoHead";

const COLS = ["kahal", "planningCenter", "tithely", "breeze"];

function CellIcon({ value }) {
  if (value === "yes") {
    return <Check sx={{ color: "success.main", fontSize: 22 }} />;
  }
  if (value === "no") {
    return <Close sx={{ color: "text.disabled", fontSize: 20 }} />;
  }
  return <Remove sx={{ color: "warning.main", fontSize: 20 }} />;
}

export default function ComparePage() {
  const { t } = useTranslation();
  const rows = t("comparePage.rows", { returnObjects: true });
  const rowList = Array.isArray(rows) ? rows : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("comparePage.title"),
    description: t("comparePage.description"),
    url: "https://kahalzerem.com/comparar",
  };

  return (
    <>
      <SeoHead
        title={t("comparePage.title")}
        description={t("comparePage.description")}
        path="/comparar"
        jsonLd={jsonLd}
      />
      <Navbar />
      <Box
        component="main"
        sx={{
          pt: { xs: 14, md: 16 },
          pb: 10,
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(26,54,104,0.08) 0%, transparent 60%)",
        }}
      >
        <Container maxWidth="lg">
          <Chip
            label={t("comparePage.eyebrow")}
            size="small"
            sx={{ fontWeight: 700, mb: 2 }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.25rem", md: "3rem" },
              fontWeight: 800,
              mb: 2,
              maxWidth: 900,
            }}
          >
            {t("comparePage.title")}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 760, mb: 2 }}
          >
            {t("comparePage.subtitle")}
          </Typography>
          <Typography
            variant="body2"
            color="text.disabled"
            sx={{ mb: 5, maxWidth: 760 }}
          >
            {t("comparePage.disclaimer")}
          </Typography>

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
              mb: 5,
              overflowX: "auto",
            }}
          >
            <Table size="medium">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800, minWidth: 200 }}>
                    {t("comparePage.capability")}
                  </TableCell>
                  {COLS.map((col) => (
                    <TableCell
                      key={col}
                      align="center"
                      sx={{
                        fontWeight: 800,
                        minWidth: 120,
                        bgcolor:
                          col === "kahal" ? "action.hover" : "transparent",
                      }}
                    >
                      {t(`comparePage.cols.${col}`)}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rowList.map((row) => (
                  <TableRow key={row.label} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{row.label}</TableCell>
                    {COLS.map((col) => (
                      <TableCell
                        key={col}
                        align="center"
                        sx={{
                          bgcolor:
                            col === "kahal" ? "action.hover" : "transparent",
                        }}
                      >
                        <CellIcon value={row[col]} />
                        {row[`${col}Note`] ? (
                          <Typography
                            variant="caption"
                            display="block"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            {row[`${col}Note`]}
                          </Typography>
                        ) : null}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 4, maxWidth: 760 }}>
            {t("comparePage.closing")}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{ fontWeight: 700 }}
            >
              {t("comparePage.ctaRegister")}
            </Button>
            <Button
              component={RouterLink}
              to="/features"
              variant="outlined"
              size="large"
              sx={{ fontWeight: 700 }}
            >
              {t("comparePage.ctaFeatures")}
            </Button>
            <Button
              component={RouterLink}
              to="/docs"
              variant="text"
              size="large"
              sx={{ fontWeight: 700 }}
            >
              {t("comparePage.ctaDocs")}
            </Button>
          </Stack>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
