import { useKeyRotateAuto, useKeyRotateSafe, useSnapshotQb } from '@/features/zio/qb/core/lib/mutations'
import { toast } from 'sonner'


export function useActionHandler() {
    const rotateAuto = useKeyRotateAuto()
    const rotateSafe = useKeyRotateSafe()
    const snapshotQB = useSnapshotQb()

    return (url: string) => {
        if (url === '_action/key-rotate/auto') {

            rotateAuto.mutate(undefined, {
                onSuccess: () => toast.success('Key rotation (Auto) complete'),
                onError: (err: any) =>
                    toast.error(`Failed to start auto key rotation: ${err.message}`),
            })
            return true
        }

        if (url === '_action/key-rotate/safe') {
            rotateSafe.mutate(undefined, {
                onSuccess: () => toast.success('Key rotation (Safe) complete'),
                onError: (err: any) =>
                    toast.error(`Failed to start safe key rotation: ${err.message}`),
            })
            return true
        }

        if (url === '_action/snapshot/qb') {
            snapshotQB.mutate(undefined, {
                onSuccess: () => toast.success('Snapshot process started'),
                onError: (err: any) =>
                    toast.error(`Failed to initiate snapshot process: ${err.message}`),
            })
            return true
        }

        return false
    }
}
