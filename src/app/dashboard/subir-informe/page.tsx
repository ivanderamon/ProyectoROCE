"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload } from "lucide-react"

const formSchema = z.object({
  title: z.string().min(10, "El título debe tener al menos 10 caracteres."),
  school: z.string().min(3, "El nombre del centro es requerido."),
  reportContent: z.string().min(100, "El contenido del informe es muy corto."),
  tags: z.string().min(1, "Añade al menos una etiqueta (separadas por comas)."),
  datasetFile: z.any().optional(), // In a real app, this would be more specific e.g., z.instanceof(File)
})

export default function SubirInformePage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            school: "",
            reportContent: "",
            tags: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        toast({
            title: "¡Informe enviado!",
            description: "Tu informe ha sido enviado para validación. Gracias por contribuir.",
        })
        form.reset()
    }

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight">Subir Nuevo Informe</CardTitle>
                    <CardDescription>
                       Comparte tu Situación de Aprendizaje (SdA) con la comunidad. Rellena los detalles y adjunta los datos si es necesario.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Título del Informe/SdA</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ej: Correlación entre horas de estudio y notas" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="school"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Centro Educativo</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ej: IES Mediterráneo" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="tags"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Etiquetas</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Salud, Sostenibilidad, Académico..." {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            Separa las etiquetas con comas.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="reportContent"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Contenido / Resumen</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Describe tu proyecto, la metodología, resultados y conclusiones..."
                                                className="min-h-[200px]"
                                                {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="datasetFile"
                                render={({ field }) => (
                                     <FormItem>
                                        <FormLabel>Archivo del Dataset (Opcional)</FormLabel>
                                        <FormControl>
                                            <Input type="file" {...form.register("datasetFile")} />
                                        </FormControl>
                                        <FormDescription>
                                            Si quieres compartir tu dataset, súbelo en formato CSV.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" size="lg">
                                <Upload className="mr-2 h-4 w-4" />
                                Enviar para Validación
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}