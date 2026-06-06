import { Sidebar } from "@/components/common/Sidebar";
import { PrebuiltComponentsDrawer } from "@/components/common/PrebuiltComponentsDrawer";
import { Providers } from "@/providers";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <Providers>
            <div className="p-3">
                <main className="flex gap-5">
                    <Sidebar />
                    <div className="flex flex-col gap-2 bg-gray-50 p-5 flex-1 h-[calc(100vh-24px)] rounded-2xl border border-gray-200">
                        {children}
                    </div>
                </main>
            </div>
            <PrebuiltComponentsDrawer />
        </Providers>
    );
};

export default DashboardLayout;
