/**
 * ClappyBot - A powerful framework for bot developers
 * Copyright (C) 2026 LeWeeky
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

import type { AnySelectMenuInteraction, ButtonInteraction, Interaction, ModalSubmitInteraction } from 'discord.js';
import { MissingMethod } from './missing_props.js';
import type { InteractionProps, InteractionWithConditionsProps, InteractionWithCustomIdProps } from '../interfaces/interaction.interface.js';

export function buildInteractionEventHandler<T extends Interaction>(interaction: InteractionProps<T>) {
    if (!(interaction as InteractionWithCustomIdProps<T>).customId
        && !(interaction as InteractionWithConditionsProps<T>).conditions) {
        throw new Error(`Interaction requires either a customId or conditions`);
    }
    if (!interaction.parse)
        MissingMethod("Interaction", "parse");
    return (interaction)
}

export function buildButtonInteractionEventHandler(interaction: InteractionProps<ButtonInteraction>) {
    return buildInteractionEventHandler<ButtonInteraction>(interaction);
}

export function buildMenuInteractionEventHandler(interaction: InteractionProps<AnySelectMenuInteraction>) {
    return buildInteractionEventHandler<AnySelectMenuInteraction>(interaction);
}

export function buildModalInteractionEventHandler(interaction: InteractionProps<ModalSubmitInteraction>) {
    return buildInteractionEventHandler<ModalSubmitInteraction>(interaction);
}