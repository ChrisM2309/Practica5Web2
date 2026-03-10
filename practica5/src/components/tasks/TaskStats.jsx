import { isOverdue } from '../../utils/dateHelpers';

export default function TaskStats({ tasks }) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const overdueTasks = tasks.filter((task) => isOverdue(task.dueDate, task.completed)).length;
    const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const stats = [
        { label: 'Total de tareas', value: totalTasks, color: 'text-blue-600' },
        { label: 'Completadas', value: completedTasks, color: 'text-green-600' },
        { label: 'Pendientes', value: pendingTasks, color: 'text-yellow-600' },
        { label: 'Vencidas', value: overdueTasks, color: 'text-red-600' },
        { label: 'Completitud', value: `${completionRate}%`, color: 'text-indigo-600' }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">
            {stats.map((stat) => (
                <div key={stat.label} className="card">
                    <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
                    <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
            ))}
        </div>
    );
}
