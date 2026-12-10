import { createFileRoute } from "@tanstack/react-router";
import { VideoEditor } from "@/components/kronos/workspace";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/video-editor")({head:()=>pageHead("Editor de video","Planifica una línea de tiempo y exporta el plan."),component:()=><VideoEditor/>});
