import Input from "@/elements/Input";
import SocialLogin from "./SocialLogin";

export default function LoginForm() {
  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-6 h-6 bg-blue-500 rounded-full" />
        <h1 className="text-xl font-semibold">JobPilot</h1>
      </div>

      <h2 className="text-2xl font-semibold mb-2">
        Log In to JobPilot
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        Don’t have an account?{" "}
        <span className="underline cursor-pointer">Sign Up</span>
      </p>

      <form className="space-y-4">
        <Input placeholder="Username or Email Address" />

        {/* Password with right link */}
        <div>
          <Input type="password" placeholder="Password" />
          <div className="text-right mt-1">
            <span className="text-sm text-gray-500 underline cursor-pointer">
              Forget your password
            </span>
          </div>
        </div>

        <button className="w-full py-2 rounded-md text-white bg-linear-to-r from-indigo-500 to-blue-500">
          Log In
        </button>
      </form>

      <SocialLogin type="login" />
    </div>
  );
}