import { NostrUserProfile } from "@/types/nostr";
import { EventTemplate } from "nostr-tools";

export const makeProfileEvent = (profile: NostrUserProfile): EventTemplate => {
  return {
    kind: 0,
    created_at: Math.floor(Date.now() / 1000),
    tags: [],
    content: JSON.stringify(profile),
  };
};
