import {
  apiErrorSchema,
  contactMessageSchema,
  type ApiError,
  type ContactMessageInput,
} from '@shared/index';

export class ApiClientError extends Error {
  readonly code: string;

  constructor(error: ApiError['error']) {
    super(error.message);
    this.code = error.code;
    this.name = 'ApiClientError';
  }
}

async function readResponse(response: Response): Promise<unknown> {
  const body: unknown = await response.json();

  if (!response.ok) {
    const parsedError = apiErrorSchema.parse(body);
    throw new ApiClientError(parsedError.error);
  }

  return body;
}

export async function submitContact(input: ContactMessageInput): Promise<void> {
  const response = await fetch('/api/v1/messages/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contactMessageSchema.parse(input)),
  });
  await readResponse(response);
}
