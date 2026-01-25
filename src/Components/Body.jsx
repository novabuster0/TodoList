import TodoObject from "./TodoObject";

export default function Body({ objects }) {
    return (
        <div className="flex flex-col gap-5">
            {objects.map((object) => {
                return (
                    <div>
                        <TodoObject name={object.name} state={object.state} />
                    </div>
                );
            })}
        </div>
    );
}
