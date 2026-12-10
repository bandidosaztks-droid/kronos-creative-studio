import {createFileRoute} from "@tanstack/react-router";
import { ControlCenter } from "@/components/kronos/control";
import {pageHead} from "@/lib/kronos/i18n";
import { ownerOverview } from "@/lib/kronos/studio.functions";
export const Route=createFileRoute("/_authenticated/control-center")({loader:()=>ownerOverview(),head:()=>pageHead("Centro de control","Tu espacio privado de centro de control en KRONOS AI."),component:()=> <ControlCenter/>});
