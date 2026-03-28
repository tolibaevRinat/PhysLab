import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/use-auth-store";
import type { ExperimentProgress } from "@/types/experiment.types";

export function useProgress() {
  const user = useAuthStore((s) => s.user);

  return useQuery<ExperimentProgress[]>({
    queryKey: ["progress", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("experiment_progress")
        .select("*")
        .eq("user_id", user.id)
        .order("last_accessed_at", { ascending: false });

      if (error) throw error;

      return (data ?? []).map((d) => ({
        id: d.id,
        userId: d.user_id,
        experimentId: d.experiment_id,
        completed: d.completed,
        score: d.score,
        attempts: d.attempts,
        lastAccessedAt: d.last_accessed_at,
      }));
    },
    enabled: !!user,
  });
}

export function useUpdateProgress() {
  const client = useQueryClient();
  const user = useAuthStore((s) => s.user);

  return useMutation({
    mutationFn: async ({
      experimentId,
      completed,
      score,
    }: {
      experimentId: string;
      completed?: boolean;
      score?: number;
    }) => {
      if (!user) throw new Error("Not authenticated");

      const { data: existing } = await supabase
        .from("experiment_progress")
        .select("id, attempts")
        .eq("user_id", user.id)
        .eq("experiment_id", experimentId)
        .single();

      if (existing) {
        const { error } = await supabase
          .from("experiment_progress")
          .update({
            completed: completed ?? false,
            score: score ?? 0,
            attempts: existing.attempts + 1,
            last_accessed_at: new Date().toISOString(),
          })
          .eq("id", existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("experiment_progress").insert({
          user_id: user.id,
          experiment_id: experimentId,
          completed: completed ?? false,
          score: score ?? 0,
          attempts: 1,
        });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["progress", user?.id] });
    },
  });
}
