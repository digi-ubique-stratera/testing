// Global polyfills for Next.js 15+ when running under Jest
// Ensure both Node's global and globalThis have the Web API constructors
if (typeof globalThis.Request === 'undefined') {
  class Request {}
  class Response {}
  class Headers {}
  const fetch = () => Promise.resolve();
  // Assign to both globals
  Object.assign(global, { Request, Response, Headers, fetch });
  Object.assign(globalThis, { Request, Response, Headers, fetch });
}

// Mock Next.js internal request module which expects global Request
jest.mock('next/dist/server/web/spec-extension/request', () => {
  return {
    Request: globalThis.Request,
    Response: globalThis.Response,
    Headers: globalThis.Headers,
    fetch: globalThis.fetch,
  };
});
