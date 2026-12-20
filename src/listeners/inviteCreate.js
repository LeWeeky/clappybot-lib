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

import { get_invites_data } from "../libraries/fetching/invites.js";

export const name = "inviteCreate";
/**
 * 
 * @param {import("../main.js").ClappyBot} clappybot
 * @param {import("discord.js").Invite} invite 
 */
export async function listen(clappybot, invite) {
  if (invite.guild && invite.guild.id == clappybot.guild_id) {
    clappybot.swap["invites"] = get_invites_data(invite.guild);
  }
}
