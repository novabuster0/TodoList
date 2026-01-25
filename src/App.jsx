import { useState } from "react";
import Body from "./Components/Body";
import Header from "./Components/Header";

function App() {
    const [objects, setObjects] = useState([
        { name: "make a new game", state: "cancelled" },
        { name: "make a progress in game", state: "inProgress" },
        { name: "complete a new game", state: "completed" },
    ]);

    const handleAddBtns = (name, state) => {
        let newObjects = [...objects];
        newObjects.push({ name: name, state: state });
        setObjects(newObjects);
    };
    return (
        <>
            <Header btnsHandler={handleAddBtns} />
            <Body objects={objects} />
        </>
    );
}

export default App;
