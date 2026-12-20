import type { ListenMethod, ListenMethodProps, ListenPros } from "../interfaces/listen.interface.js";

class Listener {
    private _listen: ListenMethod;
    name: string;

    constructor(name: string, listen: ListenMethod) {
        this.name = name;
        this._listen = listen;
    }

    listen(...args: ListenMethodProps) {
        return (this._listen(...args))
    }
}

export function buildListerner(data: ListenPros) {
    return new Listener(data.name, data.listen)
}