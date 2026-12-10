import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/kronos/workspace";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/create-image")({head:()=>pageHead("Crear imágenes","Explora tus ideas con vistas previas de imágenes."),component:()=><Workspace task="image"/>});
