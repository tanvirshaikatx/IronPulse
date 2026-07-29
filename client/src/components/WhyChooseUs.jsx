import {
  FaDumbbell,
  FaHeartbeat,
  FaUsers,
  FaShieldAlt
} from "react-icons/fa";

const features = [
  {
    icon: <FaDumbbell className="text-5xl text-primary" />,
    title: "Professional Trainers",
    description:
      "Train with experienced and certified fitness professionals."
  },
  {
    icon: <FaHeartbeat className="text-5xl text-error" />,
    title: "Healthy Lifestyle",
    description:
      "Personalized workouts designed for your fitness goals."
  },
  {
    icon: <FaUsers className="text-5xl text-secondary" />,
    title: "Fitness Community",
    description:
      "Join thousands of members and stay motivated together."
  },
  {
    icon: <FaShieldAlt className="text-5xl text-success" />,
    title: "Secure Platform",
    description:
      "Safe booking, secure payments and verified trainers."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">

      <div className="text-center mb-14">

        <div className="badge badge-primary badge-lg mb-4">
          Why Choose Us
        </div>

        <h2 className="text-5xl font-black">
          Why IronPulse?
        </h2>

        <p className="max-w-3xl mx-auto mt-5 opacity-70">
          Everything you need to transform your fitness journey in one
          modern platform.
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {features.map((item, index) => (

          <div
            key={index}
            className="card bg-base-200 hover:bg-base-300 transition-all duration-300 shadow-xl"
          >

            <div className="card-body items-center text-center">

              {item.icon}

              <h3 className="card-title mt-4">
                {item.title}
              </h3>

              <p className="opacity-70">
                {item.description}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}