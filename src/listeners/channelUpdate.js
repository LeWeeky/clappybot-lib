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


export const name = "channelUpdate";

/**
 * 
 * @param {import("../main.js").ClappyBot} clappybot 
 * @param {import("discord.js").GuildChannel} old_channel 
 * @param {import("discord.js").GuildChannel} new_channel 
 */
export async function listen(clappybot, old_channel, new_channel) {
  clappybot.system.channelsUpdate.scan(old_channel, new_channel);
}
