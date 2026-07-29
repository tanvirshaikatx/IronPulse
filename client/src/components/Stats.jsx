import { FaUsers, FaDumbbell, FaChalkboardTeacher, FaStar } from "react-icons/fa";

export default function Stats() {
  return (
    <section className="container mx-auto px-4 -mt-16 relative z-20">
      <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 w-full">

        <div className="stat">
          <div className="stat-figure text-primary">
            <FaUsers size={28} />
          </div>
          <div className="stat-title">Members</div>
          <div className="stat-value text-primary">12K+</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary">
            <FaDumbbell size={28} />
          </div>
          <div className="stat-title">Classes</div>
          <div className="stat-value">320+</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-accent">
            <FaChalkboardTeacher size={28} />
          </div>
          <div className="stat-title">Trainers</div>
          <div className="stat-value">85+</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-warning">
            <FaStar size={28} />
          </div>
          <div className="stat-title">Rating</div>
          <div className="stat-value">4.9</div>
        </div>

      </div>
    </section>
  );
}