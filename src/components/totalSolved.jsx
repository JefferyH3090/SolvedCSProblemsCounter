function TotalSolved({ totalSolved }) {
    return(
        <div className="totalSolvedBox">
            <p>Total problems solved</p>
            <div className="solvedNum">
                {totalSolved}
            </div>
            <p>Across all difficulties</p>
        </div>
        
    )
}

export default TotalSolved