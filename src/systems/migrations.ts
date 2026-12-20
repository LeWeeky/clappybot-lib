/**
 * ClappyBot - A powerful framework for bot developers
 * Copyright (C) 2026 LeWeeky
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { existsSync, readdirSync, statSync } from "fs";
import MigrationsTable from "../models/Migrations.js";
import type ADriver from "../libraries/drivers/ADriver.js";
import AMigration from "../libraries/drivers/AMigration.js";
import chalk from "chalk";
import { importFile } from "../libraries/import_file.js";

const config = {
  title: "migrations",
  description: undefined,
  folder: "migrations",
};

export default class Migrations {
  _migrations: {
    [key: string]: { version: string; migration: typeof AMigration }[];
  } = {};
  _database: ADriver;

  constructor(database: ADriver) {
    this._migrations = {};
    this._database = database;
  }

  async import(fileName: string, migrationPath: string) {
    if (
      (!fileName.endsWith(".js") && !fileName.endsWith(".ts")) ||
      /\.d\.(?:ts|mts|cts)$/.test(fileName)
    ) {
      return false;
    }

    const version = fileName.split("_")[0];
    const migration = (await importFile(migrationPath))
      .default as typeof AMigration | undefined;

    if (typeof migration !== "function") {
      throw new Error(`Migration "${migrationPath}" has no default class export.`);
    }
    if (typeof migration.target !== "string" || !migration.target.trim()) {
      throw new Error(`Migration "${migrationPath}" must define a non-empty target.`);
    }
    if (!migration.name) {
      throw new Error(`Migration "${migrationPath}" must have a class name.`);
    }

    if (!this._migrations[migration.target])
      this._migrations[migration.target] = [];
    this._migrations[migration.target].push({ version, migration });
    return true;
  }

  private async _loadModuleMigrations() {
    let count = 0;
    for (const module of readdirSync("./sources/modules")) {
      if (
        !module.startsWith(".") &&
        statSync(`./sources/modules/${module}`).isDirectory()
      ) {
        for (const fileName of readdirSync(`./sources/modules/${module}`)) {
          if (fileName == config.folder) {
            const migrationsPath = `${process.cwd()}/sources/modules/${module}/${config.folder}`;
            for (const fileName of readdirSync(migrationsPath)) {
              if (await this.import(fileName, `${migrationsPath}/${fileName}`))
                count++;
            }
            break;
          }
        }
      }
    }
    return count;
  }

  /**
   * Load all migration files from the migrations directory
   */
  async load(): Promise<number> {
    if (
      !existsSync("./migrations") ||
      !statSync("./migrations").isDirectory()
    ) {
      console.log(
        `${0} "Migration" has been loaded (./migrations folder doesn't exist).`,
      );
      return 0;
    }
    let count = 0;
    for (const migration_file of readdirSync("./migrations").sort()) {
      if (
        !migration_file.startsWith(".") &&
        statSync(`./migrations/${migration_file}`).isFile()
      ) {
        const migrationPath = `${process.cwd()}/migrations/${migration_file}`;
       if (await this.import(migration_file, migrationPath))
          count++;
      }
    }
    count += await this._loadModuleMigrations();
    console.log(
      `${count} "Migration" ${count === 1 ? "has" : "have"} been loaded.`,
    );
    return count;
  }

  async checkup() {
    let found = false;

    console.log("Checking for pending migrations...");

    MigrationsTable.use(this._database);

    const executedMigrations = await MigrationsTable.all();
    const executed = new Set(
      executedMigrations.map(
        (migration) => `${migration.target}:${migration.version}`
      )
    );

    for (const [target, migrations] of Object.entries(this._migrations)) {
      for (const migration of migrations) {
        const id = `${target}:${migration.version}`;

        if (!executed.has(id)) {
          this._warn(target, migration.migration.name);
          found = true;
        }
      }
    }

    return found;
  }

  async up() {
    MigrationsTable.use(this._database);
    AMigration.use(this._database);

    let found: boolean = false;
    for (const [target, migrations] of Object.entries(this._migrations)) {
      console.log(`Processing migrations for target: ${target}`);
      let last_migration = await MigrationsTable.firstBy({ target });
      for (const { version, migration } of migrations) {
        if (!last_migration || version > last_migration.version) {
          console.log(
            `Applying migration ${version} ${migration.name} for target ${target}`,
          );
          await migration.up();
          if (!last_migration)
            last_migration = await MigrationsTable.create({ target, version });
          else {
            last_migration.version = version;
            await last_migration.save();
          }
          console.log(
            `Migration ${version} ${migration.name} for target ${target} has been applied.`,
          );
          found = true;
        }
      }
    }
    return found;
  }

  async down(target: string, steps: number): Promise<number> {
    if (!this._migrations[target]) return 0;
    MigrationsTable.use(this._database);
    AMigration.use(this._database);
    let count = 0;
    const last_migration = await MigrationsTable.firstBy({ target });
    if (!last_migration || last_migration.version === "0") return count;

    for (let i = this._migrations[target].length - 1; i >= 0; i--) {
      const migration = this._migrations[target][i];

      if (migration.version <= last_migration.version) {
        await migration.migration.down();
        console.log(
          `Migration ${migration.version} ${migration.migration.name} for target ${target} has been rolled back.`,
        );
        count++;
        steps--;
        if (steps <= 0) {
          if (i == 0) last_migration.version = "0";
          else last_migration.version = this._migrations[target][i - 1].version;
          await last_migration.save();
          break;
        } else {
          last_migration.version = migration.version;
        }
      }
    }
    return count;
  }

  private _warn(target: string, name: string, id: string) {
    console.warn(
      chalk.yellow(
        `You have pending migrations for target ${target}: ${name} - ${id}.`,
      ));
  }
}
