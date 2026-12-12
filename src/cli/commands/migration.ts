import { Command } from "commander";
import chalk from "chalk";
import fs from "node:fs";
import path from "node:path";
import baseTemplate from "../templates/migrations/base.js";

const createMigration = (target: string, name: string, migrationsPath: string) => {
  const className = toPascalCase(name);
  const timestamp = Date.now();
  const content = baseTemplate
    .replace("{{className}}", className)
    .replace("{{target}}", target);
  const directory = path.resolve(migrationsPath);
  const filename = `${timestamp}_${toSnakeCase(className)}.js`;
  const filepath = path.join(directory, filename);

  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(filepath, content, "utf8");

  console.log(chalk.green(`Created migration: ${filename}`));
}

const validateTargetName = (name: string) => {
  const trimmed = name.trim().toLowerCase();
  const regex = /^[a-z]+$/;

  if (!trimmed) {
    console.error(chalk.red("Target name cannot be empty."));
    return null;
  }

  if (trimmed.length > 100) {
    console.error(chalk.red("Target name is too long."));
    return null;
  }

  if (!regex.test(trimmed)) {
    console.error(chalk.red("Target name can only contain letters."));
    return null;
  }

  return trimmed;
};

const validateMigrationName = (name: string) => {
  const trimmed = name.trim();

  if (!trimmed) {
    console.error(chalk.red("Migration name cannot be empty."));
    return null;
  }

  if (trimmed.length > 100) {
    console.error(chalk.red("Migration name is too long."));
    return null;
  }

  if (trimmed.includes("/") || trimmed.includes("\\")) {
    console.error(chalk.red("Migration name cannot contain path separators."));
    return null;
  }

  if (trimmed.includes("..")) {
    console.error(chalk.red("Migration name cannot contain '..'."));
    return null;
  }

  if (!/^[a-zA-Z0-9 _-]+$/.test(trimmed)) {
    console.error(chalk.red("Migration name can only contain letters, numbers, spaces, underscores, and hyphens."));
    return null;
  }

  if (!/^[a-zA-Z]+$/.test(trimmed.charAt(0))) {
    console.error(chalk.red("Migration name must start with a letter."));
    return null;
  }

  return trimmed;
};

const toPascalCase = (value: string) => {
  return value
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, char) => char.toUpperCase())
    .replace(/^[a-z]/, (char) => char.toUpperCase());
};

const toSnakeCase = (value: string): string => {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2")
    .toLowerCase();
};

export const migrationCommand = new Command()
  .name("migration")
  .description("Create a new database migration")
  .argument("<target>", "Module or functionnality name")
  .argument("<name>", "Name of the migration")
  .action((target, name) => {
    const validatedTarget = validateTargetName(target);
    const validatedName = validateMigrationName(name);
    if (!validatedName || !validatedTarget) {
      process.exitCode = 1;
      return
    }

    const modulesDirectory = path.resolve("sources/modules");
    if (!fs.existsSync(modulesDirectory)) {
      console.error(chalk.red(`Modules directory does not exist: ${modulesDirectory}`));
      process.exitCode = 1;
      return;
    }
    const modulePath = path.join(modulesDirectory, validatedTarget);
    if (!fs.existsSync(modulePath) || !fs.statSync(modulePath).isDirectory()) {
      console.error(chalk.red(`${validatedTarget} is not a module, migration will be created in the migrations folder.`));
      const migrationsPath = path.resolve("migrations");
      createMigration(validatedTarget, validatedName, migrationsPath);
    } else {
      const migrationsPath = path.join(modulePath, "migrations");
      createMigration(validatedTarget, validatedName, migrationsPath);
    }
  });
