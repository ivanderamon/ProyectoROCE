import type { NavLink, Stat, Dataset, StudentReport, InstructionalVideo } from './definitions';
import { PlaceHolderImages } from './placeholder-images';
import { Bot, Home, Upload, FileCheck2 } from 'lucide-react';

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/datos", label: "Datos Abiertos" },
  { href: "/informes", label: "Informes" },
  { href: "/aula-invertida", label: "Aula Invertida" },
];

export const stats: Stat[] = [
  { value: '30+', label: 'Centros unidos' },
  { value: '150+', label: 'Informes publicados' },
  { value: '500+', label: 'Alumnos participantes' },
  { value: '3', label: 'Temáticas de estudio' },
];

export const datasets: Dataset[] = [
  { id: '1', title: 'Pasos diarios vs. Horas de pantalla', school: 'IES Mediterráneo', theme: 'Salud Digital', course: '3º ESO', publishedDate: '2023-10-15' },
  { id: '2', title: 'Uso de transporte sostenible al instituto', school: 'Colegio Cervantes', theme: 'Sostenibilidad', course: '4º ESO', publishedDate: '2023-10-12' },
  { id: '3', title: 'Nivel de actividad física semanal', school: 'IES El Palmeral', theme: 'Salud', course: '2º ESO', publishedDate: '2023-10-10' },
  { id: '4', title: 'Reciclaje de residuos en hogares', school: 'Liceo Francés', theme: 'Sostenibilidad', course: '1º Bach', publishedDate: '2023-10-05' },
  { id: '5', title: 'Horas de sueño y rendimiento académico', school: 'IES Mediterráneo', theme: 'Salud', course: '1º Bach', publishedDate: '2023-10-02' },
  { id: '6', title: 'Consumo de agua en el centro educativo', school: 'Colegio Cervantes', theme: 'Sostenibilidad', course: '3º ESO', publishedDate: '2023-09-28' },
];

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];

export const studentReports: StudentReport[] = [
  { id: 'sr1', title: 'Correlación entre uso de redes sociales y ansiedad', school: 'IES Mediterráneo', tags: ['#SaludDigital', '#Ansiedad'], ...getImage('report-1') },
  { id: 'sr2', title: 'Impacto de la dieta en la concentración', school: 'Colegio Cervantes', tags: ['#Salud', '#Nutricion'], ...getImage('report-2') },
  { id: 'sr3', title: 'Análisis de la huella de carbono del alumnado', school: 'IES El Palmeral', tags: ['#Sostenibilidad', '#Transporte'], ...getImage('report-3') },
  { id: 'sr4', title: 'Efectividad de las campañas de reciclaje', school: 'Liceo Francés', tags: ['#Sostenibilidad', '#Reciclaje'], ...getImage('report-4') },
  { id: 'sr5', title: 'Estudio sobre el sedentarismo en adolescentes', school: 'IES Mediterráneo', tags: ['#Salud', '#Deporte'], ...getImage('report-5') },
  { id: 'sr6', title: 'Visualización de datos de consumo energético', school: 'Colegio Cervantes', tags: ['#Sostenibilidad', '#Energia'], ...getImage('report-6') },
];

export const instructionalVideos: InstructionalVideo[] = [
  { id: 'iv1', title: 'Primeros pasos con Hojas de Cálculo', description: 'Aprende a organizar tus datos y usar fórmulas básicas.', ...getImage('video-1') },
  { id: 'iv2', title: 'Cómo crear un Diagrama de Caja (Box Plot)', description: 'Visualiza la distribución de tus datos de forma profesional.', ...getImage('video-2') },
  { id: 'iv3', title: 'Calculando la Media, Mediana y Moda', description: 'Entiende las principales medidas de tendencia central.', ...getImage('video-3') },
  { id: 'iv4', title: 'Interpretación de Gráficos y Datos', description: 'Descubre las historias que se esconden detrás de los números.', ...getImage('video-4') },
];

export const dashboardNavLinks: NavLink[] = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/dashboard/asistente-ia', label: 'Asistente IA', icon: Bot },
  { href: '#', label: 'Subir Informe', icon: Upload },
  { href: '#', label: 'Validar Informes', icon: FileCheck2 },
];
