import axios from "axios";
import { QueryClient } from "@tanstack/react-query";
import { API_URL } from "./config";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      retry: (failures, error) => failures < 1 && !axios.isCancel(error) &&
        (!error.response || error.response.status >= 500),
    },
  },
});

export async function read(path, signal) {
  const response = await axios.get(API_URL + path, { signal, timeout: 25_000 });
  return response.data;
}

export function invalidateListings(...resources) {
  if (resources.includes("jobs")) void queryClient.invalidateQueries({ queryKey: ["jobs"] });
  void queryClient.invalidateQueries({
    queryKey: ["account"],
    predicate: ({ queryKey }) => resources.includes(queryKey[2]),
  });
}
