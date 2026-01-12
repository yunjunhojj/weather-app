import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router";
import { router } from "../routes/router";
import { preloadDistrictIndex } from "../../entities/place/lib/koreaDistricts";

const queryClient = new QueryClient();

preloadDistrictIndex();

export function AppProviders() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
