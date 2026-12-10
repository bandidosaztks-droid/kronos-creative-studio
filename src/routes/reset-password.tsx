import { createFileRoute } from "@tanstack/react-router";
import { ResetPassword } from "@/components/kronos/account";
import { pageHead } from "@/lib/kronos/i18n";
export const Route = createFileRoute("/reset-password")({head:()=>pageHead("Restablecer contraseña","Recupera el acceso seguro a tu cuenta KRONOS AI."),component:()=><ResetPassword/>});
