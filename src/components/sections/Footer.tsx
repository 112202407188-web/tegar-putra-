"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { KineticLabel, KineticLink } from "@/components/ui/KineticLink";
import { profile } from "@/data/profile";

/**
 * The year is read on the client: with Cache Components, `new Date()` during
 * prerender is not allowed. The server snapshot falls back to the build year.
 */
const BUILD_YEAR = 2026;
const noopSubscribe = () => () => {};
const useCurrentYear = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );

export function Footer() {
  const year = useCurrentYear();
  const { navigate } = useSmoothScroll();

  return (
    <footer data-theme="lime" className="bg-lime text-forest">
      <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold">
          © {year} {profile.name}. Hak cipta dilindungi.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <KineticLink href={`mailto:${profile.email}`} className="eyebrow">
            Email
          </KineticLink>
          <KineticLink href={profile.phone.whatsappUrl} external className="eyebrow">
            WhatsApp
          </KineticLink>
          <button
            type="button"
            onClick={() => navigate("#top")}
            className="group/kinetic eyebrow inline-flex items-center gap-1.5"
          >
            <KineticLabel>Kembali ke atas</KineticLabel>
            <ArrowUp aria-hidden="true" size={13} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
