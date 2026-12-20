export type ListenMethodProps = unknown[]

export type ListenMethod = (...args: ListenMethodProps) => void;

export interface ListenPros {
    name: string;
    listen: ListenMethod;
}