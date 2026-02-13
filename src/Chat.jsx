import React, { useState, useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [userData, setUserData] = useState({ username: '', connected: false, message: '' });
    const [stompClient, setStompClient] = useState(null);
    const messagesEndRef = useRef(null);

    // Auto-scroll logic
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleConnect = () => {
        if (userData.username.trim()) {
            const socket = new SockJS('http://localhost:8080/ws-chat');
            const client = Stomp.over(socket);

            client.connect({}, () => {
                setUserData({ ...userData, connected: true });
                setStompClient(client);

                client.subscribe('/topic/public', (payload) => {
                    const newMessage = JSON.parse(payload.body);
                    setMessages((prev) => [...prev, newMessage]);
                });

                client.send("/app/chat.addUser", {}, JSON.stringify({ sender: userData.username, type: 'JOIN' }));
            }, (err) => {
                console.error("Connection error", err);
            });
        }
    };

    const sendMessage = () => {
        if (stompClient && userData.message.trim()) {
            const chatMessage = {
                sender: userData.username,
                message: userData.message,
                type: 'CHAT'
            };
            stompClient.send("/app/chat.sendMessage", {}, JSON.stringify(chatMessage));
            setUserData({ ...userData, message: "" });
        }
    };

    return (
        <div className="flex flex-col h-screen w-screen bg-slate-900 font-sans">
            {!userData.connected ? (
                /* 1. JOIN SCREEN */
                <div className="m-auto bg-slate-800 p-10 rounded-2xl shadow-2xl border border-slate-700 flex flex-col items-center w-full max-w-md">
                    <div className="w-16 h-16 bg-blue-500 rounded-full mb-4 flex items-center justify-center text-3xl">💬</div>
                    <h2 className="text-3xl font-extrabold mb-6 text-white">Welcome</h2>
                    <input
                        className="w-full bg-slate-700 border-none p-4 rounded-xl mb-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="What's your name?"
                        value={userData.username}
                        onChange={(e) => setUserData({ ...userData, username: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && handleConnect()}
                    />
                    <button 
                        onClick={handleConnect} 
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95"
                    >
                        Enter Chat Room
                    </button>
                </div>
            ) : (
                /* 2. MAIN CHAT SCREEN */
                <div className="flex flex-col h-full max-w-4xl mx-auto w-full bg-slate-800 shadow-2xl rounded-2xl overflow-hidden border border-slate-700">
                    
                    {/* Header */}
                    <div className="bg-slate-700 p-4 border-b border-slate-600 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="font-bold text-lg">Live Global Chat</span>
                        </div>
                        <span className="text-slate-400 text-sm">User: <b className="text-blue-400">{userData.username}</b></span>
                    </div>

                    {/* Message Area (Fixed height with scroll) */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.type === 'JOIN' ? 'justify-center' : (msg.sender === userData.username ? 'justify-end' : 'justify-start')}`}>
                                <div className={`px-4 py-2 rounded-2xl max-w-[80%] shadow-sm ${
                                    msg.type === 'JOIN' 
                                        ? 'bg-slate-700/50 text-slate-400 text-xs italic border border-slate-600' 
                                        : (msg.sender === userData.username 
                                            ? 'bg-blue-600 text-white rounded-tr-none' 
                                            : 'bg-slate-700 text-slate-200 rounded-tl-none border border-slate-600')
                                }`}>
                                    {msg.type === 'CHAT' && <p className="text-[10px] font-black uppercase opacity-70 mb-1">{msg.sender}</p>}
                                    <p className="text-sm sm:text-base leading-relaxed">
                                        {msg.type === 'JOIN' ? `${msg.sender} has joined the conversation` : msg.message}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-slate-700/50 border-t border-slate-600 flex gap-2">
                        <input
                            className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all text-white"
                            placeholder="Type a message..."
                            value={userData.message}
                            onChange={(e) => setUserData({ ...userData, message: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        />
                        <button 
                            onClick={sendMessage} 
                            className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl shadow-md transition-all flex items-center justify-center active:scale-90"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chat;