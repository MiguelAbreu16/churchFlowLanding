import { useEffect } from "react";
import { useMutation } from "@apollo/client";

import { TRACK_LANDING_VISIT } from "../graphql/operations";

const SESSION_KEY = "kz_landing_visit";
const ENDED_KEY = "kz_landing_visit_ended";

function graphqlUri() {
  return import.meta.env.VITE_GRAPHQL_URL || "http://localhost:4000/graphql";
}

function sendDurationBeacon(durationMs) {
  const body = JSON.stringify({
    query:
      "mutation TrackLandingVisitEnd($durationMs: Int!) { trackLandingVisitEnd(durationMs: $durationMs) }",
    variables: { durationMs },
  });

  try {
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(graphqlUri(), blob)) return;
    }
  } catch {
    /* fall through */
  }

  try {
    fetch(graphqlUri(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}

function collectVisitMeta() {
  if (typeof window === "undefined") {
    return { referrer: null, path: "/", userAgent: null };
  }
  return {
    referrer: document.referrer || null,
    path: window.location.pathname || "/",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : null,
  };
}

/**
 * Counts one anonymous landing session per browser tab and reports dwell time.
 * Also sends referrer/UA so the backoffice can attribute traffic without UTMs.
 */
export default function useLandingVisitTracker() {
  const [trackVisit] = useMutation(TRACK_LANDING_VISIT);

  useEffect(() => {
    if (typeof window === "undefined" || typeof sessionStorage === "undefined") {
      return undefined;
    }

    let startedAt = Number(sessionStorage.getItem(SESSION_KEY) || 0);
    let ended = sessionStorage.getItem(ENDED_KEY) === "1";

    if (!startedAt) {
      startedAt = Date.now();
      sessionStorage.setItem(SESSION_KEY, String(startedAt));
      trackVisit({ variables: collectVisitMeta() }).catch(() => {});
    }

    const finish = () => {
      if (ended) return;
      ended = true;
      try {
        sessionStorage.setItem(ENDED_KEY, "1");
      } catch {
        /* ignore */
      }
      const durationMs = Math.max(0, Date.now() - startedAt);
      sendDurationBeacon(durationMs);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") finish();
    };

    window.addEventListener("pagehide", finish);
    window.addEventListener("beforeunload", finish);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pagehide", finish);
      window.removeEventListener("beforeunload", finish);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [trackVisit]);
}
