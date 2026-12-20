/**
 * ClappyBot - A powerful framework for bot developers
 * Copyright (C) 2019–2025 LeWeeky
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

import { readdirSync, existsSync, statSync } from "fs";
import { importFile } from "../../libraries/import_file.js";

/**
 * @template {AFunctionality & {parse?: (...args: unknown[]) => Promise<void>}} T
 * @template {new (...args: any[]) => T} C
 */
export class AFunctionalities {
  /**
   * @type {import("../../main.js").ClappyBot}
   */
  clappybot;

  /**
   * @typedef {new (...args: any[]) => AFunctionality} T
   */

  /** Liste de commandes
   *  @type {T[]}
   */
  _list;
  /** Liste de commandes
   *  @type {C}
   */
  _type;

  /**
   *  @type {{"title": string, "descriptior"?: string,
   * 	direct_names?: string[], shared_folder?: boolean,
   * 	"extension": string, "folder": string, "addons": string }} config
   */
  _config;

  /** Constructor
   *  @param {C} type
   *  @param {{"title": string, "descriptior"?: string,
   * 	direct_names?: string[], shared_folder?: boolean,
   * 	"extension": string, "folder": string, "addons": string }} config
   *  @param {import("../../main.js").ClappyBot} clappybot
   */
  constructor(type, config, clappybot) {
    this._type = type;
    this._list = [];
    this._config = config;
    this.clappybot = clappybot;
  }

  /**
   *
   * @param {T} handler
   * @param {string} file_path
   */
  add(handler, file_path) {
    if (handler.parse) this._list.push(new this._type(handler, file_path));
    else throw new Error(`${file_path} - method parse is missing`);
  }

  /**
   * Supprime toutes les commandes
   */
  destroy() {
    this._list = [];
  }

  /**
   *
   * @returns {string}
   */
  #getExtension() {
    if (this._config.shared_folder) return this._config.extension;
    return ".js";
  }

  /**
   *
   * @param {string} path
   */
  async #load_dir(path) {
    const extention = this.#getExtension();
    for (const file_name of readdirSync(path)) {
      if (file_name.endsWith(extention)) {
        const file_path = `${path}/${file_name}`;
        const file = await importFile(file_path);
        const handler = file.default ? file.default : file;
        this.add(handler, file_path);
      }
    }
  }

  /**
   *
   * @param {string} file_name
   * @returns {boolean}
   */
  isDirectFile(file_name) {
    if (!this._config.direct_names) return false;
    for (let i = 0; i < this._config.direct_names.length; i++) {
      if (file_name == `${this._config.direct_names[i]}.js`) return true;
    }
    return false;
  }

  /**
   * Historically useful in the legacy version
   * @deprecated
   */
  async load_addon() {
    const addons_path = "./add-on";

    if (
      existsSync(addons_path) &&
      existsSync(`${addons_path}/${this._config.addons}`)
    ) {
      for (const module of readdirSync(`${addons_path}/${this._config.addons}`)) {
        if (module.endsWith(".js")) {
          const file_path = `../../../../../${addons_path}/${this._config.addons}/${module}`;
          const handler = await importFile(file_path);
          this.add(handler, file_path);
        } else if (
          statSync(
            `${addons_path}${this._config.addons}/${module}`,
          ).isDirectory()
        ) {
          for (const file of readdirSync(
            `../../../../${addons_path}/${this._config.addons}/${module}`,
          )) {
            if (file.endsWith(".js")) {
              const file_path = `../../../../../${addons_path}/${this._config.addons}/${module}/${file}`;
              const handler = await importFile(file_path);
              this.add(handler, file_path);
            }
          }
        }
      }
    }
  }

  async load() {
    for (const module of readdirSync("./sources/modules")) {
      if (
        !module.startsWith(".") &&
        statSync(`./sources/modules/${module}`).isDirectory()
      ) {
        for (const file_name of readdirSync(`./sources/modules/${module}`)) {
          if (file_name == this._config.folder) {
            await this.#load_dir(`${process.cwd()}/sources/modules/${module}/${file_name}`);
          } else if (this.isDirectFile(file_name)) {
            const file_path = `${process.cwd()}/sources/modules/${module}/${file_name}`;
            const file = await importFile(file_path);
            const handler = file.default ? file.default : file;
            this.add(handler, file_path);
          }
        }
      }
    };
    await this.load_addon();
    console.log(
      `${this._list.length} "${this._config.title}" ${this._list.length === 1 ? "has" : "have"} been loaded.`,
    );
  }

  async reload() {
    this.destroy();
    await this.load();
  }

  /**
   * 
   * @returns {import("../../interfaces/context.interface.js").ContextProps}
   */
  getContext() {
    return {
      clappybot: this.clappybot,
    };
  }
}

export class AFunctionality {
  /**
   * @param {string} file_path
   */
  constructor(file_path) {
    if (process.env.DEBUG != "true") return;
    while (file_path.startsWith("../")) file_path = file_path.substring(3);
    console.log("New functionality imported:", file_path);
  }
}
