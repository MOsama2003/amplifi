import { useQuery } from "@tanstack/react-query";
import { API_CONSTANTS } from "../../constants/api";
import { Get } from "../../api";

export const useConfirmEmail = ({userId, code}) => {
    return useQuery({
        queryKey: [API_CONSTANTS.AUTH.confirmEmail],
        queryFn: () => {
          return Get({
            path: API_CONSTANTS.AUTH.confirmEmail,
            params: {userId, code}
          });
        },
      });
}