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

import type { ClappyBot } from "../../main.js";
import { AUniqueStateMessages, AMessage } from "../abstracts/messages.js";

const config = {
  title: "messageCreate",
  descriptior: undefined,
  direct_names: ["messageCreate", "messagesCreate"],
  shared_folder: true,
  extension: "create.js",
  folder: "messages",
  addons: "messages/create",
};

export class MessagesCreate extends AUniqueStateMessages {
  constructor(clappybot: ClappyBot) {
    super(AMessage, config, clappybot);
  }
}

