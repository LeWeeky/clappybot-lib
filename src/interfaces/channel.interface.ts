import type { GuildChannel } from "discord.js"
import type { ContextProps } from "./context.interface.js"

export interface ChannelProps {
   conditions?: Function[],
   dm?: boolean,
   any_guild?: boolean,
   parse: (channel: GuildChannel) => Promise<void>
}

export interface ChannelUpdateProps {
   conditions?: Function[],
   dm?: boolean,
   any_guild?: boolean,
   parse: (old_channel: GuildChannel, new_channel: GuildChannel, context: ContextProps) => Promise<void>
}
