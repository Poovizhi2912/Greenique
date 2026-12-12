import type { JSX } from "react";
import type { IconProps } from "@/assets/icons/Icons";

export interface SidebarListItem {
  id: number;
  name: string;
  icon?: ({ active }: IconProps) => JSX.Element;
}

/** @deprecated Use SidebarListItem */
export type listType = SidebarListItem;