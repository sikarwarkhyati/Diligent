const ErrorState = ({ message, onRetry }) => (
  <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700">
    <p className="text-sm font-medium">{message}</p>
    {onRetry ? (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500"
      >
        Try again
      </button>
    ) : null}
  </div>
);

export default ErrorState;
