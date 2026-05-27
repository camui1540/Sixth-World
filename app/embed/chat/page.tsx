import ChatWidget from '@/components/Sidebar/ChatWidget';

export default function ChatEmbed() {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-cyan-900 selection:text-white p-2">
      <ChatWidget />
    </div>
  );
}
