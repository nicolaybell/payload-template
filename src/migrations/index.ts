import * as migration_20260504_111549_initial from './20260504_111549_initial';

export const migrations = [
  {
    up: migration_20260504_111549_initial.up,
    down: migration_20260504_111549_initial.down,
    name: '20260504_111549_initial'
  },
];
