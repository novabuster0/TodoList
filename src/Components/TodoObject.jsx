export default function TodoObject({ name, state }) {
    // object is cancelled
    if (state.toLowerCase() === "cancelled") {
        console.log(name + "  cancelled");
        return <CancelledObject name={name} />;
    }
    // object is inProgress
    if (state.toLowerCase() === "inprogress") {
        console.log(name + "  inprogress");
        return <InProgressObject name={name} />;
    }
    // object is Completed
    if (state.toLowerCase() === "completed") {
        console.log(name + "  completed");
        return <CompletedObject name={name} />;
    }
}

function CancelledObject({ name }) {
    return (
        <div className=" w-full flex pl-5 pr-5 font-[inter]">
            <div className="w-full h-30 bg-[#DB4242] rounded-2xl flex justify-between pr-10 border-[#3827F1] transition-all hover:border-2">
                <p className=" w-[50%] h-full text-center flex justify-center items-center text-[#2A1241] text-5xl font-bold hover:cursor-default">
                    {name}
                </p>
                <svg
                    className="scale-75 hover:fill-white transition-all hover:scale-100 hover:cursor-pointer"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                >
                    <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                </svg>
            </div>
        </div>
    );
}
function InProgressObject({ name }) {
    return (
        <div className=" w-full flex pl-5 pr-5 font-[inter]">
            <div className="w-full h-30 bg-[#DBC142] rounded-2xl flex justify-between pr-10 border-[#3827F1] transition-all hover:border-2">
                <p className=" w-[50%] h-full text-center flex justify-center items-center text-[#2A1241] text-5xl font-bold hover:cursor-default">
                    {name}
                </p>
                <svg
                    className="scale-75 hover:fill-white transition-all hover:scale-100 hover:cursor-pointer"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                >
                    <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                </svg>
            </div>
        </div>
    );
}
function CompletedObject({ name }) {
    return (
        <div className=" w-full flex pl-5 pr-5 font-[inter]">
            <div className="w-full h-30 bg-[#42DB5B] rounded-2xl flex justify-between pr-10 border-[#3827F1] transition-all hover:border-2">
                <p className=" w-[50%] h-full text-center flex justify-center items-center text-[#2A1241] text-5xl font-bold hover:cursor-default">
                    {name}
                </p>
                <svg
                    className="scale-75 hover:fill-white transition-all hover:scale-100 hover:cursor-pointer"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                >
                    <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                </svg>
            </div>
        </div>
    );
}
