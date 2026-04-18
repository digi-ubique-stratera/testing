import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';

/**
 * Custom render that wraps components in all necessary providers.
 * Extend this as you add more context providers (auth, feature flags, etc.)
 */
function AllProviders({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: AllProviders, ...options });
}

// Re-export everything from testing-library
export * from '@testing-library/react';

// Override render with our custom version
export { customRender as render };

/**
 * Helper: wait for async state updates to settle
 */
export async function waitForStateUpdate() {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Helper: create mock props with sensible defaults, overriding only what you need.
 */
export function createMockProps<T extends Record<string, unknown>>(
  defaults: T,
  overrides?: Partial<T>
): T {
  return { ...defaults, ...overrides };
}

/**
 * Helper: assert no console.error calls happened during test
 */
export function expectNoConsoleErrors() {
  expect(console.error).not.toHaveBeenCalled();
}
