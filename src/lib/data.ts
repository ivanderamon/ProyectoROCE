import type { NavLink, Stat, StudentReport, InstructionalVideo, Dataset } from './definitions';
import { PlaceHolderImages } from './placeholder-images';
import { Bot, Home, Upload, FileCheck2, FolderKanban } from 'lucide-react';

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
  { href: '/dashboard/proyectos', label: 'Proyectos', icon: FolderKanban },
  { href: '/dashboard/subir-informe', label: 'Subir Informe', icon: Upload },
  { href: '/dashboard/validar-informes', label: 'Validar Informes', icon: FileCheck2 },
  { href: '/dashboard/asistente-ia', label: 'Asistente IA', icon: Bot },
];

export const datasets: Dataset[] = [
  { id: 'ds1', title: 'Uso de dispositivos móviles en el recreo', school: 'IES Mediterráneo', theme: 'Salud', course: '3º ESO', publishedDate: '2023-05-15' },
  { id: 'ds2', title: 'Hábitos de reciclaje en el centro', school: 'Colegio Cervantes', theme: 'Sostenibilidad', course: '4º ESO', publishedDate: '2023-04-22' },
  { id: 'ds3', title: 'Preferencia de actividades extraescolares', school: 'IES El Palmeral', theme: 'Social', course: '1º Bachillerato', publishedDate: '2023-06-01' },
  { id: 'ds4', title: 'Análisis del rendimiento en matemáticas vs. lengua', school: 'Liceo Francés', theme: 'Académico', course: '2º ESO', publishedDate: '2023-03-10' },
  { id: 'ds5', title: 'Consumo de snacks y bebidas en el instituto', school: 'IES Mediterráneo', theme: 'Salud', course: '3º ESO', publishedDate: '2023-05-20' },
  { id: 'ds6', title: 'Percepción sobre la carga de deberes', school: 'Colegio Cervantes', theme: 'Académico', course: '4º ESO', publishedDate: '2023-02-18' },
];