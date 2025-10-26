import { useActor } from './useActor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Capsule } from '../backend';

export function useGetMyCapsules() {
    const { actor, isFetching } = useActor();

    return useQuery<Capsule[]>({
        queryKey: ['myCapsules'],
        queryFn: async () => {
            if (!actor) return [];
            return actor.getMyCapsules();
        },
        enabled: !!actor && !isFetching,
    });
}

export function useGetCapsule(id: bigint) {
    const { actor, isFetching } = useActor();

    return useQuery<Capsule>({
        queryKey: ['capsule', id.toString()],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not initialized');
            return actor.getCapsule(id);
        },
        enabled: !!actor && !isFetching,
    });
}

export function useCreateCapsule() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ title, content }: { title: string; content: string }) => {
            if (!actor) throw new Error('Actor not initialized');
            return actor.createCapsule(title, content);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['myCapsules'] });
        },
    });
}
