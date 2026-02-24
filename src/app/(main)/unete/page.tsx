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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Por favor, introduce un email válido."),
  role: z.enum(["profesor", "alumno", "agente"]),
  message: z.string().optional(),
})

export default function UnetePage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        toast({
            title: "¡Formulario enviado!",
            description: "Gracias por tu interés. Nos pondremos en contacto contigo pronto.",
        })
        form.reset()
    }

    return (
        <div className="container mx-auto px-4 py-12 md:px-6">
            <div className="max-w-3xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Únete a la Red</CardTitle>
                        <CardDescription className="text-lg">
                           Rellena el formulario para formar parte del Proyecto ROCE, ya seas un centro, un profesor, un alumno voluntario o un agente de la comunidad.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nombre del Centro / Persona</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Ej: IES Mediterráneo" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email de Contacto</FormLabel>
                                            <FormControl>
                                                <Input type="email" placeholder="ejemplo@email.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="role"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Rol</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Selecciona tu rol" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="profesor">Profesor/a</SelectItem>
                                                    <SelectItem value="alumno">Alumno/a Voluntario/a</SelectItem>
                                                    <SelectItem value="agente">Agente de la Comunidad</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormDescription>
                                                Indícanos cómo quieres participar en el proyecto.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Mensaje (Opcional)</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Cuéntanos más sobre ti o tu centro..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" className="w-full sm:w-auto">Enviar solicitud</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
