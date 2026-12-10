import {createFileRoute} from "@tanstack/react-router";
import { Credits } from "@/components/kronos/account";
import {pageHead} from "@/lib/kronos/i18n";
export const Route=createFileRoute("/_authenticated/credits")({head:()=>pageHead("Créditos y planes","Tu espacio privado de créditos y planes en KRONOS AI."),component:()=> <Credits/>});
