import { NavLink, Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => {
  return (
    <div className="h-full pt-4 bg-gradient-to-br from-sky-100 via-white to-indigo-100">
      {/* HEADER */}
      <Header />

      {/* BODY */}
      <div className="flex gap-6 px-4 py-6">
        {/* SIDEBAR */}
        <aside className="w-64 shrink-0">
          <div className="h-[calc(100vh-140px)] rounded-2xl bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.05)] p-4">
            <nav className="space-y-1">
              {[
                { label: "Dashboard", path: "/" },
                { label: "Products", path: "/products" },
                { label: "Orders", path: "/orders" },
                { label: "Warehouse", path: "/warehouse" },
                { label: "Reports", path: "/reports" },
                { label: "Settings", path: "/settings" },
              ].map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `
                    group flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                    ${
                      isActive
                        ? "bg-white/70 text-slate-800 shadow-sm"
                        : "text-slate-600 hover:bg-white/50 hover:text-slate-800"
                    }
                    `
                  }
                >
                  {/* <span className="h-2 w-2 rounded-full bg-indigo-400 opacity-0 group-hover:opacity-100 transition" /> */}
                  <span className="text-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1">
          <div className="min-h-[calc(100vh-140px)] rounded-2xl bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.05)] p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
