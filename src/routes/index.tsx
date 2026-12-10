import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/kronos/dashboard";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/")({head:()=>pageHead("Inicio","Tu estudio creativo privado para imágenes y video."),component:()=><Dashboard/>});
