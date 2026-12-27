/**
 * ClappyBot - A powerful framework for bot developers
 * Copyright (C) 2025 LeWeeky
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

import type ADriver from "./ADriver.js";

export default class DataBaseWrapper {

  #databases: { [key: string]: ADriver } = {};

  constructor() {}

  add<T extends ADriver>(driver: T, name: string) {
    return (this.#databases[name] = driver);
  }

  remove(driver_name: string) {
    if (!this.#databases[driver_name]) return false;
    this.#databases[driver_name].destroy();
    delete this.#databases[driver_name];
    return true;
  }

  select(driver_name: string): ADriver | null {
    if (this.#databases[driver_name]) return this.#databases[driver_name];
    return null;
  }

  closeAll() {
    const databases = Object.entries(this.#databases);

    databases.forEach(([_name, driver]) => {
      driver.destroy();
    });
  }
}
