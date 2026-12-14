declare module "custom-env" {
  export function env(
    environment?: string | boolean,
    directory?: string | null,
    encoding?: BufferEncoding | null,
    defaultEnvFallback?: boolean,
  ): unknown;
}
