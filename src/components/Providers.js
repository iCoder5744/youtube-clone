"use client";

import { SidebarProvider } from "@/components/Sidebar/SidebarContext";



export default function Providers({ children }) {
    return (


            
                <SidebarProvider>
                    {children}
                </SidebarProvider>
            


    );
}