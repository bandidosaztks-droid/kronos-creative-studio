import {createFileRoute} from "@tanstack/react-router";
import { Settings } from "@/components/kronos/account";
import {pageHead} from "@/lib/kronos/i18n";
export const Route=createFileRoute("/_authenticated/settings")({head:()=>pageHead("Configuración","Tu espacio privado de configuración en KRONOS AI."),component:()=> <Settings/>});
