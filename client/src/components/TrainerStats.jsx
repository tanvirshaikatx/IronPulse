import { useQuery } from "@tanstack/react-query";
import api from "../api";

export default function TrainerStats() {
  const { data = {} } = useQuery({
    queryKey: ["trainerStats"],
    queryFn: async () =>
      (await api.get("/dashboard/trainer-stats")).data,
  });

  return (
    <div className="grid md:grid-cols-3 gap-5">
      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Classes</div>
        <div className="stat-value">{data.classCount || 0}</div>
      </div>

      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Bookings</div>
        <div className="stat-value">{data.totalBookings || 0}</div>
      </div>

      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Forum Posts</div>
        <div className="stat-value">{data.posts || 0}</div>
      </div>
    </div>
  );
}