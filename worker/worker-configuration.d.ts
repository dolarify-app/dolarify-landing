// shortcut: minimal ambient types for the two bindings in use;
// run `npx wrangler types` and replace this file if more bindings are added.
declare interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

declare interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

declare interface ScheduledEvent {
  cron: string;
  scheduledTime: number;
}
