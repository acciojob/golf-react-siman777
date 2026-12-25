import React, { useState, useEffect } from "react";
import "../styles/App.css";

const App = () => {

    const [renderBall, setRenderBall] = useState(false);
    const [posi, setPosi] = useState(0);

    const ballPosition = {
        left: `${posi}px`
    };

    const buttonClickHandler = () => {
        setRenderBall(true);
    };

    const renderBallOrButton = () => {
        if (renderBall) {
            return <div className="ball" style={ballPosition}></div>;
        } else {
            return (
                <button className="start" onClick={buttonClickHandler}>
                    Start
                </button>
            );
        }
    };

    useEffect(() => {
        if(!renderBall) return;
        const handleKeyDown = (e) => {
            if (e.key === "ArrowRight") {
                setPosi(prev=>prev+5);
            }
        }
        document.addEventListener("keydown", handleKeyDown)

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [renderBall]);

    // Handle keyboard events

    return (
        <div className="playground">
            {renderBallOrButton()}
        </div>
    );
};

export default App;