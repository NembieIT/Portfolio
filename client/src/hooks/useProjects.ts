import { useCallback, useEffect, useState } from 'react';
import type { ProjectDto } from '@shared/index';
import { FALLBACK_PROJECTS } from '../data/fallbackProjects';
import { getProjects } from '../lib/api';

export type ProjectsState =
  { status: 'loading' } | { status: 'ready'; projects: ProjectDto[]; source: 'api' | 'fallback' };

export function useProjects() {
  const [state, setState] = useState<ProjectsState>({ status: 'loading' });

  const reload = useCallback(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    getProjects()
      .then(({ data }) => {
        if (!cancelled) setState({ status: 'ready', projects: data, source: 'api' });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          status: 'ready',
          projects: [...FALLBACK_PROJECTS],
          source: 'fallback',
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => reload(), [reload]);

  return { state, reload };
}
