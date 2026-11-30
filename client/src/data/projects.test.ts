import { describe, expect, it } from 'vitest';
import { PROJECTS } from './projects';

describe('hardcoded projects', () => {
  it('contains the four projects in order', () => {
    expect(PROJECTS.map((project) => project.title)).toEqual([
      'ChatTime',
      'SmartChefAI',
      'Task Manager',
      'Bookstore with RAG-Based Semantic Search',
    ]);
  });

  it('keeps the expected categories, stacks and repository links', () => {
    expect(
      PROJECTS.map(({ category, tech, githubUrl, accent }) => ({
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
      {
        category: 'E-commerce + RAG',
        tech: 'Spring Boot • Java 21 • React 19 • PostgreSQL • Qdrant • Spring AI',
        githubUrl: 'https://github.com/phanphu399/bookstore-system',
        accent: 'secondary',
      },
    ]);
  });

  it('keeps the bilingual Task Manager copy', () => {
    const taskManager = PROJECTS[2];
    expect(taskManager?.titleVi).toBe('Quản lý công việc');
    expect(taskManager?.descriptionVi).toContain('ReactJS + Zustand');
  });

  it('describes the bookstore RAG features in both languages', () => {
    const bookstore = PROJECTS[3];
    expect(bookstore?.titleVi).toBe('BookStore kết hợp tìm kiếm RAG');
    expect(bookstore?.description).toContain('semantic search');
    expect(bookstore?.description).toContain('RAG-based PDF Q&A');
    expect(bookstore?.descriptionVi).toContain('tìm kiếm ngữ nghĩa');
    expect(bookstore?.descriptionVi).toContain('RAG');
  });
});
