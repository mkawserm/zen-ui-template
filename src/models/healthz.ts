import type { Heartbeat } from "@/models/heartbeat";
import type { ActorState } from "@/models/actor";

export type HealthzResponse = {
    reachedAt?: string;
    respondedAt?: string;
    heartbeat?: Heartbeat;
    actorState?: ActorState;
}