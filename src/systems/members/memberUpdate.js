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

import { AEvents, AEvent } from "../abstracts/events.js";

const config = {
  title: "memberUpdate",
  descriptior: undefined,
  direct_names: [
    "member_update",
    "members_update",
    "memberUpdate",
    "membersUpdate",
  ],
  shared_folder: true,
  extension: "update.js",
  folder: "members",
  addons: "members/update",
};

/**
 * @typedef {{
 * 	conditions: Function[] | undefined, permissions: Function[] | undefined, dm: boolean
 * | undefined , any_guild: boolean | undefined, allow_bots: true | undefined,
 * parse: (old_member: import('discord.js').GuildMember, new_member: import('discord.js').GuildMember) => Promise<void>
 * }} MembersUpdateFields
 */
/**
 * @extends {AEvents<MembersUpdateFields, MemberUpdate, typeof MemberUpdate>}
 */
export class MembersUpdate extends AEvents {
  /**
   * 
   * @param {import("../../main.js").ClappyBot} clappybot 
   */
  constructor(clappybot) {
    super(MemberUpdate, config, clappybot);
  }

  /**
   *
   * @param {import("discord.js").GuildMember} old_member
   * @param {import("discord.js").GuildMember} new_member
   */
  async scan(old_member, new_member) {
    for (let i in this._list) {
      if (
        (!new_member.user.bot || this._list[i].allow_bots) &&
        (old_member.guild.id == this._clappybot.guild_id || this._list[i].any_guild)
      ) {
        this._list[i].parse(old_member, new_member, this.getContext());
      }
    }
  }
}

export class MemberUpdate extends AEvent {
  /**
   * @type {boolean}
   */
  allow_bots;

  /**
   *
   * @param {MembersUpdateFields} event_handler Informations du nouveau message
   * @param {string} file_path
   */
  constructor(event_handler, file_path) {
    super(event_handler, file_path);
    this.allow_bots = event_handler.allow_bots || false;
  }
}
