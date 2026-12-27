import type { Message } from "discord.js"
import type { ActionProps } from "./abstracts/action.interface.js"
import type { ContextProps } from "./context.interface.js"

export interface MessageProps extends ActionProps {
    conditions?: ((message: Message) => boolean)[],
    allow_bots?: boolean,
    parse: (message: Message, context: ContextProps) => Promise<void>
}

export interface MessageUpdateProps extends ActionProps {
    conditions?: ((old_message: Message, new_message: Message) => boolean)[],
    allow_bots?: boolean,
    parse: (old_message: Message, new_message: Message, context: ContextProps) => Promise<void>
}
