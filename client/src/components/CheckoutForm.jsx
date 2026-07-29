import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import api from "../api";

export default function CheckoutForm({ price }) {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    const { data } = await api.post("/create-payment-intent", {
      price,
    });

    const clientSecret = data.clientSecret;

    const card = elements.getElement(CardElement);

    const { error, paymentMethod } =
      await stripe.createPaymentMethod({
        type: "card",
        card,
      });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    const confirm = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (confirm.paymentIntent.status === "succeeded") {
      alert("Payment Successful");

      await api.post("/payments", {
        transactionId: confirm.paymentIntent.id,
        amount: price,
      });
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />

      <button
        className="btn btn-primary mt-5"
        disabled={!stripe || loading}
      >
        Pay ${price}
      </button>
    </form>
  );
}