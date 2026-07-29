export function PageTitle({ title }) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-4xl font-bold">
        {title}
      </h1>
    </div>
  );
}

export function Empty({ text }) {
  return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-semibold">
        {text}
      </h2>
    </div>
  );
}

export function Loading() {
  return (
    <div className="flex justify-center py-20">
      <span className="loading loading-spinner loading-lg"></span>
    </div>
  );
}