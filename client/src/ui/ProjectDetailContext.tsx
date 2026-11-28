import type { ProjectDto } from '@shared/index';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface ProjectDetailContextValue {
  activeProject: ProjectDto | null;
  openProjectDetail: (project: ProjectDto) => void;
  closeProjectDetail: () => void;
}

const ProjectDetailContext = createContext<ProjectDetailContextValue | null>(null);

export function ProjectDetailProvider({ children }: { children: ReactNode }) {
  const [activeProject, setActiveProject] = useState<ProjectDto | null>(null);

  const openProjectDetail = useCallback((project: ProjectDto) => {
    setActiveProject(project);
  }, []);

  const closeProjectDetail = useCallback(() => {
    setActiveProject(null);
  }, []);

  const value = useMemo(
    () => ({ activeProject, openProjectDetail, closeProjectDetail }),
    [activeProject, openProjectDetail, closeProjectDetail],
  );

  return (
    <ProjectDetailContext.Provider value={value}>{children}</ProjectDetailContext.Provider>
  );
}

export function useProjectDetail(): ProjectDetailContextValue {
  const context = useContext(ProjectDetailContext);
  if (!context) {
    throw new Error('useProjectDetail must be used within a ProjectDetailProvider');
  }
  return context;
}
