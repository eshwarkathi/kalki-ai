function ChatInput() {
  return (
    <div className="border-t p-4">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Message Kalki AI..."
          className="flex-1 rounded border p-3"
        />

        <button className="rounded bg-blue-600 px-6 text-white">
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatInput;