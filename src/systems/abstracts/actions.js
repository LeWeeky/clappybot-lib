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

import { ChannelType } from "discord.js";
import { AEvents, AEvent } from "./events.js";

/**
 * @typedef {{
 * 	dm?: boolean, any_guild?: boolean, parse: (...args: any[]) => Promise<void>
 * }} ActionFields
 */

/**
 * @typedef {ActionFields & {conditions?: Function[]}} ConditionalActionFields
 */

/**
 * @template {ActionFields} P
 * @template {AEvent} T
 * @typedef {new (fields: P, file_path: string) => T} AConstructor
 */

/**
 * @template {ActionFields} P
 * @template {AAction | AConditionalAction} T
 * @template {AConstructor<P, T>} C
 * @extends {AEvents<P, T, AConstructor<P, T>>}
 */
export class AActions extends AEvents {
  /** Constructor
   *  @param {C} type
   *  @param {{"title": string, "descriptior"?: string,
   * 	direct_names?: string[], shared_folder?: boolean,
   * 	"extension": string, "folder": string, "addons": string }} config
   *  @param {import("../../main.js").ClappyBot} clappybot
   */
  constructor(type, config, clappybot) {
    super(type, config, clappybot);
  }

  /**
   * 
   * @param {import("discord.js").Channel} channel 
   * @returns {boolean}
   */
  isDM(channel) {
    return (
      channel.type == ChannelType.DM || channel.type == ChannelType.GroupDM
    );
  }

  /**
   *
   * @param {*} interaction
   * @param {AAction} action
   * @returns {boolean}
   */
  validChannel(interaction, action) {
    if (this.isDM(interaction.channel) && action.dm) return true;
    if (
      interaction.guild &&
      (interaction.guild.id == this._clappybot.guild_id || action.any_guild)
    )
      return true;
    return false;
  }
}

export class AAction extends AEvent {
  /**
   * @type {Function[] | undefined}
   */
  conditions;

  /**
   * @type {boolean | undefined}
   */
  dm;

  /**
   *
   * @param {ActionFields} interaction Informations e la nouvelle interaction
   * @param {string} file_path
   */
  constructor(interaction, file_path) {
    super(interaction, file_path);
    this.dm = interaction.dm;
  }
}

export class AConditionalAction extends AEvent {
  /**
   * @type {Function[] | undefined}
   */
  conditions;

  /**
   * @type {boolean | undefined}
   */
  dm;

  /**
   *
   * @param {ConditionalActionFields} interaction Informations e la nouvelle interaction
   * @param {string} file_path
   */
  constructor(interaction, file_path) {
    super(interaction, file_path);
    this.conditions = interaction.conditions;
    this.dm = interaction.dm;
  }
}
