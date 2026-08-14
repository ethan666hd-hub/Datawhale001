"use client";

import { useEffect } from "react";

const EVENT_STORE_KEY = "datawhale-analytics-events-v1";
const VISITOR_ID_KEY = "datawhale-anonymous-id-v1";
const SESSION_ID_KEY = "datawhale-session-id-v1";
const ATTRIBUTION_KEY = "datawhale-attribution-v1";
const LAST_VISIT_KEY = "datawhale-last-visit-v1";
const RETURN_VISIT_SESSION_KEY = "datawhale-return-visit-recorded-v1";
const MAX_LOCAL_EVENTS = 200;

function createId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function getOrCreateStorageValue(storage, key) {
  try {
    const savedValue = storage.getItem(key);
    if (savedValue) return savedValue;

    const nextValue = createId();
    storage.setItem(key, nextValue);
    return nextValue;
  } catch {
    return createId();
  }
}

function getDeviceType() {
  if (window.matchMedia("(max-width: 767px)").matches) return "mobile";
  if (window.matchMedia("(max-width: 1023px)").matches) return "tablet";
  return "desktop";
}

function getReferrerHost() {
  if (!document.referrer) return "direct";

  try {
    return new URL(document.referrer).hostname || "direct";
  } catch {
    return "direct";
  }
}

function getAttribution() {
  const search = new URLSearchParams(window.location.search);
  const current = {
    utm_source: search.get("utm_source") || "",
    utm_medium: search.get("utm_medium") || "",
    utm_campaign: search.get("utm_campaign") || "",
  };

  if (Object.values(current).some(Boolean)) {
    if (current.utm_source !== "codex_test") {
      try {
        localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
      } catch {
        // Attribution is still available for the current event.
      }
    }
    return current;
  }

  try {
    const storedAttribution =
      JSON.parse(localStorage.getItem(ATTRIBUTION_KEY)) || current;

    if (storedAttribution.utm_source === "codex_test") {
      localStorage.removeItem(ATTRIBUTION_KEY);
      return current;
    }

    return storedAttribution;
  } catch {
    return current;
  }
}

function saveEventLocally(event) {
  try {
    const storedEvents = JSON.parse(localStorage.getItem(EVENT_STORE_KEY)) || [];
    const nextEvents = [...storedEvents, event].slice(-MAX_LOCAL_EVENTS);
    localStorage.setItem(EVENT_STORE_KEY, JSON.stringify(nextEvents));
  } catch {
    // Analytics must never block the page when storage is unavailable.
  }
}

function sendToConfiguredEndpoint(payloadValue) {
  const endpointTemplate = import.meta.env?.VITE_ANALYTICS_ENDPOINT;
  if (!endpointTemplate) return;

  const endpoint = endpointTemplate.replace(
    "{host}",
    window.location.hostname,
  );

  const body = JSON.stringify(payloadValue);

  fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    if (import.meta.env.DEV) {
      console.warn(`[analytics] send failed: ${endpoint}`);
    }
  });
}

function syncStoredEvents() {
  try {
    const storedEvents = JSON.parse(localStorage.getItem(EVENT_STORE_KEY)) || [];
    if (Array.isArray(storedEvents) && storedEvents.length) {
      sendToConfiguredEndpoint(storedEvents);
    }
  } catch {
    // New events still continue to send when the local queue cannot be read.
  }
}

export function trackEvent(eventName, properties = {}) {
  if (typeof window === "undefined") return null;

  const attribution = getAttribution();
  const event = {
    event_name: eventName,
    event_id: createId(),
    occurred_at: new Date().toISOString(),
    anonymous_id: getOrCreateStorageValue(localStorage, VISITOR_ID_KEY),
    session_id: getOrCreateStorageValue(sessionStorage, SESSION_ID_KEY),
    page_path: window.location.pathname,
    device_type: getDeviceType(),
    referrer_host: getReferrerHost(),
    ...attribution,
    ...properties,
  };

  saveEventLocally(event);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...event });

  if (window.posthog?.capture) {
    window.posthog.capture(eventName, event);
  }

  window.dispatchEvent(
    new CustomEvent("datawhale:analytics", { detail: event }),
  );

  if (import.meta.env.DEV) {
    console.info(`[analytics] ${eventName}`, event);
  }

  sendToConfiguredEndpoint(event);

  return event;
}

function trackReturnVisit(properties) {
  const today = new Date().toISOString().slice(0, 10);

  try {
    const previousVisit = localStorage.getItem(LAST_VISIT_KEY);
    const recordedThisSession = sessionStorage.getItem(
      RETURN_VISIT_SESSION_KEY,
    );

    if (previousVisit && previousVisit !== today && !recordedThisSession) {
      const daysSinceLastVisit = Math.max(
        1,
        Math.round(
          (new Date(today).getTime() - new Date(previousVisit).getTime()) /
            86400000,
        ),
      );

      trackEvent("return_visit", {
        ...properties,
        days_since_last_visit: daysSinceLastVisit,
      });
      sessionStorage.setItem(RETURN_VISIT_SESSION_KEY, "true");
    }

    localStorage.setItem(LAST_VISIT_KEY, today);
  } catch {
    // Return visits are optional when browser storage is unavailable.
  }
}

export function PageViewTracker({ eventName, properties = {} }) {
  useEffect(() => {
    const pageViewKey = `${eventName}:${window.location.pathname}`;
    window.__datawhaleTrackedPageViews =
      window.__datawhaleTrackedPageViews || new Set();

    if (window.__datawhaleTrackedPageViews.has(pageViewKey)) return;

    window.__datawhaleTrackedPageViews.add(pageViewKey);
    syncStoredEvents();
    trackEvent(eventName, properties);
    trackReturnVisit(properties);
  }, [eventName, properties]);

  return (
    <span
      hidden
      aria-hidden="true"
      data-analytics-page-view={eventName}
    />
  );
}

export function TrackedLink({
  eventName,
  eventProperties,
  children,
  onClick,
  ...linkProps
}) {
  return (
    <a
      {...linkProps}
      onClick={(event) => {
        trackEvent(eventName, eventProperties);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
