import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/kronos/account";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/terms")({head:()=>pageHead("Términos","Información preliminar de términos de KRONOS AI."),component:()=><LegalPage/>});
