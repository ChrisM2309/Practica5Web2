import { create } from 'zustand';
import { persist } from 'zustand/middleware';


export const useUIStore = create(
    persist(
        (set) => ({
            theme: 'light', 
            sidebarOpen: true,

            // cambiar tema de uno a otro 
            toggleTheme: () => set((state) => ({
                theme: state.theme === 'light' ? 'dark' : 'light'
            })),

            // manejo de sidebar
            toggleSidebar: () => set((state) => ({
                sidebarOpen: !state.sidebarOpen
            })),

            setSidebarOpen: (open) => set({ sidebarOpen: open })
        }),
        {
            // guardar preferencias en localStorage  
            name: 'ui-preferences', 
            partialize: (state) => ({
                theme: state.theme
            })
        }
    )
);