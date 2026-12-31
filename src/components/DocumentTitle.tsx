"use client";

import { useEffect } from "react";
import { pageTitle } from "@/config/site";

export function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = pageTitle(title);
  }, [title]);
  return null;
}
