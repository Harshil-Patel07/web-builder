"use client";
import { RootState } from "@/store";
import { toggleSidebar, toggleComponentsDrawer } from "@/store/slices/SidebarSlice";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
    AssetsIcon,
    ChevronLeftDoubleIcon,
    ChevronRightDoubleIcon,
    ComponentsIcon,
    DashboardIcon,
} from "@/components/icons";

export const Sidebar = () => {
    const isOpen = useSelector((state: RootState) => state.sidebar.open);
    const dispatch = useDispatch();

    return (
        <aside
            className={`flex flex-col gap-4 bg-gray-50 p-4 h-[calc(100vh-24px)] rounded-2xl border border-gray-200 transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-20"}`}
        >
            <div
                className={`flex items-center ${isOpen ? "justify-between" : "justify-center"} pb-2 border-b border-gray-200`}
            >
                {isOpen && (
                    <span className="font-bold text-gray-800 text-lg">WebBuilder</span>
                )}
                <button
                    type="button"
                    onClick={() => dispatch(toggleSidebar())}
                    className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                    aria-label="Toggle Sidebar"
                >
                    {isOpen ? (
                        <ChevronLeftDoubleIcon className="w-5 h-5" />
                    ) : (
                        <ChevronRightDoubleIcon className="w-5 h-5" />
                    )}
                </button>
            </div>

            <div className="flex flex-col gap-2">
                <Link
                    href="/dashboard"
                    className={`flex items-center gap-3 p-2.5 rounded-xl text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all ${isOpen ? "" : "justify-center"}`}
                >
                    <DashboardIcon className="w-5 h-5 shrink-0" />
                    {isOpen && <span className="font-medium text-sm">Dashboard</span>}
                </Link>

                <button
                    type="button"
                    onClick={() => dispatch(toggleComponentsDrawer())}
                    className={`flex items-center gap-3 p-2.5 rounded-xl text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all w-full text-left cursor-pointer ${isOpen ? "" : "justify-center"}`}
                >
                    <ComponentsIcon className="w-5 h-5 shrink-0" />
                    {isOpen && <span className="font-medium text-sm">Components</span>}
                </button>

                <button
                    type="button"
                    className={`flex items-center gap-3 p-2.5 rounded-xl text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all w-full text-left cursor-pointer ${isOpen ? "" : "justify-center"}`}
                >
                    <AssetsIcon className="w-5 h-5 shrink-0" />
                    {isOpen && <span className="font-medium text-sm">Assets</span>}
                </button>
            </div>
        </aside>
    );
};
