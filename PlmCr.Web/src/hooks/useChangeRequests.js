import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getChangeRequests, createChangeRequest, updateChangeRequestStatus } from "../services/changeRequests";

export const useChangeRequests = () => {
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ["changeRequests"],
        queryFn: getChangeRequests,
    });

    const createMutation = useMutation({
        mutationFn: createChangeRequest,
        onSuccess: () => queryClient.invalidateQueries(["changeRequests"]),
    });

    const updateStatusMutation = useMutation({
        mutationFn: ({ id, status }) => updateChangeRequestStatus(id, status),
        onSuccess: () => queryClient.invalidateQueries(["changeRequests"]),
    });

    return { data, isLoading, createMutation, updateStatusMutation };
};
