import type { ModuleProps } from "../interfaces/module.interface.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { System } from "../systems/system.js";
import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readFileSync,
    readdirSync,
    statSync,
} from "node:fs";
import Models from "../systems/models.js";

export class Module {
    public readonly name: string;
    public readonly description: string;
    public readonly version: string;
    public readonly root: string;

    constructor({ name, description = "", version = "1.0.0", root }: ModuleProps & { root: string }) {
        this.name = name;
        this.description = description;
        this.version = version;
        this.root = root;
    }

    async load(system: System) {
        this._generateMigrations();

        const models = new Models(system.clappybot.database!);
        await models.loadModule(this.root);
        await models.init();

        try {
            await Promise.all([
                system.tasks.loadModule(this.root),
                system.commands.loadModule(this.root),
                system.messageCreate.loadModule(this.root),
                system.messageDelete.loadModule(this.root),
                system.messageUpdate.loadModule(this.root),
                system.buttons.loadModule(this.root),
                system.modals.loadModule(this.root),
                system.menus.loadModule(this.root),
                system.reactions_add.loadModule(this.root),
                system.reactions_remove.loadModule(this.root),
                system.members_update.loadModule(this.root),
                system.members_add.loadModule(this.root),
                system.members_remove.loadModule(this.root),
                system.presencesUpdate.loadModule(this.root),
                system.channelsCreate.loadModule(this.root),
                system.channelsDelete.loadModule(this.root),
                system.channelsUpdate.loadModule(this.root),
                system.voicesStateUpdate.loadModule(this.root)
            ]);
        } catch (error) {
            console.error(error);
        }
    }

    private _generateMigrations() {
        const sourcePath = path.join(this.root, "migrations");
        if (!existsSync(sourcePath)) return;

        const destinationPath = path.resolve(process.cwd(), "migrations");
        const moduleName = encodeURIComponent(this.name);
        const migrations = readdirSync(sourcePath, { withFileTypes: true })
            .filter(
                (entry) =>
                    entry.isFile() &&
                    /\.(js|ts)$/.test(entry.name) &&
                    !/\.d\.(?:ts|mts|cts)$/.test(entry.name),
            )
            .sort((a, b) => a.name.localeCompare(b.name));

        if (migrations.length === 0) return;

        mkdirSync(destinationPath, { recursive: true });

        for (const migration of migrations) {
            const separator = migration.name.indexOf("_");
            if (separator <= 0 || separator === migration.name.length - 1) {
                throw new Error(
                    `Invalid migration filename "${migration.name}" in module "${this.name}". Expected "<version>_<name>.js" or "<version>_<name>.ts".`,
                );
            }

            const destinationName = [
                migration.name.slice(0, separator),
                moduleName,
                migration.name.slice(separator + 1),
            ].join("_");
            const sourceFile = path.join(sourcePath, migration.name);
            const destinationFile = path.join(destinationPath, destinationName);

            if (existsSync(destinationFile)) {
                if (statSync(destinationFile).isDirectory()) {
                    throw new Error(
                        `Cannot create migration "${destinationName}", a dir already exists.`,
                    );
                }
                if (!readFileSync(sourceFile).equals(readFileSync(destinationFile))) {
                    throw new Error(
                        `Migration "${destinationName}" already exists with different contents. Existing module migrations are not overwritten.`,
                    );
                }
                continue;
            }
            copyFileSync(sourceFile, destinationFile);
        }
    }
}

export function buildModule({ name, description, version, url }: ModuleProps & { url: string }): Module {
    return new Module({ name, description, version, root: path.dirname(fileURLToPath(url)) });
}