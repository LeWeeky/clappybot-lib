import chalk from "chalk";
import { Command, Option } from "commander";
import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import path from "node:path";
import package_json from "../../../package.json" with { type: "json" };

const createModule = new Command()
    .name("create")
    .description("create a new clappybot module")
    .argument("<name>", "the name of the module you want to create (only ASCII letters and numbers are allowed)")
    .option('-d, --donot-init', "skip npm package initilisation")
    .addOption(
        new Option('-y, --type <type>', "Package type")
        .choices(['module', 'commonjs'])
        .default('module')
    )
    .action((name, options) => {
        if (!/^[a-zA-Z0-9-\-]+$/.test(name)) {
            console.error(chalk.red("Invalid module name."));
            process.exitCode = 1;
            return;
        }

        const modulePath = path.resolve(
            "./sources/modules",
            name
        );

        if (existsSync(modulePath)) {
            console.error(chalk.red(`Module "${name}" already exists.`));
            process.exitCode = 1;
            return
        }

        for (const dir of [
            "buttons", "channels", "commands", "members", "menus", "messages",
            "modals", "models", "presences", "reactions", "tasks", "utils"
        ]) {
            mkdirSync(path.join(modulePath, dir), {
                recursive: true
            });
        }

        if (!options.donotInit) {
            const packageJson = {
                name: `clappybot-${name}`,
                version: "1.0.0",
                description: `${name} module for ClappyBot`,
                type: package_json.type,
                main: "./dist/index.js",
                types: "./dist/index.d.ts",
                files: ["dist"],
                peerDependencies: {
                    clappybot: `^${package_json.version}`
                }
            };

            writeFileSync(
                path.join(modulePath, "package.json"),
                JSON.stringify(packageJson, null, 2)
            );
        }
        console.log(`Module "${name}" created.`);
    })

export const moduleCommand = new Command()
    .name("module")
    .description("Manage your clappybot modules.")
    .addCommand(createModule)
