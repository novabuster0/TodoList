import TodoObject from "./TodoObject";



export default function Body({ objects, objectRemoveHandler }) {
    return (
        <div className="flex-1 flex flex-col gap-5 overflow-y-auto custom-scroll pr-2">
            {objects.map((object, i) => {
                return (
                    <div>
                        <TodoObject
                            name={object.name}
                            state={object.state}
                            index={i}
                            handleObjectRemove={objectRemoveHandler}
                        />
                    </div>
                );
            })}
        </div>
    );
}
