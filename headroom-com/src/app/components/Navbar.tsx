import React from "react";

function Navbar() {
  return (
    <div className="fixed top-0 left-0 z-50 mx-10 flex w-[calc(100%-5rem)] items-center justify-between rounded-xl bg-white/30 px-6 py-3 backdrop-blur-md">
      <div>
        <ul className="flex items-center gap-4">
          <li className="mr-3 cursor-pointer text-xl font-bold text-black transition duration-200 hover:text-black/80">
            headroom
          </li>
          <li className="rounded px-2 py-1 transition duration-200 hover:bg-white/40">
            Platform
          </li>
          <li className="rounded px-2 py-1 transition duration-200 hover:bg-white/40">
            About
          </li>
        </ul>
      </div>

      <div>
        <button
          type="submit"
          className="mx-1.5 rounded bg-white/40 px-3 py-1 transition duration-200 backdrop-blur-sm hover:bg-white/60"
        >
          Login
        </button>
        <button
          type="submit"
          className="rounded bg-blue-600 px-3 py-1 text-white transition duration-200 hover:bg-blue-500"
        >
          Get access now
        </button>
      </div>
    </div>
  );
}

export default Navbar;
