import lastKnown from "@/lib/clients.fixture.json";

const source = "https://potpisstudio.rs/klijenti.json";

export async function liveClientCount(): Promise<number> {
  try {
    const response = await fetch(source, { next: { revalidate: 86400 } });
    const { count } = await response.json();
    return Number.isInteger(count) && count > 0 ? count : lastKnown.count;
  } catch {
    return lastKnown.count;
  }
}
