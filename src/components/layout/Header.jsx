import { Button } from "antd";
import { Link, Navigate, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("user");
    Navigate("/login");
  };
  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="mx-4 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/30 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo / Title */}
            <h1 className="text-lg font-semibold text-slate-700">
              e-Ombor ERP
            </h1>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              {/* <Button className="px-3 py-1.5 rounded-lg bg-white/50 hover:bg-white/70 transition text-slate-600 text-sm">
                Notifications
              </Button> */}
              <Link to="/profile">Profile</Link>
              <Button
                onClick={() => handleLogOut}
                variant="filled"
                color="danger"
              >
                Log out
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
