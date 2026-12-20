import type { VoiceState } from "discord.js";
import type { ContextProps } from "./context.interface.js";

export interface VoiceStateProps {
    conditions?: Function[];
    dm?: boolean;
    any_guild?: boolean;
    parse: (old_state: VoiceState, new_state: VoiceState, context: ContextProps) => Promise<void>
}