export type Heartbeat = {
    index: bigint;
    timestamp: bigint;
    globalHash: string;
    leaderID: bigint;
    createdAt: bigint;
}