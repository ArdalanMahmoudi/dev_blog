#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0f93c7d1aee9e350193a3b394750926834c3580f74ec1170648b4ba22208e838/contract';
import startContract from '../../snapshots/0f93c7d1aee9e350193a3b394750926834c3580f74ec1170648b4ba22208e838/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8be442f77aac6032c753f36ac647bc46477faed841fbdb2d64ed6953d55328cc/contract';
import endContract from '../../snapshots/8be442f77aac6032c753f36ac647bc46477faed841fbdb2d64ed6953d55328cc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Post',
        column: 'coverImage',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
