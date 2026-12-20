import type { ContextProps } from "./context.interface.js";

export interface TaskProps {
    start: (context: ContextProps) => void,
    stop: (context: ContextProps) => void
}
