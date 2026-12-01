function UserRow ({
    index, 
    style, 
    users, 
    ariaAttributes,
    onView,
    onEdit,
    onDelete,

}) {
    const user = users[index];
    
    return(
        <div 
        {...ariaAttributes}
        style={{ ...style, boxSizing: "border-box"}}
        className="py-1">
            <div className="flex h-full flex-col justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 transition 
            hover:border-blue-300 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900">{user.name}</h3>
                    <p className="truncate text-sm text-gray-500">{user.email}</p>
                    <p className="text-sm text-gray-500">Age: {user.age}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                    <button 
                        onClick={() => onView(user._id)}
                        className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                    >
                        View
                    </button>
                    <button 
                        onClick={() => onEdit(user)}
                        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Edit
                    </button>
                    <button 
                        onClick={() => onDelete(user._id)}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UserRow;