"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function AdminShortcut() {
  const router = useRouter();
  useEffect(() => {
    const shortcut = "sahuadmin";
    let matched = 0;
    let previousKeyAt = 0;
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        (target instanceof HTMLElement &&
          (target.isContentEditable ||
            target.closest("input, textarea, select, [role='textbox']")))
      ) {
        matched = 0;
        return;
      }
      const now = Date.now();
      if (now - previousKeyAt > 5000) matched = 0;
      previousKeyAt = now;
      const key = event.key.toLowerCase();
      matched =
        key === shortcut[matched] ? matched + 1 : key === shortcut[0] ? 1 : 0;
      if (matched === shortcut.length) {
        matched = 0;
        router.push("/admin");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [router]);
  return null;
}
