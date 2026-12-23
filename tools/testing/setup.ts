import { configure } from '@testing-library/dom';
import { vi } from 'vitest';

// `findBy…` gives up after a second otherwise. With many libraries testing at
// once, a page can take longer than that to appear.
configure({ asyncUtilTimeout: 5000 });
// Longer than that, for tests that look for something that isn't there.
vi.setConfig({ testTimeout: 20_000 });
