import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/kronos/workspace";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/edit-image")({head:()=>pageHead("Editar imágenes","Conserva originales y planifica ediciones privadas."),component:()=><Workspace task="edit"/>});
