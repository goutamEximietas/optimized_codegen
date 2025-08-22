// rateLimiter.ts
// Utility to manage frontend rate limiting for API calls

export class RateLimiter {
  private maxRequests: number;
  private perMilliseconds: number;
  private queue: (() => void)[] = [];
  private currentRequests: number = 0;

  constructor(maxRequests: number, perMilliseconds: number) {
    this.maxRequests = maxRequests;
    this.perMilliseconds = perMilliseconds;
  }

  enqueue(fn: () => void) {
    this.queue.push(fn);
    this.processQueue();
  }

  private processQueue() {
    if (this.currentRequests >= this.maxRequests || this.queue.length === 0) {
      return;
    }

    this.currentRequests++;
    const fn = this.queue.shift();
    if (fn) {
      fn();
    }

    setTimeout(() => {
      this.currentRequests--;
      this.processQueue();
    }, this.perMilliseconds);
  }
}
