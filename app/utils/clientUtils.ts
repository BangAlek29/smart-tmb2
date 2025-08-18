// Utility function to generate random passenger counts only on client side
export function generateRandomPassengerCounts(count: number): number[] {
  if (typeof window === 'undefined') {
    // Server-side: return fixed values
    return Array.from({ length: count }, (_, i) => ((i * 7) % 23) + 1);
  }
  // Client-side: return random values
  return Array.from({ length: count }, () => Math.floor(Math.random() * 25));
}

export function getRandomBusPassengers(): number {
  if (typeof window === 'undefined') {
    return 15; // Fixed value for server
  }
  return Math.floor(Math.random() * 20) + 5; // Random for client
}
