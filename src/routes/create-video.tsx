import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/kronos/workspace";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/create-video")({head:()=>pageHead("Crear videos","Planifica videos con un flujo de trabajo transparente."),component:()=><Workspace task="video"/>});
