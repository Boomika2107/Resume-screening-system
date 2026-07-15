import { useEffect, useState } from "react";

function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {

        fetch("http://127.0.0.1:5000/history")
            .then(res => res.json())
            .then(data => setHistory(data));

    }, []);

    return (

        <div className="result-box">

            <h2>📜 Previous Analyses</h2>

            {history.map((item, index) => (

                <div className="history-card" key={index}>

                    <h3>{item.match_percentage}% Match</h3>

                    <p>{item.experience}</p>

                </div>

            ))}

        </div>

    );

}

export default History;