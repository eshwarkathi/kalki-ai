import { UserButton, useUser } from "@clerk/react";

function Header() {
  const { user } = useUser();

  return (
    <header className="flex items-center justify-between bg-slate-900 text-white px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold">Welcome to Kalki AI</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden md:block">
          {user?.firstName || user?.primaryEmailAddress?.emailAddress}
        </span>

        <UserButton
          afterSignOutUrl="/login"
          appearance={{
            elements: {
              avatarBox: "w-10 h-10",
            },
          }}
        />
      </div>
    </header>
  );
}

export default Header;