import { createBrowserRouter } from "react-router";
import { HomePage } from "../../pages/home/ui/HomePage";
import { PlaceDetailPage } from "../../pages/place-detail/ui/PlaceDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/place/:placeId",
    element: <PlaceDetailPage />,
  },
]);
