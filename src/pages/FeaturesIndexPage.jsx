import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import SeoHead from "../components/common/SeoHead";
import { FEATURE_PAGES } from "../constants/features";

export default function FeaturesIndexPage() {
  const { t } = useTranslation();

  return (
    <>
      <SeoHead
        title={t("featuresPages.indexTitle")}
        description={t("featuresPages.indexDescription")}
        path="/features"
      />
      <Navbar />
      <Box component="main" sx={{ pt: { xs: 14, md: 16 }, pb: 10 }}>
        <Container maxWidth="lg">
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
            {t("featuresPages.eyebrow")}
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: "2.25rem", md: "3rem" }, fontWeight: 800, mb: 2 }}
          >
            {t("featuresPages.indexTitle")}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 720, mb: 6 }}
          >
            {t("featuresPages.indexDescription")}
          </Typography>

          <Grid container spacing={3}>
            {FEATURE_PAGES.map((feature) => (
              <Grid key={feature.slug} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                  }}
                >
                  <CardActionArea
                    component={RouterLink}
                    to={`/features/${feature.slug}`}
                    sx={{ height: "100%", alignItems: "stretch" }}
                  >
                    <CardMedia
                      component="img"
                      height="160"
                      image={feature.image}
                      alt={t(`featuresPages.items.${feature.i18nKey}.title`)}
                    />
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                        {t(`featuresPages.items.${feature.i18nKey}.title`)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {t(`featuresPages.items.${feature.i18nKey}.description`)}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
