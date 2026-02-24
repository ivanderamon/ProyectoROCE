"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { statisticalReportAssistant, StatisticalReportAssistantOutput } from '@/ai/flows/statistical-report-assistant';
import { qaAssistant, QAAssistantOutput } from '@/ai/flows/qa-assistant';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Bot, FileText, ListChecks, Loader2, Send } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Schema for Report Analyzer
const reportFormSchema = z.object({
  reportContent: z.string().min(100, "El informe debe tener al menos 100 caracteres para un análisis efectivo."),
});

// Schema for Q&A Assistant
const qaFormSchema = z.object({
  question: z.string().min(5, "La pregunta es muy corta."),
});

// Component for Report Analyzer
function ReportAnalyzer() {
  const { toast } = useToast();
  const [result, setResult] = useState<StatisticalReportAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof reportFormSchema>>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      reportContent: "",
    },
  });

  async function onSubmit(values: z.infer<typeof reportFormSchema>) {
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
                <FileText />
                Analizador de Informes
            </CardTitle>
            <CardDescription>
              Pega el contenido de tu informe estadístico para recibir sugerencias estructurales y feedback preliminar.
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
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analizando...</> : "Analizar Informe"}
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
              Aquí se mostrarán las sugerencias de la IA.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && <div className="flex items-center justify-center h-64"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>}
            {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
            {result && (
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1"><AccordionTrigger><ListChecks className="mr-2"/> Sugerencias Estructurales</AccordionTrigger><AccordionContent><ul className="list-disc space-y-2 pl-6">{result.structuralSuggestions.map((suggestion, i) => <li key={i}>{suggestion}</li>)}</ul></AccordionContent></AccordionItem>
                <AccordionItem value="item-2"><AccordionTrigger><FileText className="mr-2"/> Feedback Preliminar</AccordionTrigger><AccordionContent>{result.preliminaryFeedback}</AccordionContent></AccordionItem>
                <AccordionItem value="item-3"><AccordionTrigger><ListChecks className="mr-2"/> Secciones Faltantes</AccordionTrigger><AccordionContent>{result.missingSections.length > 0 ? (<ul className="list-disc space-y-2 pl-6">{result.missingSections.map((section, i) => <li key={i}>{section}</li>)}</ul>) : (<p>¡Buen trabajo! No parece faltar ninguna sección principal.</p>)}</AccordionContent></AccordionItem>
              </Accordion>
            )}
            {!isLoading && !result && !error && <div className="text-center text-muted-foreground py-16"><p>Los resultados aparecerán aquí.</p></div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


// Component for Q&A Assistant
function QandAAssistant() {
  const [answer, setAnswer] = useState<QAAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

   const form = useForm<z.infer<typeof qaFormSchema>>({
    resolver: zodResolver(qaFormSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(values: z.infer<typeof qaFormSchema>) {
    setIsLoading(true);
    setAnswer(null);
    setError(null);
    try {
      const result = await qaAssistant(values);
      setAnswer(result);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "Ocurrió un error desconocido.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }
  
  return (
     <div className="flex flex-col h-[calc(100vh-10rem)]">
        <CardContent className="flex-1 overflow-auto p-4">
            <div className="space-y-4">
                {!answer && !isLoading && !error && (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                            <Bot className="h-16 w-16 mx-auto text-muted-foreground" />
                            <p className="mt-4 text-muted-foreground">Pregúntame cualquier cosa sobre estadística o el Proyecto ROCE.</p>
                        </div>
                    </div>
                )}
                {isLoading && <div className="flex items-center gap-2"><Loader2 className="h-6 w-6 animate-spin text-primary" /><p>Pensando...</p></div>}
                {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
                {answer && (
                    <div className="p-4 bg-secondary rounded-lg">
                        <p>{answer.answer}</p>
                    </div>
                )}
            </div>
        </CardContent>
        <CardFooter className="p-4 border-t">
             <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="w-full flex items-center gap-2">
                <FormField
                  control={form.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input placeholder="Ej: ¿Qué es una desviación estándar?" {...field} disabled={isLoading} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="icon" disabled={isLoading}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Form>
        </CardFooter>
     </div>
  )
}

export default function AsistenteIAPage() {
  return (
    <div>
        <div className="space-y-2 mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Asistente de IA</h1>
            <p className="text-muted-foreground">
                Usa la inteligencia artificial para mejorar tus informes o para resolver tus dudas.
            </p>
        </div>
      <Tabs defaultValue="qa" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="qa">Preguntas y Respuestas</TabsTrigger>
          <TabsTrigger value="report">Análisis de Informes</TabsTrigger>
        </TabsList>
        <TabsContent value="qa">
            <Card>
                <QandAAssistant />
            </Card>
        </TabsContent>
        <TabsContent value="report">
            <ReportAnalyzer />
        </TabsContent>
      </Tabs>
    </div>
  );
}