import { NDKSigner } from "@nostr-dev-kit/ndk";
import { Event, EventTemplate, nip98, NostrEvent } from "nostr-tools";

export enum ApiRoutes {
  Notifications = "/notifications",
}

export enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

export const makeRequest = async <T>(
  signer: NDKSigner,
  route: ApiRoutes,
  options: RequestInit = { method: HttpMethod.GET }
): Promise<T> => {
  const sign = async (e: EventTemplate) => {
    const sig = await signer.sign(e as NostrEvent);
    // @ts-ignore
    e.sig = sig;

    return e as unknown as Promise<Event>;
  };

  const token = await nip98.getToken(
    `${process.env.EXPO_PUBLIC_API_URL}${route}`,
    options.method?.toLowerCase() || HttpMethod.GET.toLowerCase(),
    sign,
    true,
    options.body ? JSON.parse(options.body.toString()) : undefined
  );

  const httpOptions = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `${token}`,
    },
  };

  return fetch(`${process.env.EXPO_PUBLIC_API_URL}${route}`, httpOptions).then(
    async (res) => res.json()
  );
};
