import { queryOptions } from "@tanstack/react-query";
import { getAdminAccess, getAdminData } from "./admin.functions";

export const adminAccessQueryOptions = () => queryOptions({
  queryKey: ["admin-access"],
  queryFn: () => getAdminAccess(),
  staleTime: 60_000,
});

export const adminDataQueryOptions = () => queryOptions({
  queryKey: ["admin-data"],
  queryFn: () => getAdminData(),
  staleTime: 15_000,
});
