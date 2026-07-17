import ChatInput from "./ChatInput";

function ChatWindow() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="rounded-lg bg-slate-100 p-4">
          👋 Welcome to Kalki AI

          <br />
          <br />

          Ask me anything...
        </div>
      </div>

      <ChatInput />
    </main>
  );
}

export default ChatWindow;