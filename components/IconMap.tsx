"use client";

import type { ComponentType } from "react";
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  Globe,
  GraduationCap,
  Headset,
  Heart,
  Layers,
  Lightbulb,
  Mail,
  Megaphone,
  Package,
  PenTool,
  Rocket,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Store,
  Tag,
  Target,
  ThumbsUp,
  TrendingUp,
  Trophy,
  Users,
  Video,
  Wrench,
  Zap,
} from "lucide-react";

type IconComponent = ComponentType<{
  className?: string;
  strokeWidth?: number;
}>;

export const ICONS: Record<string, IconComponent> = {
  Store,
  Megaphone,
  Code2,
  ShoppingBag,
  Headset,
  GraduationCap,
  ShoppingCart,
  Package,
  Layers,
  Video,
  Briefcase,
  Star,
  Tag,
  ThumbsUp,
  Zap,
  Globe,
  Mail,
  Sparkles,
  Rocket,
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Search,
  Award,
  Lightbulb,
  Trophy,
  Heart,
  CheckCircle2,
  PenTool,
  Wrench,
};

export const ICON_NAMES = Object.keys(ICONS).sort();

export function DynIcon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const C = ICONS[name] ?? Star;
  return <C className={className} strokeWidth={strokeWidth} />;
}
