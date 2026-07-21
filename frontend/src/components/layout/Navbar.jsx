import { Bell, Search, UserCircle2 } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
      <div className="flex items-center gap-3">
        <Search className="text-slate-400" />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-white"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell className="cursor-pointer text-slate-300" />
        <UserCircle2 size={34} />
      </div>
    </header>
  );
}

export default Navbar;