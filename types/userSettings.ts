export enum UserSettings {
  USER_SETTINGS_V1 = "bitbybit:settings:v1",
}

export interface Settings {
  id: string;
  createdAt?: number;
  bookmarks: { txids: { createdAt: number; txid: string }[] };
}
