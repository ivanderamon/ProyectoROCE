export type NavLink = {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export type Stat = {
  value: string;
  label: string;
};

export type Dataset = {
  id: string;
  title: string;
  school: string;
  theme: string;
  course: string;
  publishedDate: string;
};

export type StudentReport = {
  id: string;
  title: string;
  school: string;
  tags: string[];
  imageUrl: string;
  imageHint: string;
};

export type InstructionalVideo = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type StudyProject = {
  id: string;
  slug: string;
  title: string;
  description: string;
  enunciado: string;
  schoolCount: number;
  studentCount: number;
  videoIds: string[];
  datasetTheme: string;
  resources: { name: string; url: string }[];
  imageUrl: string;
  imageHint: string;
};
