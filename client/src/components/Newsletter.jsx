import { toast } from "react-hot-toast";

export default function Newsletter() {

    const subscribe = (e) => {

        e.preventDefault();

        toast.success("Subscribed Successfully!");

        e.target.reset();

    };

    return (

        <section className="hero rounded-3xl bg-primary text-primary-content py-16">

            <div className="hero-content text-center">

                <div className="max-w-2xl">

                    <h2 className="text-5xl font-black">

                        Join Our Newsletter

                    </h2>

                    <p className="py-6">

                        Get fitness tips, new classes and exclusive offers every week.

                    </p>

                    <form
                        onSubmit={subscribe}
                        className="flex flex-col md:flex-row gap-3">

                        <input

                            type="email"

                            required

                            placeholder="Enter your email"

                            className="input input-bordered text-base-content w-full"

                        />

                        <button
                            className="btn btn-neutral">

                            Subscribe

                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}