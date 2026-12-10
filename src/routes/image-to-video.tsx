import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/kronos/workspace";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/image-to-video")({head:()=>pageHead("Imagen a video","Convierte tus ideas de imagen a video en un proyecto."),component:()=><Workspace task="image-video"/>});
