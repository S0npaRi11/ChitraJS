// Define all possible scene events and their data
export const AppEventType = {
  CHANGE_SCENE : "CHANGE_SCENE",
  TOGGLE_PAUSE : "TOGGLE_PAUSE",
  PLAYER_DEATH : "PLAYER_DEATH"
}

export interface AppEvent {
  type: typeof AppEventType[keyof typeof AppEventType];
  payload?: any; // You can make this more specific for each type
}

