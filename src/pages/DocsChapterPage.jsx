import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import {
  Box,
  Container,
  Button,
  Stack,
  CircularProgress,
  Alert,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import SeoHead from "../components/common/SeoHead";
import NotFoundPage from "./NotFoundPage";
import { DOC_CHAPTERS, getDocBySlug } from "../constants/docsCatalog";

function rewriteImageSrc(src) {
  if (!src) return src;
  if (src.startsWith("http") || src.startsWith("/")) return src;
  if (src.startsWith("images/")) return `/docs/${src}`;
  return `/docs/${src}`;
}

function rewriteDocHref(href) {
  if (!href) return href;
  if (href.startsWith("http") || href.startsWith("#") || href.startsWith("/")) {
    return href;
  }
  const file = href.split("/").pop();
  const match = DOC_CHAPTERS.find((c) => c.file === file || c.file === href);
  if (match) return `/docs/${match.slug}`;
  if (href.endsWith(".md")) return `/docs/raw/${file}`;
  return href;
}

export default function DocsChapterPage() {
  const { slug } = useParams();
  const chapter = getDocBySlug(slug);
  const { t } = useTranslation();
  const [markdown, setMarkdown] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!chapter) return undefined;
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetch(`/docs/raw/${chapter.file}`)
      .then((res) => {
        if (!res.ok) throw new Error("missing");
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setMarkdown(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [chapter]);

  if (!chapter) return <NotFoundPage />;

  const index = DOC_CHAPTERS.findIndex((c) => c.slug === slug);
  const prev = index > 0 ? DOC_CHAPTERS[index - 1] : null;
  const next =
    index >= 0 && index < DOC_CHAPTERS.length - 1
      ? DOC_CHAPTERS[index + 1]
      : null;

  return (
    <>
      <SeoHead
        title={chapter.title}
        description={chapter.summary}
        path={`/docs/${chapter.slug}`}
      />
      <Navbar />
      <Box component="main" sx={{ pt: { xs: 14, md: 16 }, pb: 10 }}>
        <Container maxWidth="md">
          <Button
            component={RouterLink}
            to="/docs"
            sx={{ mb: 3, fontWeight: 700 }}
          >
            {t("docsPages.backToIndex")}
          </Button>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
              <CircularProgress />
            </Box>
          ) : null}

          {error ? (
            <Alert severity="error">{t("docsPages.loadError")}</Alert>
          ) : null}

          {!loading && !error ? (
            <Box
              className="docs-markdown"
              sx={{
                "& h1": {
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 800,
                  mb: 2,
                  mt: 0,
                },
                "& h2": {
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  mt: 4,
                  mb: 1.5,
                },
                "& h3": {
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  mt: 3,
                  mb: 1,
                },
                "& p, & li": {
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: "1.05rem",
                },
                "& ul, & ol": { pl: 3, mb: 2 },
                "& img": {
                  maxWidth: "100%",
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  my: 2,
                },
                "& a": { color: "primary.main" },
                "& table": {
                  width: "100%",
                  borderCollapse: "collapse",
                  my: 2,
                },
                "& th, & td": {
                  border: "1px solid",
                  borderColor: "divider",
                  p: 1.25,
                  textAlign: "left",
                },
                "& code": {
                  fontFamily: "ui-monospace, monospace",
                  fontSize: "0.9em",
                  bgcolor: "action.hover",
                  px: 0.75,
                  borderRadius: 1,
                },
              }}
            >
              <ReactMarkdown
                urlTransform={(url) => {
                  if (url?.match(/\.(png|jpe?g|gif|webp)$/i) || url?.includes("images/")) {
                    return rewriteImageSrc(url);
                  }
                  return rewriteDocHref(url);
                }}
                components={{
                  img: ({ src, alt }) => (
                    <Box
                      component="img"
                      src={rewriteImageSrc(src)}
                      alt={alt || ""}
                    />
                  ),
                  a: ({ href, children }) => (
                    <a href={rewriteDocHref(href)}>{children}</a>
                  ),
                }}
              >
                {markdown}
              </ReactMarkdown>
            </Box>
          ) : null}

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mt: 6, pt: 3, borderTop: "1px solid", borderColor: "divider" }}
          >
            {prev ? (
              <Button component={RouterLink} to={`/docs/${prev.slug}`} sx={{ fontWeight: 700 }}>
                ← {prev.title}
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button component={RouterLink} to={`/docs/${next.slug}`} sx={{ fontWeight: 700 }}>
                {next.title} →
              </Button>
            ) : null}
          </Stack>

          <Typography variant="body2" color="text.disabled" sx={{ mt: 3 }}>
            <a href={`/docs/raw/${chapter.file}`}>
              {t("docsPages.rawMarkdown")}
            </a>
          </Typography>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
