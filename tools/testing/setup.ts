import { configure } from '@testing-library/dom';

// `findBy…` gives up after a second otherwise. With many libraries testing at
// once, a page can take longer than that to appear.
configure({ asyncUtilTimeout: 5000 });
