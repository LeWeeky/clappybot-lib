import type { ChatInputCommandInteraction, Message, SlashCommandBuilder, SlashCommandOptionsOnlyBuilder, SlashCommandSubcommandsOnlyBuilder } from "discord.js";
import type { ContextProps } from "./context.interface.js";

export type CommandType<InGuild extends boolean = boolean> = ChatInputCommandInteraction<"cached"> | Message<InGuild>

export interface CommandContextProps extends ContextProps {
    isMessage: (interaction: CommandType) => interaction is Message
    isSlashCommand: (interaction: CommandType) => interaction is ChatInputCommandInteraction<"cached">
}

type CommandParser = SlashCommandParser | LegacyCommandParser

type LegacyCommandParser = (interaction: ChatInputCommandInteraction<"cached"> | Message, command_name: string, args: string[], context: CommandContextProps) => Promise<void>
type SlashCommandParser = (interaction: ChatInputCommandInteraction<"cached">, context: CommandContextProps) => Promise<void>

export interface CommandGuildOnlyPropsBase<T extends CommandParser> {
    name?: string,
    alias?: string[],
    builder?: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder,
    permissions?: Function[],
    dm?: false,
    any_guild?: boolean,
    legacy?: boolean,
    parse: T,
}

export interface CommandGuildOptionalPropsBase<T extends CommandParser> {
    name?: string,
    alias?: string[],
    builder?: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder,
    permissions?: Function[],
    dm: true,
    any_guild?: boolean,
    legacy?: boolean,
    parse: T,
}

export interface SlashCommandGuildOnlyProps extends CommandGuildOnlyPropsBase<SlashCommandParser> {
    builder: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder,
    legacy?: false,
}

export interface SlashCommandGuildOptionalProps extends CommandGuildOptionalPropsBase<SlashCommandParser> {
    builder: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder,
    legacy?: false,
}

export interface LegacyCommandGuildOnlyProps extends CommandGuildOnlyPropsBase<LegacyCommandParser> {
    name: string,
    legacy?: true,
}

export interface LegacyCommandGuildOptionalProps extends CommandGuildOptionalPropsBase<LegacyCommandParser> {
    name: string,
    legacy?: true
}

export type CommandProps<T extends CommandType = CommandType> = T extends CommandType<true>
    ? T extends ChatInputCommandInteraction<"cached"> ? SlashCommandGuildOnlyProps : LegacyCommandGuildOnlyProps
    : T extends ChatInputCommandInteraction<"cached"> ? SlashCommandGuildOptionalProps : LegacyCommandGuildOptionalProps;

export type LegacyCommandProps = LegacyCommandGuildOnlyProps | LegacyCommandGuildOptionalProps
export type SlashCommandProps = SlashCommandGuildOnlyProps | SlashCommandGuildOptionalProps