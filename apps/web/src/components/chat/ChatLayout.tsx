import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";

function ChatLayout() {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <ChatSidebar />
      <ChatWindow />
    </div>
  );
}

export default ChatLayout;