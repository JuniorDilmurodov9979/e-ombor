// Helper to decode a JWT token if that's what is stored
const parseJwt = (token) => {
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Failed to decode JWT from localStorage 'user'", e);
    return null;
  }
};

const Dashboard = () => {
  const stored = localStorage.getItem("user");

  let user = null;

  // 1) Try to parse as JSON (if you did localStorage.setItem("user", JSON.stringify(obj)))
  if (stored) {
    try {
      user = JSON.parse(stored);
    } catch (e) {
      // 2) If it isn't JSON, assume it's a JWT token string and try to decode
      user = parseJwt(stored);
    }
  }
  ``;
  //   console.log("user all info", user);
  //   console.log("given_name:", user?.given_name);
  //   console.log(user?.picture);

  return (
    <div>
      <span>Dashboard</span>
      <div className="flex items-center gap-5">
        <img src={user?.picture} alt="user picture" />
        <h2>
          {user?.given_name} {user?.family_name}
        </h2>
      </div>
    </div>
  );
};

export default Dashboard;
