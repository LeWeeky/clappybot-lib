import type { Interaction } from "discord.js";
import type { ContextProps } from "./context.interface.js";

export interface InteractionWithCustomIdProps<T extends Interaction> {
    customId: string,
    permissions?: Function[],
    dm?: boolean
    any_guild?: boolean,
    parse: (interaction: T, context: ContextProps) => Promise<void>
}

export interface InteractionWithConditionsProps<T extends Interaction> {
    conditions: ((interaction: T) => boolean)[],
    permissions?: Function[],
    dm?: boolean
    any_guild?: boolean,
    parse: (interaction: T, context: ContextProps) => Promise<void>
}

export type InteractionProps<T extends Interaction> = InteractionWithCustomIdProps<T> | InteractionWithConditionsProps<T>;
