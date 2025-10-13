export default function NotAuthorized() {
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Access Denied 🚫</h1>
        <p className="text-gray-300 text-lg">
          You don’t have permission to view this page.
        </p>
      </div>
    </div>
  );
}
