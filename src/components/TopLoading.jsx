function TopLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-2xl font-bold text-blue-500">
        Mic Finance - Loan Tracker
      </h1>
      <p className="text-2xl text-gray-700">Please wait....</p>
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
    </div>
  );
}

export default TopLoading;
