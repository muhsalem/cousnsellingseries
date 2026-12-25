import { queryOptions } from "@tanstack/react-query";
import { getMyProgress } from "./progress.functions";

export const progressQueryOptions = () => queryOptions({
  queryKey: ["learning-progress"],
  queryFn: () => getMyProgress(),
  staleTime: 30_000,
});
