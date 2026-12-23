"use client";

import React, { use } from "react";
import { notFound } from "next/navigation";
import { getGameBySlug } from "@/data/gamesCatalog";
import { ThreeDPopUpLab } from "@/components/ThreeDPopUpLab";

export default function PlayGamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return <ThreeDPopUpLab game={game} />;
}
