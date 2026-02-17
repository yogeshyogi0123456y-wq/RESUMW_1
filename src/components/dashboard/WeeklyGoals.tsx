import { Progress } from '../ui/Progress'; import { cn } from '../../lib/utils';

const WeeklyGoals = () => {
    const days = [
        { name: 'Mon', active: true },
        { name: 'Tue', active: true },
        { name: 'Wed', active: false },
        { name: 'Thu', active: true },
        { name: 'Fri', active: false },
        { name: 'Sat', active: false },
        { name: 'Sun', active: false },
    ];

    return (
        <div className="space-y-6">
            <div>
                <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium text-gray-600">Problems Solved</span>
                    <span className="text-sm font-bold text-gray-900">12/20 this week</span>
                </div>
                <Progress value={60} />
            </div>

            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                {days.map((day) => (
                    <div key={day.name} className="flex flex-col items-center gap-2">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition",
                            day.active
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-gray-200 text-gray-400"
                        )}>
                            {day.name[0]}
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium uppercase">{day.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklyGoals;
