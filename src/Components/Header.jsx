import { useState } from "react";

export default function Header({ btnsHandler }) {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    addEventListener("resize", () => {
        setWindowWidth(window.innerWidth);
    });
    return (
        <div className="flex mb-10 gap-5">
            <section
                id="input-section"
                className="flex flex-row gap-3 justify-between w-screen max-sm:flex-col"
            >
                <h1
                    id="maintext"
                    className="flex items-center justify-center text-[#4343CC] text-9xl mt-9 font-bold tracking-widest flex-1 max-sm:text-6xl max-sm:font-semibold "
                >
                    TodoList
                </h1>

                <div id="goalinput" className="flex-3 mt-5 relative max-w-6xl ">
                    <input
                        type="text"
                        name="objectname"
                        id="objectname-input"
                        className="goalInput bg-[#3827F1] rounded-2xl h-50 w-full text-6xl outline-0 hover:cursor-pointer max-sm:rounded-full max-sm:h-20 max-sm:text-3xl pl-10 [&:focus+label]:opacity-0"
                    />
                    <label
                        htmlFor="objectname-input"
                        id="inputplaceholder"
                        className="absolute top-[35%] left-20 w-max text-6xl opacity-50 text-[#404040] hover:cursor-pointer  max-sm:left-15 max-sm:text-4xl max-sm:top-[25%]"
                    >
                        Add new Goal Todo
                    </label>
                </div>
            </section>
            <section
                id="header-inputsection-btnssection"
                className="flex-1 flex flex-col gap-5 items-end relative top-3 text-3xl font-bold text-[#2A1241]"
            >
                <button
                    onClick={() => {
                        const goalName =
                            document.getElementById("objectname-input").value;
                        btnsHandler(goalName, "completed");
                    }}
                    className="bg-[#42DB5B]  w-50 h-15 rounded-md hover:cursor-pointer hover:scale-90 active:scale-75 duration-200 transition-all max-sm:rounded-[50%] max-sm:w-10 max-sm:h-10"
                >
                    {window.innerWidth > 640 ? (
                        "Completed"
                    ) : (
                        <svg
                            className="w-10"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                        >
                            <path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
                        </svg>
                    )}
                </button>
                <button
                    onClick={() => {
                        const goalName =
                            document.getElementById("objectname-input").value;
                        btnsHandler(goalName, "inprogress");
                    }}
                    className="bg-[#DBC142] w-50 h-15 rounded-md hover:cursor-pointer hover:scale-90 active:scale-75 duration-200 transition-all max-sm:rounded-[50%] max-sm:w-10 max-sm:h-10"
                >
                    {window.innerWidth > 640 ? "InProgress" : "-"}
                </button>
                <button
                    onClick={() => {
                        const goalName =
                            document.getElementById("objectname-input").value;
                        btnsHandler(goalName, "cancelled");
                    }}
                    className="bg-[#DB4242] w-50 h-15 rounded-md hover:cursor-pointer hover:scale-90 active:scale-75 duration-200 transition-all max-sm:rounded-[50%] max-sm:w-10 max-sm:h-10"
                >
                    {window.innerWidth > 640 ? "Cancelled" : "X"}
                </button>
            </section>
        </div>
    );
}
