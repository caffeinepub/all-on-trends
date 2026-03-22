import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    countMessages(): Promise<bigint>;
    getAllMessages(): Promise<Array<Message>>;
    getMessage(id: bigint): Promise<Message>;
    submitMessage(name: string, email: string, phone: string, message: string): Promise<void>;
}
