"use client";

import { AnimatePresence, motion } from "framer-motion";

interface DrawerProps {
    children: React.ReactNode;
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
}

export function Drawer({ children, open, onClose, title, description }: DrawerProps) {
    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/30 backdrop-blur-xs cursor-pointer"
                    />

                    {/* Drawer Container */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 380, damping: 38 }}
                        className="relative w-[400px] bg-white shadow-2xl h-full border-l border-gray-100 flex flex-col z-10"
                    >
                        {/* Header */}
                        <div className="p-5 border-b border-gray-100 flex justify-between items-start gap-4">
                            <div>
                                {title && (
                                    <h2 className="text-lg font-semibold text-gray-900 leading-none">
                                        {title}
                                    </h2>
                                )}
                                {description && (
                                    <p className="text-sm text-gray-500 mt-1.5 leading-normal">
                                        {description}
                                    </p>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                                aria-label="Close Drawer"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-5">
                            {children}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}