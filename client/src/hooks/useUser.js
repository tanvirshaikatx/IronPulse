import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import api from "../api";

export default function useUser() {

    const { user } = useAuth();

    const { data = {}, isLoading, refetch } = useQuery({

        queryKey: ["user", user?.email],

        enabled: !!user?.email,

        queryFn: async () => {

            const res = await api.get(`/me`);

            return res.data;

        }

    });

    return {

        userInfo: data,

        isLoading,

        refetch

    };

}