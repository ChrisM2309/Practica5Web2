import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { deleteTask, getTaskById, updateTask } from '../../services/taskService';
import { CATEGORIES, PRIORITIES } from '../../utils/constants';
import { formatDateTime, getDueDateLabel, isOverdue } from '../../utils/dateHelpers';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import TaskForm from '../../components/tasks/TaskForm';

export default function TaskDetails() {
    const { taskId } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        loadTask();
    }, [taskId]);

    const loadTask = async () => {
        setLoading(true);
        const result = await getTaskById(taskId);

        if (result.success) {
            setTask(result.task);
        } else {
            toast.error(result.error || 'Error al cargar la tarea');
            navigate('/dashboard');
        }

        setLoading(false);
    };

    const handleToggleComplete = async () => {
        const result = await updateTask(taskId, {
            completed: !task.completed
        });

        if (result.success) {
            setTask({ ...task, completed: !task.completed });
            toast.success(task.completed ? 'Tarea marcada como pendiente' : 'Tarea completada');
        } else {
            toast.error('Error al actualizar la tarea');
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('¿Estás seguro de eliminar esta tarea?')) {
            return;
        }

        const result = await deleteTask(taskId);
        if (result.success) {
            toast.success('Tarea eliminada');
            navigate('/dashboard');
        } else {
            toast.error('Error al eliminar la tarea');
        }
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (editing) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <TaskForm
                    taskToEdit={task}
                    onClose={() => {
                        setEditing(false);
                        loadTask();
                    }}
                />
            </div>
        );
    }

    const category = CATEGORIES.find((item) => item.id === task.category);
    const priority = PRIORITIES.find((item) => item.id === task.priority);
    const colors = {
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
        purple: 'bg-purple-100 text-purple-800',
        gray: 'bg-gray-100 text-gray-800',
        yellow: 'bg-yellow-100 text-yellow-800',
        red: 'bg-red-100 text-red-800'
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-6">
                <Link
                    to="/dashboard"
                    className="text-blue-600 hover:underline flex items-center gap-2"
                >
                    Volver al Dashboard
                </Link>
            </div>

            <div className="card">
                <div className="flex justify-between items-start mb-6 gap-4">
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">
                            {task.title}
                        </h1>

                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[category?.color] || colors.gray}`}>
                                {category?.label || 'Sin categoría'}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[priority?.color] || colors.gray}`}>
                                {priority?.label || 'Sin prioridad'}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${task.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {task.completed ? 'Completada' : 'Pendiente'}
                            </span>
                            {task.dueDate && (
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${isOverdue(task.dueDate, task.completed) ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                                    Vence: {getDueDateLabel(task.dueDate)}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => setEditing(true)}
                            className="btn-secondary"
                        >
                            Editar
                        </button>
                        <button
                            onClick={handleDelete}
                            className="btn-danger"
                        >
                            Eliminar
                        </button>
                    </div>
                </div>

                <div className="border-t pt-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-2">Descripción</h2>
                    <p className="text-gray-600 whitespace-pre-wrap">
                        {task.description || 'Sin descripción'}
                    </p>
                </div>

                <div className="border-t pt-6 mt-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Información adicional</h2>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Creada</dt>
                            <dd className="text-gray-900">{formatDateTime(task.createdAt)}</dd>
                        </div>
                        {task.dueDate && (
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Fecha de vencimiento</dt>
                                <dd className="text-gray-900">{formatDateTime(task.dueDate)}</dd>
                            </div>
                        )}
                    </dl>
                </div>

                <div className="border-t pt-6 mt-6">
                    <button
                        onClick={handleToggleComplete}
                        className={task.completed ? 'btn-secondary w-full' : 'btn-primary w-full'}
                    >
                        {task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
                    </button>
                </div>
            </div>
        </div>
    );
}
