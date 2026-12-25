#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9baf2c6d097825349fb1a1e17e8e745dac5541bdfe9ae853185740f6d8063cdd/contract';
import endContract from '../../snapshots/9baf2c6d097825349fb1a1e17e8e745dac5541bdfe9ae853185740f6d8063cdd/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/cfc3052c3297b205eda5d55503af6fa93e2dc5b832f40ce8fcd25254e068a59e/contract';
import startContract from '../../snapshots/cfc3052c3297b205eda5d55503af6fa93e2dc5b832f40ce8fcd25254e068a59e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('hashPassword', 'bool', {
          notNull: true,
          default: lit(true),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('isPrimary', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
