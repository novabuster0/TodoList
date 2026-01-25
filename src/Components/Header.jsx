export default function Header() {
    return (
        <div className="flex mb-10">
            <section
                id="input-section"
                className="flex flex-row gap-3 justify-between w-screen"
            >
                <h1
                    id="maintext"
                    className="text-[#4343CC] text-9xl mt-9 font-bold tracking-widest flex-1"
                >
                    TodoList
                </h1>

                <div id="goalinput" className="flex-3 mt-5 relative max-w-6xl">
                    <input
                        type="text"
                        name="objectname"
                        id="objectname-input"
                        className="bg-[#3827F1] rounded-2xl h-50 w-full text-6xl outline-0"
                    />
                    <p
                        id="inputplaceholder"
                        className="absolute top-[35%] left-20 w-max text-6xl opacity-50 text-[#404040]"
                    >
                        Add new Goal Todo
                    </p>
                </div>

                <section
                    id="header-inputsection-btnssection"
                    className="flex-1 flex flex-col gap-5 items-end relative top-3 text-3xl font-bold text-[#2A1241]"
                >
                    <button className="bg-[#42DB5B]  w-50 h-15 rounded-md">
                        Completed
                    </button>
                    <button className="bg-[#DBC142] w-50 h-15 rounded-md">
                        Inprogress
                    </button>
                    <button className="bg-[#DB4242] w-50 h-15 rounded-md">
                        Cancelled
                    </button>
                </section>
            </section>
        </div>
    );
}
