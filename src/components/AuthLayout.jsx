// src/components/AuthLayout.jsx

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen  flex items-center justify-center bg-[#1E293B] relative overflow-hidden">
      {/* blurred yellow glow */}
      <div className="absolute w-72 h-72 bg-yellow-500/30 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-yellow-600/20 rounded-full blur-3xl bottom-10 right-10"></div>

      {/* glass card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
        {children}
      </div>
    </div>
  );
}
