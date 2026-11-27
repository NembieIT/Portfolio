import type { ProjectDto } from '@shared/index';
import type { Locale } from '../../i18n/translations';

export interface ProjectCopy {
  title: string;
  description: string;
}

export function getProjectCopy(project: ProjectDto, locale: Locale): ProjectCopy {
  const isVietnamese = locale === 'vi';

  return {
    title: isVietnamese && project.titleVi ? project.titleVi : project.title,
    description:
      isVietnamese && project.descriptionVi ? project.descriptionVi : project.description,
  };
}
