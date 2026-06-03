/**
 * Senior Dev Tip: Since we want a stateless, zero-login app,
 * we store the document context in memory mapped to a session ID.
 */
export class SimpleStore {
  private static instance: SimpleStore;
  private cache = new Map<string, string>();

  static getInstance() {
    if (!SimpleStore.instance) {
      SimpleStore.instance = new SimpleStore();
    }
    return SimpleStore.instance;
  }

  set(id: string, text: string) {
    this.cache.set(id, text);
    // Auto-clean after 30 mins to respect privacy
    setTimeout(() => this.cache.delete(id), 1800000);
  }

  get(id: string) {
    return this.cache.get(id);
  }
}