import bookstoreImg from '../../pics/bookstore.jpg';
import chattimeImg from '../../pics/chattime.jpg';
import smartchefImg from '../../pics/smartchef.jpg';
import taskmanageImg from '../../pics/taskmanage.jpg';

export const PROJECT_IMAGES: Readonly<Record<string, string>> = {
  ChatTime: chattimeImg,
  SmartChefAI: smartchefImg,
  'Task Manager': taskmanageImg,
  'Bookstore with RAG-Based Semantic Search': bookstoreImg,
};

export function resolveProjectImage(title: string, fallbackUrl: string): string {
  return PROJECT_IMAGES[title] ?? fallbackUrl;
}
