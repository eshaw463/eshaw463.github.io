import { useState, useEffect } from "react";

function Home() {
    const [quote, setQuote] = useState(null);

    useEffect(() => {
        fetch("/quotes.json")
            .then(response => response.json())
            .then(data => {
                const quoteNum = Math.floor(
                    Math.random() * data.length
                );

                setQuote(data[quoteNum]);
            })
            .catch(error => {
                console.error("Failed to load quotes:", error);
            });
    }, []);

    return (
        <div className="content">
            <h1>Emerson Shaw</h1>
            <p>:3</p>

            <br />
            <br />

            {quote && (
                <>
                    <p>{quote[0]}</p>
                    <p>{quote[1]}</p>
                    <p>{quote[2]}</p>
                    <p>{quote[3]}</p>
                </>
            )}
        </div>
    );
}

export default Home;