const {useState, useEffect} = React;

const quotes = [
   { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney"},
   {text: "Dont let yesterday take up too much of today.", author: "Will Rogers"},
   {text: "It's not wether you get knocked down , it's wether you get up.", author: "Vince Lombardi"},
   {text: " If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs"},
   {text: "Success is not final, failure is not fatal: it is the courage to continue that counts", author: "Winston Churchill"},
];

function RandomQuoteMachine() {
    const [quote, setQuote] = useState({});
    
    useEffect(() => {
        getNewQuote(); // show random quote on load    
    }, []);
    
    const getNewQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    };

    return (
        <div
            id="quote-box"
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                textAlign: "center",
                padding: "20px",
            }}
        >
            <p id="text" sytle={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                "{quote.text}"
            </p>
            <p id="author" style={{ fontStyle: "Italic", marginBottom: "20px" }}>
                - {quote.author}
            </p>
            <button
                id="new-quote"
                onClick={getNewQuote}
                style={{
                    padding: "10px 20px",
                    marginBottom: "10px",
                }}
            >
                    New Quote 
           </button>
          <a
            id="tweet-quote"
            href={`htpps://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote.text}" -${quote.author}`)}`}
            target="_blank"
            rel="noreferrer"
     >
                Tweet Quote
            </a>
         </div>

    );
    
 }
 ReactDOM.render(<RandomQuoteMachine />, document.getElementById("root"));

