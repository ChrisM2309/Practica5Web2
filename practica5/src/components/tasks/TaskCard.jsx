import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateTask, deleteTask } from '../../services/taskService';
import { CATEGORIES } from '../../utils/constants';
import { getDueDateLabel, isOverdue } from '../../utils/dateHelpers';

export default function TaskCard({ task }) {
    const category = CATEGORIES.find((c) => c.id === task.category);
    // si se paso o no 
    const isTaskOverdue = isOverdue(task.dueDate, task.completed);
    // colores 
    const categoryColors = {
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
        purple: 'bg-purple-100 text-purple-800',
        gray: 'bg-gray-100 text-gray-800'
    };

    const handleToggleComplete = async (e) => {
        e.preventDefault();
        const result = await updateTask(task.id, { completed: !task.completed });
        if (result.success) {
            toast.success(task.completed ? 'Tarea marcada como pendiente' : 'Tarea completada');
        } else {
            toast.error('Error al actualizar la tarea');
        }
    };

    const handleDelete = async (e) => {
        e.preventDefault();

        if (!window.confirm('¿Estás seguro de eliminar esta tarea?')) {
            return;
        }

        const result = await deleteTask(task.id);
        if (result.success) {
            toast.success('Tarea eliminada');
        } else {
            toast.error('Error al eliminar la tarea');
        }
    };

    return (
        <Link to={`/tasks/${task.id}`} className="block">
            <div
                className={`card hover:shadow-lg transition-shadow ${task.completed ? 'opacity-60' : ''} ${isTaskOverdue ? 'border-2 border-red-300' : ''}`}
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-800">
                                {task.title}
                            </h3>
                            <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[category?.color] || categoryColors.gray}`}
                            >
                                {category?.label || 'Sin categoría'}
                            </span>
                            <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${task.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                            >
                                {task.completed ? 'Completada' : 'Pendiente'}
                            </span>
                        </div>

                        {task.description && (
                            <p className="text-gray-600 mb-3">{task.description}</p>
                        )}

                        {task.dueDate && (
                            <p
                                className={`text-sm ${isTaskOverdue ? 'text-red-600 font-medium' : 'text-gray-500'}`}
                            >
                                Vence: {getDueDateLabel(task.dueDate)}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <button
                            type="button"
                            onClick={handleToggleComplete}
                            className={`px-3 py-2 rounded-lg text-sm font-medium ${task.completed ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}
                        >
                            {task.completed ? 'Marcar pendiente' : 'Completar'}
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="px-3 py-2 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
