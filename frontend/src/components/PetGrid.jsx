
function PetGrid({children})
{
        return(
        <div className="w-full py-8 px-4 flex justify-center items-center flex-wrap flex-col gap-6">
                {children}
        </div>);
}

export default PetGrid;