export type ActorState = {
    isRunning?: boolean;
    isLeader?: boolean;
    age?: bigint;
    failure?: number;
    failureReason?: string;
    startedAt?: bigint;
    restartedAt?: bigint;
    totalEvents?: bigint;
}