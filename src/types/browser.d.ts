/**
 * Type definitions for Firefox WebExtensions API
 */

declare global {
  const browser: {
    storage: {
      local: {
        get(keys?: string | string[] | Record<string, any>): Promise<Record<string, any>>;
        set(items: Record<string, any>): Promise<void>;
        remove(keys: string | string[]): Promise<void>;
        clear(): Promise<void>;
      };
    };
    runtime: {
      getURL(path: string): string;
      onMessage: {
        addListener(callback: (message: any, sender: any, sendResponse: any) => boolean | void): void;
      };
    };
    tabs: {
      query(queryInfo: Record<string, any>): Promise<any[]>;
      sendMessage(tabId: number, message: any): Promise<any>;
    };
  };
}

export {};
