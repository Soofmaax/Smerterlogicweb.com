interface IndexingEnv {
  SLW_PUBLIC_INDEXING?: string;
}

interface RobotsElement {
  getAttribute(name: string): string | null;
  remove(): void;
}

interface IndexingRewriter {
  on(selector: string, handler: { element(element: RobotsElement): void }): IndexingRewriter;
  transform(response: Response): Response;
}

export function getIndexingRoute(request: Request, env: IndexingEnv): Response | "public-page" | null;
export function enableIndexingOnPublicResponse(
  request: Request,
  response: Response,
  createRewriter?: () => IndexingRewriter,
): Response;
