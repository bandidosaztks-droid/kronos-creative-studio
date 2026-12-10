import {createFileRoute} from "@tanstack/react-router";
import { Projects } from "@/components/kronos/projects";
import {pageHead} from "@/lib/kronos/i18n";
export const Route=createFileRoute("/_authenticated/projects")({head:()=>pageHead("Mis proyectos","Tu espacio privado de mis proyectos en KRONOS AI."),component:()=> <Projects/>});
