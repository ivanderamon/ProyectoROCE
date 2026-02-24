"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, Search } from "lucide-react";
import type { Dataset } from "@/lib/definitions";
import { datasets } from "@/lib/data";

export default function DatosAbiertosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");

  const filteredDatasets = useMemo(() => {
    return datasets.filter((dataset) => {
      const searchMatch =
        searchTerm === "" ||
        dataset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dataset.school.toLowerCase().includes(searchTerm.toLowerCase());
      const themeMatch =
        selectedTheme === "all" || dataset.theme === selectedTheme;
      const courseMatch =
        selectedCourse === "all" || dataset.course === selectedCourse;
      return searchMatch && themeMatch && courseMatch;
    });
  }, [searchTerm, selectedTheme, selectedCourse]);

  const uniqueThemes = useMemo(() => {
    const themes = new Set(datasets.map((d) => d.theme));
    return Array.from(themes).sort();
  }, []);

  const uniqueCourses = useMemo(() => {
    const courses = new Set(datasets.map((d) => d.course));
    return Array.from(courses).sort();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Datos Abiertos
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explora y descarga datasets anonimizados de otros centros educativos
          para tus proyectos de estadística. Filtra por temática o curso para
          encontrar los datos que necesitas.
        </p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Buscar por título o centro..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedTheme} onValueChange={setSelectedTheme}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Temática" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las temáticas</SelectItem>
            {uniqueThemes.map((theme) => (
              <SelectItem key={theme} value={theme}>
                {theme}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Curso" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los cursos</SelectItem>
            {uniqueCourses.map((course) => (
              <SelectItem key={course} value={course}>
                {course}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título del Dataset</TableHead>
              <TableHead className="hidden md:table-cell">
                Centro Educativo
              </TableHead>
              <TableHead className="hidden sm:table-cell">Temática</TableHead>
              <TableHead className="hidden lg:table-cell">Curso</TableHead>
              <TableHead className="text-right">Acción</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDatasets.length > 0 ? (
              filteredDatasets.map((dataset) => (
                <TableRow key={dataset.id}>
                  <TableCell className="font-medium">{dataset.title}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {dataset.school}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {dataset.theme}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">
                    {dataset.course}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Descargar</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24">
                  No se encontraron datasets.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
