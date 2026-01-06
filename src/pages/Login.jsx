import AuthLayout from "../components/AuthLayout";
import loginBg from "../assets/login_bg.jpg";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <>
      <img src={loginBg} className={`absolute z-[-1] w-screen h-screen`}></img>
      {/* <AuthLayout> */}
      <div className="flex flex-col justify-center min-h-screen bg-black/20 backdrop-blur-xs">
        <div className="w-[450px] mx-auto pt- bg-black/70 backdrop-blur-xl p-8 rounded-2xl shadow-[0_0_40px_rgba(255,199,0,0.3)] border border-yellow-400/20">
          <h2 className="text-3xl font-semibold text-yellow-400 text-center mb-6">
            Login
          </h2>

          <Form
            layout="vertical"
            onFinish={(values) => {
              const user = {
                email: values.email,
                password: values.password,
                provider: "local",
              };

              localStorage.setItem("user_custom", JSON.stringify(user));
              message.success("Logged in successfully");
              navigate("/");
            }}
          >
            <Form.Item
              label={<span className="text-white">Email</span>}
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Invalid email format" },
              ]}
            >
              <Input
                placeholder="you@example.com"
                className="bg-white/20 text-white"
              />
            </Form.Item>

            <Form.Item
              label={<span className="text-white">Password</span>}
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                placeholder="••••••••"
                className="bg-white/20 text-white"
              />
            </Form.Item>

            <Form.Item>
              <Button
                htmlType="submit"
                block
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold border-none"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <GoogleLogin
            onSuccess={(response) => {
              if (!response.credential) return;

              // Decode Google JWT token
              const user = jwtDecode(response.credential);
              console.log("User:", user);
              localStorage.setItem(
                "user",
                JSON.stringify({
                  name: user.name,
                  email: user.email,
                  picture: user.picture,
                  provider: "google",
                })
              );
              localStorage.setItem("auth_token", response.credential);
              navigate("/");

              // Example fields:
              // user.name
              // user.email
              // user.picture
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />

          <p className="text-center text-white/70 text-sm mt-4">
            Don't have an account?{" "}
            <a href="/register" className="text-yellow-400 hover:underline">
              Register
            </a>
          </p>
        </div>
      </div>
      {/* </AuthLayout> */}
    </>
  );
}
