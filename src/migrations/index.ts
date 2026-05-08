import * as migration_20260506_171800_fix_gallery_constraints from './20260506_171800_fix_gallery_constraints';

export const migrations = [
  {
    up: migration_20260506_171800_fix_gallery_constraints.up,
    down: migration_20260506_171800_fix_gallery_constraints.down,
    name: '20260506_171800_fix_gallery_constraints'
  },
];
