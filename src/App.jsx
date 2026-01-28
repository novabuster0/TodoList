import { useEffect, useState } from "react";
import Body from "./Components/Body";
import Header from "./Components/Header";

function App() {
    const localStorageDataName = "objects";
    const [objects, setObjects] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem(localStorageDataName);
        if (saved) {
            setObjects(JSON.parse(saved));
        }
    }, []);

    const handleAddBtns = (name, state) => {
        let newObjects = [...objects];
        newObjects.push({
            name: name,
            state: state,
            number: newObjects.length,
        });
        setObjects(newObjects);
        localStorage.setItem(localStorageDataName, JSON.stringify(newObjects));
    };

    const handleremoveObjectBtn = (objectIndex) => {
        let newObjects = objects
            .filter((object, index) => objectIndex !== index)
            .map((object, index) => ({
                name: object.name,
                state: object.state,
                number: index,
            }));
        setObjects(newObjects);
        localStorage.setItem(localStorageDataName, JSON.stringify(newObjects));
    };

    return (
        <div className="min-h-screen h-screen flex flex-col ">
            <Header btnsHandler={handleAddBtns} />
            <Body
                objects={objects}
                objectRemoveHandler={handleremoveObjectBtn}
            />
        </div>
    );
}

export default App;
