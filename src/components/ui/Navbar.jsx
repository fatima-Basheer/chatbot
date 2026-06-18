import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IoIosArrowUp } from "react-icons/io";
import { FaCircle } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FiMessageSquare, FiSidebar } from "react-icons/fi";
import { BsChatFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { IoTriangle } from "react-icons/io5";
import { Lock, Globe, ChevronDown, Menu } from "lucide-react";
import { useTheme } from "../Context";

function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedOption, setSelectedOption] = useState("private");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isGuestMenuOpen, setIsGuestMenuOpen] = useState(false);

  const { isDark, setIsDark } = useTheme();

  return (
    <div className="">
      <div
        className={`grid min-h-screen w-full transition-[grid-template-columns] duration-300 ease-in-out ${
          isCollapsed
            ? "md:grid-cols-[60px_1fr]"
            : "md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]"
        }`}
      >
        <div className="hidden md:block bg-gray-50/40 border-gray-100 dark:bg-black/90">
          <div className="flex h-full flex-col">
            <div
              className={`flex h-10 items-center ${
                isCollapsed ? "justify-center" : "justify-between px-4"
              }`}
            >
              {isCollapsed ? (
                <div
                  className="group relative flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-200 cursor-pointer"
                  onClick={() => setIsCollapsed(false)}
                >
                  <FiMessageSquare
                    className="text-gray-500  absolute transition-opacity duration-200 group-hover:opacity-0"
                    size={20}
                  />

                  <FiSidebar
                    className="text-gray-500 absolute opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    size={20}
                  />

                  <div className="absolute left-10 bg-black dark:bg-white text-white dark:text-black text-xs pl-6 pr-4 py-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none shadow-sm [clip-path:polygon(16px_0%,_100%_0%,_100%_100%,_16px_100%,_0%_50%)] rounded-r-full">
                    Open sidebar
                  </div>
                </div>
              ) : (
                <>
                  <Link
                    to="/"
                    className="flex items-center font-semibold hover:bg-gray-200 dark:hover:bg-[#222] p-1.5 rounded-full transition-colors"
                  >
                    <FiMessageSquare className="text-gray-500" size={16} />
                  </Link>
                  <div className="group relative flex items-center ">
                    <button
                      onClick={() => setIsCollapsed(true)}
                      className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-[#222] transition-colors"
                    >
                      <FiSidebar className="text-gray-500" size={16} />
                    </button>

                    <div className="absolute left-10 bg-black dark:bg-white text-white dark:text-black text-xs pl-6 pr-4 py-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none shadow-sm [clip-path:polygon(16px_0%,_100%_0%,_100%_100%,_16px_100%,_0%_50%)] rounded-r-full">
                      Close sidebar
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex-1 mt-2">
              <nav className="grid gap-1 px-2 text-[13px] font-medium">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `flex items-center rounded-xl transition-all duration-200 ${
                      isCollapsed
                        ? "justify-center p-2 mx-auto w-10 h-10"
                        : "gap-3 px-2.5 py-1.5"
                    } border hover:bg-gray-100 dark:hover:bg-gray-800 ${
                      isActive
                        ? "border-gray-300 dark:border-gray-600"
                        : "border-transparent"
                    }`
                  }
                  title={isCollapsed ? "New chat" : ""}
                >
                  <BsChatFill
                    className="shrink-0 text-black dark:text-white"
                    size={15}
                  />
                  {!isCollapsed && <span className="truncate">New chat</span>}
                </NavLink>

                <NavLink
                  to="/delete-all"
                  className={`flex items-center rounded-xl transition-all duration-200 ${
                    isCollapsed
                      ? "justify-center p-2 mx-auto w-10 h-10"
                      : "gap-3 px-2.5 py-1.5"
                  } hover:bg-red-100/40`}
                  title={isCollapsed ? "Delete all" : ""}
                >
                  <MdDelete className="shrink-0" size={18} />
                  {!isCollapsed && <span className="truncate">Delete all</span>}
                </NavLink>
              </nav>

              {!isCollapsed && (
                <div className="px-4 mt-9 text-[10px] space-y-4 uppercase font-medium text-black/50 tracking-[0.1em] dark:text-[#555]">
                  <p>History</p>
                  <p>Today</p>
                  <p>Next.js Advandages</p>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <div className="border border-t-gray-300 dark:border-[#222] relative">
                {isGuestMenuOpen && (
                  <div className="absolute bottom-[100%] left-2 right-2 mb-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-[#333] rounded-lg shadow-md z-50 overflow-hidden dark:text-white">
                    <div
                      onClick={() => {
                        setIsDark(!isDark);
                        setIsGuestMenuOpen(false);
                      }}
                      className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#222] cursor-pointer text-[13px] border-b border-gray-200 dark:border-[#333]"
                    >
                      {isDark ? "Toggle light mode" : "Toggle dark mode"}
                    </div>

                    <div className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#222] cursor-pointer text-[13px]">
                      Login to your account
                    </div>
                  </div>
                )}

                <div
                  onClick={() => setIsGuestMenuOpen(!isGuestMenuOpen)}
                  className={`py-3 flex justify-between items-center px-4 pb-4 cursor-pointer transition-colors duration-200 ${
                    isGuestMenuOpen
                      ? "bg-gray-200 dark:bg-black/60"
                      : "hover:bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[13px] font-medium ">
                    <FaCircle className="text-xl text-[#004742]" />
                    Guest
                  </div>
                  <div>
                    <IoIosArrowUp
                      className={`transition-transform duration-200 ${isGuestMenuOpen ? "text-gray-700 rotate-180" : "text-gray-400"}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col min-w-0">
          <header
            className={`${
              isCollapsed ? "hidden" : "flex"
            } h-14 items-center px-4 lg:h-[55px] lg:px-4 dark:bg-black/90`}
          >
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>

                <SheetContent side="left"></SheetContent>
              </Sheet>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(!openDropdown)}
                  className="flex items-center gap-2 border border-gray-200 dark:border-black/10 text-gray-600 dark:text-gray-400 hover:text-black rounded-lg px-3 py-2 min-w-[55px] bg-gray-100 hover:bg-gray-200 dark:bg-[#222] dark:hover:text-white"
                >
                  {selectedOption === "private" ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <Globe className="h-4 w-4" />
                  )}

                  <ChevronDown className="h-4 w-4 ml-auto" />
                </button>

                {openDropdown && (
                  <div className="absolute top-12 left-0 z-50 w-[300px] bg-white dark:bg-[#111] border rounded-xl shadow-lg px-2 py-3 text-black dark:text-white">
                    <div
                      onClick={() => {
                        setSelectedOption("private");
                        setOpenDropdown(false);
                      }}
                      className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-gray-100 cursor-pointer dark:hover:bg-[#222]"
                    >
                      <div className="flex items-center gap-2">
                        <div>
                          <p className="text-black dark:text-white text-sm">
                            Private
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Only you can access this chat
                          </p>
                        </div>
                      </div>

                      {selectedOption === "private" && (
                        <FaCheckCircle className="text-lg text-black dark:text-white" />
                      )}
                    </div>

                    <div
                      onClick={() => {
                        setSelectedOption("public");
                        setOpenDropdown(false);
                      }}
                      className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-gray-100 cursor-pointer dark:hover:bg-[#222] mt-3"
                    >
                      <div className="flex items-center gap-2">
                        <div>
                          <p className="text-sm text-black dark:text-white">
                            Public
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Anyone with link can access the chat
                          </p>
                        </div>
                      </div>

                      {selectedOption === "public" && (
                        <FaCheckCircle className="text-lg text-black dark:text-white" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="ml-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="py-4 px-4 bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 flex items-center gap-2">
                    <IoTriangle className="h-4 w-4" />
                    Deploy with vercel
                  </Button>
                </DropdownMenuTrigger>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1 rounded-tl-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
