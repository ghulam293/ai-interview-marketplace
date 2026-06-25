require('@testing-library/jest-dom');

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Suppress console errors in tests
global.console.error = jest.fn((...args) => {
  if (
    typeof args[0] === 'string' &&
    args[0].includes('Warning: useLayoutEffect does nothing on the server')
  ) {
    return;
  }
  console.warn(...args);
});
