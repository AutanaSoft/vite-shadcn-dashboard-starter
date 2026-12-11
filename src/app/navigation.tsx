import { HouseIcon } from "lucide-react"

import type { NavigationItem } from "@/components/nav-main"
import { homePaths } from "@/features/home/paths"

export const mainNavigation: NavigationItem[] = [{ title: "Home", url: homePaths.home, icon: <HouseIcon /> }]

export const userNavigation: NavigationItem[] = []
