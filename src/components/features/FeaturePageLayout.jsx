import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Grid,
  Chip,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import SeoHead from "../common/SeoHead";
import { FEATURE_PAGES } from "../../constants/features";

export default function FeaturePageLayout({ feature }) {
  const { t } = useTranslation();
  const key = feature.i18nKey;
  const title = t(`featuresPages.items.${key}.title`);
  const description = t(`featuresPages.items.${key}.description`);
  const body = t(`featuresPages.items.${key}.body`);
  const points = t(`featuresPages.items.${key}.points`, {
    returnObjects: true,
  });

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        path={`/features/${feature.slug}`}
        image={`https://kahalzerem.com${feature.image}`}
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
            label={t("featuresPages.eyebrow")}
            size="small"
            sx={{ fontWeight: 700, mb: 2 }}
          />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.25rem", md: "3.25rem" },
              fontWeight: 800,
              mb: 2,
              maxWidth: 820,
            }}
          >
            {title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ fontSize: "1.15rem", lineHeight: 1.8, maxWidth: 720, mb: 4 }}
          >
            {body}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 6 }}>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{ fontWeight: 700 }}
            >
              {t("featuresPages.ctaRegister")}
            </Button>
            <Button
              component={RouterLink}
              to="/pricing"
              variant="outlined"
              size="large"
              sx={{ fontWeight: 700 }}
            >
              {t("featuresPages.ctaPricing")}
            </Button>
            {feature.docsSlug ? (
              <Button
                component={RouterLink}
                to={`/docs/${feature.docsSlug}`}
                variant="text"
                size="large"
                sx={{ fontWeight: 700 }}
              >
                {t("featuresPages.ctaDocs")}
              </Button>
            ) : null}
          </Stack>

          <Grid container spacing={4} sx={{ mb: 8 }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                component="img"
                src={feature.image}
                alt={title}
                sx={{
                  width: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  display: "block",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Stack spacing={2}>
                {(Array.isArray(points) ? points : []).map((point) => (
                  <Box
                    key={point}
                    sx={{
                      p: 2.5,
                      borderRadius: 2,
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "background.paper",
                    }}
                  >
                    <Typography sx={{ fontWeight: 600, lineHeight: 1.6 }}>
                      {point}
                    </Typography>
                  </Box>
                ))}
                {feature.secondaryImage ? (
                  <Box
                    component="img"
                    src={feature.secondaryImage}
                    alt=""
                    sx={{
                      width: "100%",
                      borderRadius: 2,
                      border: "1px solid",
                      borderColor: "divider",
                      mt: 1,
                    }}
                  />
                ) : null}
              </Stack>
            </Grid>
          </Grid>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h3" sx={{ fontSize: "1.35rem", fontWeight: 800, mb: 2 }}>
              {t("featuresPages.moreTitle")}
            </Typography>
            <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1.5}>
              {FEATURE_PAGES.filter((f) => f.slug !== feature.slug).map((f) => (
                <Chip
                  key={f.slug}
                  component={RouterLink}
                  to={`/features/${f.slug}`}
                  clickable
                  label={t(`featuresPages.items.${f.i18nKey}.title`)}
                  sx={{ fontWeight: 600 }}
                />
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
