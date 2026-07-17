function ChatSidebar() {
  return (
    <aside className="w-72 border-r bg-slate-100 p-4">
      <button className="w-full rounded bg-blue-600 px-4 py-2 text-white">
        + New Chat
      </button>

      <div className="mt-6">
        <h3 className="mb-2 font-semibold">Recent Chats</h3>

        <ul className="space-y-2">
          <li className="rounded bg-white p-2 shadow">
            Welcome Conversation
          </li>

          <li className="rounded bg-white p-2 shadow">
            AI Ideas
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default ChatSidebar;