import { useState } from "react"

export default function Cricket() {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState (0);
    const [fours, setFours] = useState (0);

const handleSingle = () => {
    const updatedRuns = runs + 1;
    setRuns (updatedRuns);
}


const handleDouble = () => {
    const updatedRuns = runs + 2;
    setRuns (updatedRuns)
}


const handleFour = () => {
    const  updatedRuns = runs + 4;
    const updatedFours = fours + 1;
    setFours (updatedFours) 
    setRuns (updatedRuns)
}

const handleSix = () => {
    const updatedRuns = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes (updatedSixes)
    setRuns (updatedRuns)
}

    return (
        <div>
            <h2>Virat Kohli</h2>
            <p><small>Six: {sixes} </small></p>

            <p><small>Four: {fours} </small></p>
            
            {
                runs >=50 && <p>Congrats: half Century </p>
            }
            <h3>Runs: {runs}</h3>
            <button onClick={handleSingle}>single</button>
            <button onClick={handleDouble}>double</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}