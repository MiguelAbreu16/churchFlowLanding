import {
  Box,
  Container,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Alert,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import SeoHead from "../components/common/SeoHead";
import { DOC_CHAPTERS } from "../constants/docsCatalog";

export default function DocsIndexPage() {
  const { t } = useTranslation();

  return (
    <>
      <SeoHead
        title={t("docsPages.indexTitle")}
        description={t("docsPages.indexDescription")}
        path="/docs"
      />
      <Navbar />
      <Box component="main" sx={{ pt: { xs: 14, md: 16 }, pb: 10 }}>
        <Container maxWidth="md">
          <Typography
            variant="caption"
            sx={{
              fontWeight: 800,
              letterSpacing: 1.5,
              color: "primary.main",
              textTransform: "uppercase",
              display: "block",
              mb: 2,
            }}
          >
            {t("docsPages.eyebrow")}
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: "2.25rem", md: "3rem" }, fontWeight: 800, mb: 2 }}
          >
            {t("docsPages.indexTitle")}
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
            {t("docsPages.indexDescription")}
          </Typography>
          <Alert severity="info" sx={{ mb: 4 }}>
            {t("docsPages.planNote")}
          </Alert>

          <Paper
            elevation={0}
            sx={{ border: "1px solid", borderColor: "divider", borderRadius: 3 }}
          >
            <List disablePadding>
              {DOC_CHAPTERS.map((chapter, index) => (
                <ListItemButton
                  key={chapter.slug}
                  component={RouterLink}
                  to={`/docs/${chapter.slug}`}
                  divider={index < DOC_CHAPTERS.length - 1}
                  sx={{ py: 2.25, px: 3 }}
                >
                  <ListItemText
                    primary={chapter.title}
                    secondary={chapter.summary}
                    primaryTypographyProps={{ fontWeight: 700 }}
                    secondaryTypographyProps={{ sx: { mt: 0.5, lineHeight: 1.6 } }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
