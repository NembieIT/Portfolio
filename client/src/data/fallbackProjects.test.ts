import { describe, expect, it } from 'vitest';
import { FALLBACK_PROJECTS } from './fallbackProjects';

describe('fallback projects', () => {
  it('contains the three seeded projects in order', () => {
    expect(FALLBACK_PROJECTS.map((project) => project.title)).toEqual([
      'ChatTime',
      'SmartChefAI',
      'Task Manager',
    ]);
  });

  it('keeps the seeded categories, stacks and repository links', () => {
    expect(
      FALLBACK_PROJECTS.map(({ category, tech, githubUrl, accent }) => ({
        category,
        tech,
        githubUrl,
        accent,
      })),
    ).toEqual([
      {
        category: 'Web App',
        tech: 'ReactJS • ExpressJS • MongoDB',
        githubUrl: 'https://github.com/NembieIT/ChatTime',
        accent: 'primary',
      },
      {
        category: 'Python + AI',
        tech: 'ReactJS • Python • YOLOv8',
        githubUrl: 'https://github.com/NembieIT/CT239E---Smart-Chef-AI',
        accent: 'secondary',
      },
      {
        category: 'Web App CRUD · JWT',
        tech: 'ReactJS • Zustand • Spring Boot • MySQL • Docker',
        githubUrl: 'https://github.com/NembieIT/TaskManager_CT240',
        accent: 'inverse-primary',
      },
    ]);
  });

  it('keeps the bilingual Task Manager copy', () => {
    const taskManager = FALLBACK_PROJECTS[2];
    expect(taskManager?.titleVi).toBe('Quản lý công việc');
    expect(taskManager?.descriptionVi).toContain('ReactJS + Zustand');
  });
});
