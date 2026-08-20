
function PetButton({ name = "", fed = false })
{
    return (
        <button
            className={`
                        w-9/12 h-24
                        rounded-4xl
                        flex flex-row items-center px-8
                        transition-colors duration-300
                        ${fed
                                ? "bg-success text-white"
                                : "bg-surface text-text border border-border"
                        }
                `}
        >
                <span className="text-3xl font-medium">
                        {name}
                </span>
              
                {fed && (
                        <span className="text-4xl ml-auto">
                                ✓
                        </span>
                )}
        </button>
    );
}

export default PetButton;