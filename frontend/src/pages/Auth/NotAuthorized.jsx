export default function NotAuthorized() {
  return (
    <div className="flex h-screen items-center justify-center bg-blue-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-700 mb-2">
          Access Denied 🚫
        </h1>
        <p className="text-gray-600">
          You don’t have permission to view this page.
        </p>
      </div>
    </div>
  );
}
