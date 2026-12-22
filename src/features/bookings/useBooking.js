import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router-dom";

export function useBooking() {
  const { bookingsId } = useParams();

  const {
    isLoading,
    data: booking,
    error,
  } = useQuery({
    queryKey: ["booking", bookingsId],
    queryFn: () => getBooking(bookingsId),
    retry: false,
  });

  return {
    isLoading,
    booking,
    error,
  };
}
