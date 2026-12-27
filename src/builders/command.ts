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

import type { LegacyCommandProps, SlashCommandProps } from '../interfaces/command.interface.js';
import { MissingField, MissingMethod } from './missing_props.js';

export function buildLegacyCommandEventHandler(command: LegacyCommandProps) {
    if (!command.name)
        MissingField("Command", "name");
    if (!command.parse)
        MissingMethod("Command", "parse");
    command.legacy = true;
    return (command)
}

export function buildSlashCommandEventHandler(command: SlashCommandProps) {
    if (!command.parse)
        MissingMethod("Command", "parse");
    command.legacy = false;
    command.name = command.builder.name;
    return (command)
}
