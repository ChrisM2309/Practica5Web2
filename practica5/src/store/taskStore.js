import {create} from 'zustand';

export const useTaskStore = create((set) => ({
    // inicial 
    tasks: [],
    loading: false,
    error: null, 

    // filtros 
    currentFilter: 'all',
    currentCategory: 'all',
    searchQuery: '',

    // cargar tareas 
    setTasks: (tasks) =>  set({tasks, loading: false, error: null}),

    // agregar tarea al arreglo 

    addTask: (task) => set((state) =>({
        tasks:[...state.tasks, task]})),

    // actualizar tarea por id 

    updateTask: (taskId, upadtedTask) => set((state) => ({
        tasks: state.tasks.map((task) =>
            task.id === taskId ? {...task, ...upadtedTask} : task
        )
    })), 

    // eliminar task 

    deleteTask: (taskId) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== taskId)
    })),

    // cambiar filtro activo 
    setFilter: (filter) => set({currentFilter: filter}),

    // cambiar categoria activa
    setCategory: (category) => set({currentCategory: category}),

    setSearchQuery: (searchQuery) => set({ searchQuery }),

    // estados de carga 
    setLoading: (loading) => set({loading}),
    setError: (error) => set({error, loading: false})

}));
