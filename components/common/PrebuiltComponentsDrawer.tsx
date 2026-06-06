"use client";

import { Drawer } from "@/components/ui/Drawer";
import { setComponentsDrawerOpen } from "@/store/slices/SidebarSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";

interface PrebuiltComponentItem {
    id: string;
    name: string;
    description: string;
    category: string;
    preview: React.ReactNode;
}

const PREBUILT_COMPONENTS: PrebuiltComponentItem[] = [
    {
        id: "hero-gradient",
        name: "Gradient Hero",
        description: "Eye-catching banner with dual CTA buttons and vibrant background gradient.",
        category: "Hero",
        preview: (
            <div className="w-full h-24 rounded-lg bg-linear-to-r from-violet-600 via-indigo-600 to-blue-600 p-3 flex flex-col justify-between text-white overflow-hidden shadow-sm">
                <div className="space-y-1">
                    <div className="w-2/3 h-2 bg-white/30 rounded-full" />
                    <div className="w-1/2 h-1.5 bg-white/20 rounded-full" />
                </div>
                <div className="flex gap-1.5">
                    <div className="w-8 h-3 bg-white rounded-md" />
                    <div className="w-8 h-3 bg-white/20 rounded-md" />
                </div>
            </div>
        )
    },
    {
        id: "features-grid",
        name: "3-Column Grid",
        description: "Clean feature overview grid with icons, headings, and short descriptions.",
        category: "Features",
        preview: (
            <div className="w-full h-24 rounded-lg bg-gray-50 border border-gray-150 p-3 grid grid-cols-3 gap-2 overflow-hidden">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col gap-1.5 items-center justify-center p-1 bg-white border border-gray-100 rounded-md">
                        <div className="w-4 h-4 rounded-full bg-violet-100 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                        </div>
                        <div className="w-full h-1 bg-gray-300 rounded-full" />
                        <div className="w-2/3 h-0.5 bg-gray-200 rounded-full" />
                    </div>
                ))}
            </div>
        )
    },
    {
        id: "pricing-tier",
        name: "Comparison Tiers",
        description: "Three tier structure including standard, pro, and enterprise options.",
        category: "Pricing",
        preview: (
            <div className="w-full h-24 rounded-lg bg-gray-50 border border-gray-150 p-3 flex gap-2 items-center overflow-hidden justify-center">
                <div className="w-1/3 h-16 bg-white border border-gray-100 rounded-md p-1 flex flex-col justify-between">
                    <div className="w-1/2 h-1 bg-gray-300 rounded-full" />
                    <div className="w-2/3 h-2 bg-gray-200 rounded-full" />
                </div>
                <div className="w-1/3 h-18 bg-violet-50 border border-violet-200 rounded-md p-1 flex flex-col justify-between relative shadow-xs">
                    <div className="w-1/2 h-1 bg-violet-400 rounded-full" />
                    <div className="w-2/3 h-2 bg-violet-600 rounded-full" />
                </div>
                <div className="w-1/3 h-16 bg-white border border-gray-100 rounded-md p-1 flex flex-col justify-between">
                    <div className="w-1/2 h-1 bg-gray-300 rounded-full" />
                    <div className="w-2/3 h-2 bg-gray-200 rounded-full" />
                </div>
            </div>
        )
    },
    {
        id: "navbar-modern",
        name: "Glassmorphic Navbar",
        description: "Premium fixed header with logo, links, and profile dropdown action.",
        category: "Header",
        preview: (
            <div className="w-full h-20 rounded-lg bg-gray-50 border border-gray-150 p-2 flex flex-col justify-start overflow-hidden">
                <div className="w-full h-8 bg-white/80 backdrop-blur-xs border border-gray-200/80 rounded-md px-2 flex items-center justify-between shadow-xs">
                    <div className="w-4 h-4 rounded bg-gradient-to-tr from-violet-500 to-indigo-500" />
                    <div className="flex gap-2">
                        <div className="w-6 h-1 bg-gray-300 rounded-full" />
                        <div className="w-6 h-1 bg-gray-300 rounded-full" />
                        <div className="w-6 h-1 bg-gray-300 rounded-full" />
                    </div>
                    <div className="w-4 h-4 rounded-full bg-indigo-100" />
                </div>
            </div>
        )
    },
    {
        id: "footer-clean",
        name: "Multi-Column Footer",
        description: "Clean layout for sitemap links, social icons, and copyright text.",
        category: "Footer",
        preview: (
            <div className="w-full h-20 rounded-lg bg-gray-900 p-3 flex flex-col justify-between overflow-hidden">
                <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-1">
                            <div className="w-full h-1 bg-gray-600 rounded-full" />
                            <div className="w-2/3 h-0.5 bg-gray-700 rounded-full" />
                            <div className="w-3/4 h-0.5 bg-gray-700 rounded-full" />
                        </div>
                    ))}
                </div>
                <div className="border-t border-gray-800 pt-1 flex justify-between">
                    <div className="w-12 h-1 bg-gray-700 rounded-full" />
                    <div className="w-8 h-1 bg-gray-700 rounded-full" />
                </div>
            </div>
        )
    }
];

export function PrebuiltComponentsDrawer() {
    const dispatch = useDispatch();
    const isOpen = useSelector((state: RootState) => state.sidebar.componentsDrawerOpen);

    const handleClose = () => {
        dispatch(setComponentsDrawerOpen(false));
    };

    return (
        <Drawer
            open={isOpen}
            onClose={handleClose}
            title="Prebuilt Components"
            description="Drag or click UI sections to add them directly onto your canvas layout."
        >
            <div className="flex flex-col gap-5">
                {/* Search Bar placeholder */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search sections..."
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400"
                    />
                </div>

                {/* Categories & Lists */}
                <div className="flex flex-col gap-4">
                    {PREBUILT_COMPONENTS.map((item) => (
                        <div
                            key={item.id}
                            className="group border border-gray-100 hover:border-gray-200 rounded-xl p-3 bg-white hover:shadow-xs transition-all flex flex-col gap-3"
                        >
                            {/* Header Info */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="inline-block text-[10px] font-semibold tracking-wider text-violet-600 uppercase bg-violet-50 px-2 py-0.5 rounded-full mb-1">
                                        {item.category}
                                    </span>
                                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-violet-600 transition-colors">
                                        {item.name}
                                    </h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            {/* Mockup Preview Container */}
                            <div className="relative rounded-lg overflow-hidden border border-gray-100">
                                {item.preview}
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                            </div>

                            {/* Actions */}
                            <button
                                type="button"
                                onClick={() => {
                                    alert(`Adding prebuilt component: ${item.name}`);
                                    handleClose();
                                }}
                                className="w-full py-2 bg-gray-900 hover:bg-violet-600 text-white font-medium text-xs rounded-xl shadow-xs transition-all cursor-pointer hover:shadow-sm"
                            >
                                Add Component
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </Drawer>
    );
}
