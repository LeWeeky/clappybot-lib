import type { Presence } from "discord.js";
import type { ContextProps } from "./context.interface.js";

export interface PresenceProps {
   conditions?: Function[],
   dm?: boolean,
   any_guild?: boolean,
   allow_bots?: boolean,
   parse: (old_presence: Presence, new_presence: Presence, context: ContextProps) => Promise<void>
}
