import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitMessage(
        data.name,
        data.email,
        data.phone,
        data.message,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}

export function useCountMessages() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["messages", "count"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.countMessages();
    },
    enabled: !!actor && !isFetching,
  });
}
