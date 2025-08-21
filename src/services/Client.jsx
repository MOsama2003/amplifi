import * as React from "react";
import { QueryClient } from "@tanstack/react-query";
import { CACHE_TIME, STALE_TIME } from "../constants/api";
import { getItem, removeItem, setItem } from "./webApiServices/storageService";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { STORAGE_KEYS } from "../constants/queryKeys";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      getNextPageParam: (lastPage) => lastPage?.meta?.hasNextPage,
      refetchOnWindowFocus:false,
      onError: (e) =>
        console.warn("Error in useQuery: ", e?.message.validationErrors),
    },
    mutations: {
      onError: (e) =>
        console.warn("Error in useMutation: ", e?.message.validationErrors),
    },
  },
});

export default function ApiClientProvider(props) {
  const { children } = props;

  const createpersister = React.useCallback((key = "reactQuery") => {
    return {
      restoreClient: () => getItem(key),
      removeClient: () => removeItem(key),
      persistClient: (client) => setItem(key, client),
    };
  }, []);

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: createpersister(),
        dehydrateOptions: {
          shouldDehydrateQuery: (query) => {
            return (
              query.state.status === "success" &&
              query?.queryKey?.includes(STORAGE_KEYS.USER)
            );
          },
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
