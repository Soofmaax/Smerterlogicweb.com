interface IndexingEnv {
  SLW_PUBLIC_INDEXING?: string;
}

export function getIndexingRoute(request: Request, env: IndexingEnv): Response | "public-page" | null;
export function enableIndexingOnPublicResponse(response: Response): Response;
