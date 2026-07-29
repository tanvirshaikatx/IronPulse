import { useQuery } from "@tanstack/react-query";
import api from "../api";

export default function UserStats() {
  const { data = {} } = useQuery({
    queryKey: ["userStats"],
    queryFn: async () => (await api.get("/dashboard/user-stats")).data,
  });

  return (
    <div className="grid md:grid-cols-4 gap-5">
      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Bookings</div>
        <div className="stat-value">{data.bookings || 0}</div>
      </div>

      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Favorites</div>
        <div className="stat-value">{data.favorites || 0}</div>
      </div>

      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Payments</div>
        <div className="stat-value">{data.payments || 0}</div>
      </div>

      <div className="stat bg-base-200 rounded-box">
        <div className="stat-title">Spent</div>
        <div className="stat-value">${data.totalSpent || 0}</div>
      </div>
    </div>
  );
}