#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/68b54eff13527e505e2cb318e6e450bcf3feba927cd9d45df74499d4dc840468/contract';
import endContract from '../../snapshots/68b54eff13527e505e2cb318e6e450bcf3feba927cd9d45df74499d4dc840468/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8be442f77aac6032c753f36ac647bc46477faed841fbdb2d64ed6953d55328cc/contract';
import startContract from '../../snapshots/8be442f77aac6032c753f36ac647bc46477faed841fbdb2d64ed6953d55328cc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
