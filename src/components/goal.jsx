import Button from "./button"

function Goal({ goal, totalSolved, handleSetGoal }) {
    const percentage = goal > 0 ? (totalSolved / goal) * 100 : 0

    return (
        <div className="goalBox">
            <div className="boxTopRow">
                <p>Goal completion</p>

                <Button
                    className="setGoalButton"
                    onClick={handleSetGoal}
                    text={goal > 0 ? "Edit goal" : "Set goal"}
                />
            </div>

            <div className="boxBottomRow">
                <h2>{percentage.toFixed(0)}%</h2>

                <div className="progressBar">
                    <div className="progressFill" style={{ width: `${Math.min(percentage, 100)}%` }}/>
                </div>

                <p>{goal > 0 ? `${totalSolved} / ${goal} problems` : "No goal set"}</p>
            </div>
        </div>
    )
}

export default Goal