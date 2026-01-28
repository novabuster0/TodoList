import { useState, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
const removeDuration = 200; //in ms

export default function TodoObject({ name, state, index, handleObjectRemove }) {
    // object is cancelled
    if (state.toLowerCase() === "cancelled") {
        return (
            <CancelledObject
                name={name}
                index={index}
                handleObjectRemove={handleObjectRemove}
            />
        );
    }
    // object is inProgress
    if (state.toLowerCase() === "inprogress") {
        return (
            <InProgressObject
                name={name}
                index={index}
                handleObjectRemove={handleObjectRemove}
            />
        );
    }
    // object is Completed
    if (state.toLowerCase() === "completed") {
        return (
            <CompletedObject
                name={name}
                index={index}
                handleObjectRemove={handleObjectRemove}
            />
        );
    }
}

function CancelledObject({ name, index, handleObjectRemove }) {
    const color = "#DB4242";
    return Object({ name, index, handleObjectRemove, color });
}

function InProgressObject({ name, index, handleObjectRemove }) {
    const color = "#DBC142";
    return Object({ name, index, handleObjectRemove, color });
}

function CompletedObject({ name, index, handleObjectRemove }) {
    const color = "#42DB5B";
    return Object({ name, index, handleObjectRemove, color });
}

function Object({ name, index, handleObjectRemove, color }) {
    const CurrentTodoRef = useRef(null);
    useGSAP(
        () => {
            gsap.from(CurrentTodoRef.current, {
                scale: 0.5,
                duration: 1,
                ease: "elastic.out(1,.7)",
            });

            const handleClick = () => {
                gsap.to(CurrentTodoRef.current, {
                    scale: 0.5,
                    duration: removeDuration / 1000,
                    onComplete: () => {
                        gsap.set(CurrentTodoRef.current, { scale: 1 });
                    },
                });
            };

            CurrentTodoRef.current.addEventListener("click", handleClick);

            return () => {
                // Cleanup: remove listener and kill animations
                CurrentTodoRef.current?.removeEventListener(
                    "click",
                    handleClick,
                );
                gsap.killTweensOf(CurrentTodoRef.current, true);
            };
        },
        { dependencies: [index] },
    );

    return (
        <div
            id={index}
            ref={CurrentTodoRef}
            className=" w-full flex pl-5 pr-5 font-[inter]"
        >
            <div
                className={
                    "w-full h-30 bg-[" +
                    color +
                    "] rounded-2xl flex justify-between pr-10 border-[#3827F1] transition-all hover:border-2 max-sm:rounded-full max-sm:h-20"
                }
            >
                <p className=" w-[50%] h-full pl-20 flex items-center text-[#2A1241] text-5xl font-bold hover:cursor-default">
                    {name}
                </p>
                <svg
                    onClick={() => {
                        setTimeout(() => {
                            handleObjectRemove(index);
                        }, removeDuration);
                    }}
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
