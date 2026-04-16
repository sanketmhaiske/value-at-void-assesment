'use client';
import { RecoilRoot } from "recoil";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Sidebar from "@/components/global/Sidebar";
import { usePathname, useRouter } from "next/navigation";
import { Fragment } from "react/jsx-runtime";
import { AlertModal } from "@/components/global/alertModal";
import TopBar from "@/components/global/TopBar";
import { Suspense, useEffect } from "react";




export default function RecoilProvider({ children }: { children: React.ReactNode }) {
    const queryClient = new QueryClient()
    const pathname = usePathname()
    const router = useRouter();
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token && pathname !== "/overview") {
            router.replace("/overview");
        }

        if (!token && pathname !== "/") {
            router.replace("/");
        }
    }, []);

    return (
        <Suspense>
            <RecoilRoot>
                <QueryClientProvider client={queryClient}>
                    <AlertModal />
                    {/* Path / is for login page */}
                    {pathname !== "/overview" && pathname !== "/" && pathname !== "/auth/signup" && <TopBar />}
                    {pathname !== "/" && pathname !== "/auth/signup" ?
                        <Fragment>
                            <section className={`flex h-[calc(100vh-80px)] w-full`}>
                                <Sidebar />
                                <div className="flex h-full w-[calc(100%-320px)] left-75 relative rounded-2xl m-4 ml-0 overflow-hidden">
                                    {children}
                                </div>

                            </section>
                            {pathname === "/overview" && <TopBar />}
                        </Fragment>
                        :
                        <Fragment>
                            {children}
                        </Fragment>
                    }
                </QueryClientProvider>
            </RecoilRoot>
        </Suspense>
    )
}