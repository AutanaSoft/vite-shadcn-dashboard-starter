import { ChartAreaInteractive } from "@/features/home/components/chart-area-interactive"
import { DataTable } from "@/features/home/components/data-table"
import { SectionCards } from "@/features/home/components/section-cards"
import data from "@/features/home/data.json"
import { HomeTemplate } from "@/features/home/templates/home-template"

export function HomePage() {
  return <HomeTemplate stats={<SectionCards />} chart={<ChartAreaInteractive />} table={<DataTable data={data} />} />
}
