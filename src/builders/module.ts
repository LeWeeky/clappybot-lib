import type { ModuleProps } from "../interfaces/module.interface.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { System } from "../systems/system.js";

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
}

export function buildModule({ name, description, version, url }: ModuleProps & { url: string }): Module {
    return new Module({ name, description, version, root: path.dirname(fileURLToPath(url)) });
}