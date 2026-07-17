import { SignIn } from "@clerk/react";

function Login() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-slate-100"
    >
      <SignIn />
    </div>
  );
}

export default Login;