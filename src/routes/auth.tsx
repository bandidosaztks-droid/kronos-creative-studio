import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/kronos/account";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/auth")({head:()=>pageHead("Iniciar sesión","Accede a tu espacio creativo privado."),component:()=><AuthPage/>});
