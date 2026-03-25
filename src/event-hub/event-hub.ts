import { AppEventType } from './event-hub.types.ts';

type AppEventT = typeof AppEventType[keyof typeof AppEventType]

type Handler = (payload: any) => void;

export class EventHub {
  private static instance: EventHub;
  private listeners: Map<AppEventT, Set<Handler>> = new Map();

  // Singleton pattern so every class shares the same hub
  public static getInstance(): EventHub {
    if (!this.instance) this.instance = new EventHub();
    console.log('EventHub instance accessed');
    return this.instance;
  }

  // Method to "expose" events: classes pick what they want here
  public on(type: AppEventT, handler: Handler) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(handler);
  }

  // Method to "house" and trigger the events
  public emit(type: AppEventT, payload?: any) {
    console.log(`Event emitted: ${type}`, payload);
    this.listeners.get(type)?.forEach(handler => handler(payload));
  }
}

export const hub = EventHub.getInstance();
