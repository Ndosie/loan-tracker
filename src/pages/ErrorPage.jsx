import { useNavigate, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div id="error-page" className=" flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-blue-600">
        Mic Finance - Loan Tracker
      </h1>
      <p className="m-2">Sorry, an unexpected error has occurred.</p>
      <p className="m-2">
        <i>{error.statusText || error.message}</i>
      </p>
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-2 py-1 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          Go to Dashboard
        </button>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
