import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/kronos/account";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/privacy")({head:()=>pageHead("Privacidad","Información sobre privacidad y tus archivos en KRONOS AI."),component:()=><LegalPage privacy/>});
