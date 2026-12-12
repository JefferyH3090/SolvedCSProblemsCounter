import { useState } from "react"
import Header from "./components/header"
import TotalSolved from "./components/totalSolved"
import Goal from "./components/goal"
import Statistics from "./components/statistics"
import "./App.css"

function App() {
    const [easyCount, setEasyCount] = useState(0)
    const [mediumCount, setMediumCount] = useState(0)
    const [hardCount, setHardCount] = useState(0)
    const [goal, setGoal] = useState(0)

    const totalSolved = easyCount + mediumCount + hardCount

    function increase(difficulty) {
        if (difficulty === "Easy") {
            setEasyCount(easyCount + 1)
        } else if (difficulty === "Medium") {
            setMediumCount(mediumCount + 1)
        } else if (difficulty === "Hard") {
            setHardCount(hardCount + 1)
        }
    }

    function decrease(difficulty) {
        if (difficulty === "Easy") {
            setEasyCount(Math.max(0, easyCount - 1))
        } else if (difficulty === "Medium") {
            setMediumCount(Math.max(0, mediumCount - 1))
        } else if (difficulty === "Hard") {
            setHardCount(Math.max(0, hardCount - 1))
        }
    }

    function handleSetGoal() {
        const input = prompt("Enter your goal:")

        if (input === null) {
            return
        }

        const newGoal = Number(input)

        if (Number.isInteger(newGoal) && newGoal > 0) {
            setGoal(newGoal)
        } else {
            alert("Please enter a positive integer.")
        }
    }

    return (
        <div className="app">
            <Header />

            <div className="overview">
                <TotalSolved totalSolved={totalSolved} />

                <Goal
                    goal={goal}
                    totalSolved={totalSolved}
                    handleSetGoal={handleSetGoal}
                />
            </div>

            <Statistics
                easyCount={easyCount}
                mediumCount={mediumCount}
                hardCount={hardCount}
                totalSolved={totalSolved}
                increase={increase}
                decrease={decrease}
            />
        </div>
    )
}

export default App