import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../components/CheckoutForm";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

export default function Payment() {
  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-8">
        Complete Payment
      </h2>

      <Elements stripe={stripePromise}>
        <CheckoutForm price={49} />
      </Elements>
    </div>
  );
}