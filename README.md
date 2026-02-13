# 💬 Real-Time Chat Application (Frontend)

A modern, responsive real-time chat interface built with **React**, **Tailwind CSS**, and **STOMP/WebSockets**. This application allows users to join a global room and communicate instantly.

## 🚀 Features
* **Real-Time Messaging**: Instant message delivery using WebSockets.
* **Auto-Scroll**: Automatically scrolls to the latest message.
* **Join Notifications**: Notifies everyone when a new user enters the chat.
* **Responsive Design**: Fully mobile-friendly UI built with Tailwind CSS.
* **Enter to Send**: Support for keyboard shortcuts for a better UX.

## 🛠️ Tech Stack
* **Framework**: React.js (Vite)
* **Styling**: Tailwind CSS
* **Communication**: 
  * `sockjs-client`: For stable persistent connections.
  * `stompjs`: For messaging protocol over WebSockets.

## 🏁 Getting Started

### Prerequisites
1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. The **Java Spring Boot Backend** for this project must be running on `http://localhost:8080`.

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-link>

2. Navigate to the folder:

Bash
cd <folder-name>

3. Install dependencies:

npm install

4. Fix for Vite "Global" error (if not already in your config):

ensure vite.config.js includes the define: { global: 'window' } setting.

5. Running the App
npm run dev
Open http://localhost:5173 in your browser.

📡 Backend Connection
This frontend is configured to connect to:

Endpoint: http://localhost:8080/ws-chat

Topic: /topic/public (Subscription)

Destination: /app/chat.sendMessage (Publishing)

Developed by Sumit Burnwal