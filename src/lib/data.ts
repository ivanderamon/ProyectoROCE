import type { NavLink, Stat, StudentReport, InstructionalVideo, Dataset, StudyProject } from './definitions';
import { PlaceHolderImages } from './placeholder-images';
import { Bot, Home, Upload, FileCheck2, FolderKanban } from 'lucide-react';

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/estudios", label: "Proyectos" },
  { href: "/sobre-nosotros", label: "Sobre Nosotros" },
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
  { id: 'ds7', title: 'Uso de pantallas vs. Actividad física (Clase A)', school: 'IES El Palmeral', theme: 'Salud', course: '3º ESO', publishedDate: '2024-01-10' },
  { id: 'ds8', title: 'Uso de pantallas vs. Actividad física (Clase B)', school: 'Liceo Francés', theme: 'Salud', course: '3º ESO', publishedDate: '2024-01-11' },
  { id: 'ds9', title: 'Uso de pantallas vs. Actividad física (Clase C)', school: 'Colegio Cervantes', theme: 'Salud', course: '3º ESO', publishedDate: '2024-01-12' },
];

export const studyProjects: StudyProject[] = [
  {
    id: "proj4",
    slug: "relacion-pantallas-sedentarismo",
    title: "¿Te paralizan las pantallas? Relación entre el tiempo de uso de pantallas y el sedentarismo",
    description: "Una investigación profunda sobre cómo el tiempo frente a las pantallas se correlaciona con los niveles de actividad física en adolescentes.",
    enunciado: "Este proyecto busca que los alumnos investiguen la relación entre dos variables muy presentes en su día a día: el uso de dispositivos electrónicos y el sedentarismo. A través de encuestas y registros de actividad, los estudiantes recopilarán datos anónimos, los organizarán en hojas de cálculo y utilizarán herramientas estadísticas para determinar si existe una correlación. El objetivo es que aprendan a plantear una hipótesis, analizar datos bivariados y presentar sus conclusiones de forma crítica.",
    schoolCount: 12,
    studentCount: 250,
    videoIds: ["iv1", "iv2", "iv4"],
    datasetTheme: "Salud",
    resources: [
      { name: "Enunciado Detallado (PDF)", url: "#" },
      { name: "Plantilla para Registro de Actividad", url: "#" },
      { name: "Guía para el Análisis de Correlación", url: "#" },
    ],
    imageUrl: getImage('study-4').imageUrl,
    imageHint: getImage('study-4').imageHint
  },
  {
    id: "proj1",
    slug: "analisis-calidad-aire",
    title: "Análisis de la Calidad del Aire en Entornos Urbanos",
    description: "Estudio comparativo de la calidad del aire en diferentes zonas de la ciudad y su correlación con el tráfico y zonas verdes.",
    enunciado: "El objetivo de este proyecto es que los estudiantes aprendan a recopilar, analizar y visualizar datos medioambientales. Utilizando sensores o datasets públicos, los alumnos investigarán cómo factores como el tráfico, la densidad de población y la presencia de parques afectan a la calidad del aire. Deberán formular una hipótesis, recoger y limpiar datos, realizar un análisis estadístico básico (medias, comparaciones) y presentar sus conclusiones en un informe con gráficos.",
    schoolCount: 5,
    studentCount: 75,
    videoIds: ["iv1", "iv4"],
    datasetTheme: "Sostenibilidad",
    resources: [
      { name: "Enunciado del Proyecto (PDF)", url: "#" },
      { name: "Glosario de Términos Medioambientales", url: "#" },
      { name: "Guía de Análisis de Datos", url: "#" },
    ],
    imageUrl: getImage('study-1').imageUrl,
    imageHint: getImage('study-1').imageHint
  },
  {
    id: "proj2",
    slug: "impacto-tiempo-pantalla",
    title: "Impacto del Tiempo de Pantalla en el Rendimiento Académico",
    description: "Investigación sobre cómo las horas dedicadas a dispositivos electrónicos afectan a las calificaciones y la concentración.",
    enunciado: "En este proyecto, los alumnos explorarán la posible correlación entre el tiempo de uso de pantallas (móviles, ordenadores, TV) y el rendimiento académico. Los estudiantes diseñarán una encuesta, recopilarán datos de sus compañeros (de forma anónima), y analizarán los resultados buscando patrones. Aprenderán sobre encuestas, variables, diagramas de dispersión y cómo interpretar una correlación.",
    schoolCount: 8,
    studentCount: 120,
    videoIds: ["iv1", "iv2", "iv3"],
    datasetTheme: "Salud",
    resources: [
      { name: "Enunciado del Proyecto (PDF)", url: "#" },
      { name: "Modelo de Encuesta", url: "#" },
      { name: "Guía de Correlación Simple", url: "#" },
    ],
    imageUrl: getImage('study-2').imageUrl,
    imageHint: getImage('study-2').imageHint
  },
  {
    id: "proj3",
    slug: "habitos-consumo-desperdicio-alimentos",
    title: "Hábitos de Consumo y Desperdicio de Alimentos",
    description: "Análisis de los patrones de consumo de alimentos en los hogares y la cantidad de comida que se desperdicia semanalmente.",
    enunciado: "Este proyecto de ciencia ciudadana busca concienciar sobre el desperdicio de alimentos. Los estudiantes llevarán un diario de consumo y desperdicio en sus hogares durante una semana. Luego, agregarán los datos (anónimamente) para analizar los tipos de alimentos que más se desperdician, las posibles causas y el impacto económico. El proyecto abarca la recogida de datos, el cálculo de porcentajes y la creación de gráficos de barras o circulares para comunicar los hallazgos.",
    schoolCount: 3,
    studentCount: 45,
    videoIds: ["iv1", "iv3"],
    datasetTheme: "Social",
    resources: [
      { name: "Enunciado del Proyecto (PDF)", url: "#" },
      { name: "Diario de Registro de Alimentos", url: "#" },
    ],
    imageUrl: getImage('study-3').imageUrl,
    imageHint: getImage('study-3').imageHint
  }
];
