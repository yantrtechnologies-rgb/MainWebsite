import { useEffect, useState, useCallback } from "react";
import api from "@/lib/api";
import snapshot from "@/data/catalogSnapshot.json";

const backendUrl = import.meta.env.REACT_APP_BACKEND_URL || "";

export const imgUrl = (src) => (src && src.startsWith("/api/") ? `${backendUrl}${src}` : src);

const catalogItems = (payload, kind) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.[kind])) return payload[kind];
  return [];
};

// Public pages start from the copy saved at build time (scripts/snapshot-catalog.mjs)
// and then show the live list. The admin panel passes { useSnapshot: false } so it
// only ever lists what is really in the database.
export const useCatalog = (kind, { useSnapshot = true } = {}) => {
  const saved = (useSnapshot && snapshot[kind]) || [];
  const [items, setItems] = useState(saved);
  const [loading, setLoading] = useState(!saved.length);
  const reload = useCallback(async () => {
    try {
      const { data } = await api.get(`/catalog/${kind}`);
      // A failed request or a wrapped API response must never replace the list
      // with an object: every catalog consumer renders this value as an array.
      setItems(catalogItems(data, kind));
    } catch {
      // Keep what is already on screen when the API cannot be reached.
    } finally {
      setLoading(false);
    }
  }, [kind]);
  useEffect(() => { reload(); }, [reload]);
  return { items, loading, reload };
};
