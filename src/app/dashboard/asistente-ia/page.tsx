"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { statisticalReportAssistant, StatisticalReportAssistantOutput } from '@/ai/flows/statistical-report-assistant';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Bot, FileText, ListChecks, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  reportContent: z.string().min(100, "El informe debe tener al menos 100 caracteres para un análisis efectivo."),
});

export default function AsistenteIAPage() {
  const { toast } = useToast();
  const [result, setResult] = useState<StatisticalReportAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reportContent: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const analysis = await statisticalReportAssistant(values);
      setResult(analysis);
      toast({
        title: "Análisis completado",
        description: "La IA ha revisado tu informe. Revisa las sugerencias a continuación.",
      })
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "Ocurrió un error desconocido.";
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Error en el análisis',
        description: 'Hubo un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot />
              Asistente IA para Informes
            </CardTitle>
            <CardDescription>
              Pega el contenido de tu informe estadístico para recibir sugerencias estructurales y feedback preliminar de nuestra IA.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="reportContent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contenido del informe</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Pega aquí el borrador de tu informe..."
                          className="min-h-[300px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analizando...
                    </>
                  ) : "Analizar con IA"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <Card className="min-h-[500px]">
          <CardHeader>
            <CardTitle>Resultados del Análisis</CardTitle>
            <CardDescription>
              Aquí se mostrarán las sugerencias de la IA una vez que analices tu informe.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {result && (
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <ListChecks className="mr-2"/> Sugerencias Estructurales
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-2 pl-6">
                      {result.structuralSuggestions.map((suggestion, i) => <li key={i}>{suggestion}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>
                    <FileText className="mr-2"/> Feedback Preliminar
                  </AccordionTrigger>
                  <AccordionContent>
                    {result.preliminaryFeedback}
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-3">
                  <AccordionTrigger>
                    <ListChecks className="mr-2"/> Secciones Faltantes
                  </AccordionTrigger>
                  <AccordionContent>
                     {result.missingSections.length > 0 ? (
                       <ul className="list-disc space-y-2 pl-6">
                         {result.missingSections.map((section, i) => <li key={i}>{section}</li>)}
                       </ul>
                     ) : (
                       <p>¡Buen trabajo! No parece faltar ninguna sección principal.</p>
                     )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
            {!isLoading && !result && !error && (
              <div className="text-center text-muted-foreground py-16">
                <p>Los resultados aparecerán aquí.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
