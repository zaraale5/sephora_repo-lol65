const App = () => {
    const [chatOpen, setChatOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([]);
    const [input, setInput] = React.useState('');

    const toggleChat = () => {
        setChatOpen(!chatOpen);
    };

    const sendMessage = async () => {
        if (!input) return;

        setMessages([...messages, { text: input, type: 'user' }]);
        const response = await fetch('https://overstay-choosy-succulent.ngrok-free.dev/webhook/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: input, companyId: 'sephora-repo', companyName: 'sephora' })
        });
        const result = await response.json();
        setMessages(prev => [...prev, { text: result.reply, type: 'bot' }]);
        setInput('');
    };

    return (
        <main>
            <header>
                <nav>
                    <h1>Sephora</h1>
                    <ul>
                        <li><a href="#">Makeup</a></li>
                        <li><a href="#">Skincare</a></li>
                        <li><a href="#">Fragrance</a></li>
                        <li><a href="#">Hair</a></li>
                        <li><a href="#">Bath & Body</a></li>
                        <li><a href="#">Offers</a></li>
                    </ul>
                </nav>
            </header>
            <section className="hero">
                <h2>Hi Beautiful, Welcome to Sephora! ✨</h2>
                <p>Your destination for beauty inspiration and quality products.</p>
                <button onClick={() => window.scrollTo(0, window.innerHeight)}>Shop Now</button>
            </section>
            <section className="main-content">
                <h2>Explore Our Products</h2>
                {/* Product Cards go here */}
            </section>
            <button className="chat-toggle" onClick={toggleChat}>💬</button>
            {chatOpen && (
                <div className="chat-panel">
                    <div className="messages">
                        {messages.map((msg, index) => <div key={index} className={msg.type}>{msg.text}</div>)}
                    </div>
                    <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask me anything..." />
                    <button onClick={sendMessage}>Send</button>
                </div>
            )}
        </main>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);