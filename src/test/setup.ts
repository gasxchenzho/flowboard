import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { useTasks } from '../store/tasks';

beforeEach(() => {
  localStorage.clear();
  useTasks.setState({ tasks: [] });
});
afterEach(() => cleanup());
