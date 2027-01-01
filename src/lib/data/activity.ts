import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";

import { createPublicClient } from "@/lib/supabase/public-client";

const FIVE_MINUTES = { revalidate: 300 };

export const getLastPlayed = unstable_cache(
  async () => {
    const {
      SPOTIFY_CLIENT_ID: id,
      SPOTIFY_CLIENT_SECRET: secret,
      SPOTIFY_REFRESH_TOKEN: refresh,
    } = process.env;
    if (!id || !secret || !refresh) return null;

    try {
      const auth = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}` },
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });
      if (!auth.ok) return null;
      const { access_token: token } = (await auth.json()) as { access_token: string };

      const response = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return null;

      const data = (await response.json()) as {
        items?: {
          track: {
            name: string;
            artists: { name: string }[];
            album: { images: { url: string }[] };
            external_urls: { spotify: string };
          };
        }[];
      };
      const track = data.items?.[0]?.track;

      return track
        ? {
            title: track.name,
            artist: track.artists.map((artist) => artist.name).join(", "),
            image: track.album.images[0]?.url ?? null,
            url: track.external_urls.spotify,
          }
        : null;
    } catch {
      console.warn("[portfolio] Listening activity unavailable.");
      return null;
    }
  },
  ["last-played"],
  FIVE_MINUTES,
);

export const getCurrentBook = unstable_cache(
  async () => {
    try {
      const supabase = createPublicClient() as unknown as SupabaseClient;
      const { data, error } = await supabase
        .rpc("public_current_book")
        .abortSignal(AbortSignal.timeout(5000));
      if (error) return null;

      const book = (
        data as { title: string; authors: string; cover_url: string | null }[] | null
      )?.[0];

      return book ?? null;
    } catch {
      console.warn("[portfolio] Reading activity unavailable.");
      return null;
    }
  },
  ["current-book"],
  FIVE_MINUTES,
);
