const Sidebar = () => {
    return (
        <div className="w-64 min-h-screen bg-white shadow-md p-4">
            <h2 className="text-xl font-bold text-green-600 mb-6">FormApp</h2>
            <ul className="space-y-3 text-gray-700">
                <li className="font-medium">Dashboard</li>
                <li className="font-medium text-green-600">Forms</li>
                <li>Users</li>
                <li>Settings</li>
                <li>Help</li>
            </ul>
        </div>
    );
};

export default Sidebar;
