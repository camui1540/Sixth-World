import ChatWidget from '@/components/Sidebar/ChatWidget';
import SearchWidget from '@/components/Sidebar/SearchWidget';
import { Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-teal-900 selection:text-white flex justify-center py-8">
      {/* Container simulating the main forum wrapper */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6 px-4">
        
        {/* Left Sidebar */}
        <aside className="w-full md:w-56 shrink-0 space-y-8">
          
          {/* Navigation */}
          <section>
            <h2 className="text-2xl font-bold text-gray-100 mb-4 tracking-wider">导航</h2>
            <ul className="space-y-1 font-bold">
              <li>
                <a href="#" className="flex items-center text-teal-500 hover:text-teal-300 transition-colors">
                  <Star className="w-4 h-4 mr-2 fill-teal-500" /> 主页
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-teal-500 hover:text-teal-300 transition-colors">
                  <Star className="w-4 h-4 mr-2 py-[1px] fill-teal-500" /> 内容
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-teal-500 hover:text-teal-300 transition-colors">
                  <Star className="w-4 h-4 mr-2 fill-teal-500" /> 关于本站
                </a>
              </li>
            </ul>
          </section>

          {/* Cbox / Chat Widget */}
          <section>
            <h2 className="text-xl font-bold text-gray-100 mb-3 tracking-wider">贴条</h2>
            <ChatWidget />
            <div className="mt-1 text-[10px] text-zinc-500 leading-tight">
              Powered by Supabase Realtime
            </div>
          </section>

          {/* Embed Code Widget */}
          <section>
             <h2 className="text-xl font-bold text-gray-100 mb-3 tracking-wider">嵌入代码</h2>
             <div className="bg-[#050505] border border-teal-900 p-2 text-[10px] font-mono text-teal-400 break-all whitespace-pre-wrap">
               {`[[html]]\n<iframe src="https://ais-pre-xrrp4ie3o2hz2mstygngbd-226597597953.asia-east1.run.app/embed/chat" width="100%" height="350" allowtransparency="yes" allow="autoplay" frameborder="0" marginheight="0" marginwidth="0" scrolling="no"></iframe>\n[[/html]]`}
             </div>
             <div className="text-[10px] text-zinc-500 mt-1">
               注意：上述嵌入代码已更新为您分享公开状态后的正确公网链接（ais-pre开头）。请将此代码复制到您的 Wikidot。
             </div>
          </section>

          {/* Toolbox / Search */}
          <section>
            <h2 className="text-xl font-bold text-gray-100 mb-3 tracking-wider">工具箱</h2>
            <SearchWidget />
          </section>
        </aside>


        {/* Main Content Area (Forum Mockup) */}
        <main className="flex-1 min-w-0 border-t-2 border-l-2 border-teal-800/50 pl-4 md:pl-6 pt-4 mt-12 md:mt-0 relative before:content-[''] before:absolute before:top-0 before:left-0 before:w-16 before:h-[2px] before:bg-teal-400 before:shadow-[0_0_8px_rgba(20,184,166,0.8)] after:content-[''] after:absolute after:top-0 after:left-0 after:w-[2px] after:h-16 after:bg-teal-400 after:shadow-[0_0_8px_rgba(20,184,166,0.8)]">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-teal-400 drop-shadow-[0_0_5px_rgba(20,184,166,0.4)] tracking-wide mb-2">第六纪元</h1>
            <div className="text-xs font-mono text-teal-600">Forum » 无名留言簿 / 第六纪元</div>
          </div>

          {/* Info Header Box */}
          <div className="bg-[#e9e9e9] text-black p-3 text-right text-xs mb-4">
             主题帖数: 117 <br/>
             文章数: 1801 <br/>
             <span className="text-orange-600 font-bold">RSS:</span> <a href="#" className="text-teal-700 hover:underline">新主题帖</a> |  <a href="#" className="text-teal-700 hover:underline">新回复</a>
          </div>

          <div className="flex justify-between items-end mb-2 text-xs font-mono">
            <button className="bg-white text-black px-3 py-1 font-bold">发起一个新的讨论串</button>
            <div className="text-right text-teal-500 space-y-1">
              <div>排序方式: <br/><span className="text-teal-300">最新文章的日期</span></div>
              <div>讨论串起始日期</div>
            </div>
          </div>

          <div className="text-right text-xs font-mono text-teal-500 mb-2">
            page 1 of 6 <span className="bg-zinc-800 text-white px-2 ml-1 cursor-pointer hover:bg-zinc-700">1</span> <span className="border border-zinc-700 px-2 ml-1 cursor-pointer hover:bg-zinc-900">2</span> <span className="border border-zinc-700 px-2 ml-1 cursor-pointer hover:bg-zinc-900">3</span> <span className="border border-zinc-700 px-2 ml-1 cursor-pointer hover:bg-zinc-900">next »</span>
          </div>

          {/* Threads Table Mockup */}
          <div className="border border-white/80 bg-black font-sans mt-4">
            <div className="grid grid-cols-12 text-sm text-teal-500 border-b border-white text-center py-2 bg-[#050505]">
              <div className="col-span-12 break-words md:col-span-7 text-left pl-4 font-bold tracking-widest text-[#00e5ff]">讨论串名称</div>
              <div className="hidden md:block col-span-2 tracking-widest text-[#00e5ff]">已开始</div>
              <div className="hidden md:block col-span-1 tracking-widest text-[#00e5ff]">帖文</div>
              <div className="hidden md:block col-span-2 tracking-widest text-[#00e5ff]">最近的文章</div>
            </div>

            {[
              { title: "诚招牛逼碟客，没碟板也行", desc: "RT", startedBy: "Exodus2078", date: "10 Feb 2026, 16:47", replies: 64, lastBy: "银柴胡", lastDate: "(104 days Thursday) 跳转!" },
              { title: "寻鳄鱼2.0版 🐊", desc: "怎么这么长时间还没有找到鳄鱼，我都已经把更好的配方研发出来了", startedBy: "世界一越野大师", date: "10 Feb 2026, 02:27", replies: 2, lastBy: "Lyric", lastDate: "(106 days Tuesday) 跳转!" },
              { title: "关于那些机场里随处可见的", desc: "那些看起来时刻会暴起反锁人类的", startedBy: "Shinsaibashisuji", date: "14 Sep 2025, 22:39", replies: 1, lastBy: "", lastDate: "" },
              { title: "可能是道别", desc: "&* ( ) % ) —%", startedBy: "Dust", date: "26 Aug 2024, 22:30", replies: 13, lastBy: "Elegie", lastDate: "(414 days Tuesday) 跳转!" },
              { title: "优惠券购物卡免费送", desc: "基本免费", startedBy: "Azt-TN265411R1", date: "17 Jan 2025, 11:44", replies: 23, lastBy: "Azt-TN265411R1", lastDate: "(495 days Friday) 跳转!" },
            ].map((thread, idx) => (
              <div key={idx} className="grid grid-cols-12 text-sm border-b border-zinc-800 hover:bg-teal-900/10 transition-colors">
                <div className="col-span-12 md:col-span-7 py-3 pl-4 md:border-r border-zinc-800">
                  <a href="#" className="font-bold text-teal-200 hover:underline text-base">{thread.title}</a>
                  <div className="text-zinc-500 text-xs mt-1">{thread.desc}</div>
                </div>
                <div className="hidden md:flex col-span-2 py-3 text-xs text-center border-r border-zinc-800 text-teal-600 flex-col justify-center">
                  <div>由: <span className="text-teal-300 cursor-pointer hover:underline">{thread.startedBy}</span></div>
                  <div className="text-zinc-500">{thread.date}</div>
                </div>
                <div className="hidden md:flex col-span-1 py-3 text-center text-teal-400 font-mono items-center justify-center border-r border-zinc-800">
                  {thread.replies}
                </div>
                <div className="hidden md:flex col-span-2 py-3 text-xs text-center text-teal-600 flex-col justify-center">
                  {thread.lastBy ? (
                    <>
                      <div>由: <span className="text-teal-300 cursor-pointer hover:underline">{thread.lastBy}</span></div>
                      <div className="text-zinc-500">{thread.lastDate}</div>
                    </>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
