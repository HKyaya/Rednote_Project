import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Bot, User, Send } from 'lucide-react';
import { ConversationSummary } from './ConversationSummary';

const STEPS = [
  {
    ai: '我已经快速浏览了你的创作输入。在给你具体建议之前，我想通过几个问题帮你把思路理得更清楚。这不是考试，想到什么说什么即可。',
    placeholder: '好的，开始吧，或者先说说你目前的困惑...',
  },
  {
    ai: '你提到目标读者是"第一次去夏威夷、预算有限、想自由行的年轻人"。基于你的观察，这类读者在出发前最焦虑的三个问题可能是什么？',
    placeholder: '例如：预算到底够不够、不会开车怎么办、热门项目预约不上...',
  },
  {
    ai: '如果你的攻略只能让读者记住一句话，你希望这句话帮 ta 做出什么具体决策？（先不用写得漂亮，大白话版本也可以）',
    placeholder: '例如：1800 美元玩双岛完全可行，但必须提前一个月做两件事...',
  },
  {
    ai: '你的草稿提到"有些地方停车比较麻烦"。能帮我还原一个具体场景吗？比如在哪个区域、停了多久、花了多少钱、当时你怎么解决的？',
    placeholder: '描述一个具体的停车或交通经历...',
  },
  {
    ai: '参考内容里已经有路线规划和租车避坑。你觉得你的笔记中，哪部分信息最可能让读者"看了就想收藏"？是预算分配、预约时间线，还是某种省钱策略？',
    placeholder: '说说你觉得最有价值、别人可能没写清楚的那部分...',
  },
  {
    ai: '你希望在笔记结尾留一个什么样的问题，让去过的读者忍不住补充经验、没去的读者愿意留言提问？',
    placeholder: '例如：你们在大岛遇到过比欧胡岛更意外的状况吗？',
  },
];

export const AiConversation = () => {
  const [step, setStep] = useState(-1);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [answers, setAnswers] = useState({});
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const start = () => {
    setStep(0);
    setMsgs([{ role: 'ai', content: STEPS[0].ai }]);
  };

  const send = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setMsgs((p) => [...p, { role: 'user', content: text }]);
    setAnswers((p) => ({ ...p, [step]: text }));
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      if (step < STEPS.length - 1) {
        const next = step + 1;
        setStep(next);
        setMsgs((p) => [...p, { role: 'ai', content: STEPS[next].ai }]);
      } else {
        setStep(STEPS.length);
        setMsgs((p) => [
          ...p,
          { role: 'ai', content: '对话完成！基于你给出的思考，我为你整理了一份创作备忘录。' },
        ]);
      }
    }, 700);
  };

  if (step === -1) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm text-center">
        <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <Bot className="w-6 h-6 text-rose-500" />
        </div>
        <h3 className="font-semibold text-stone-800 mb-1">AI 创作追问助手</h3>
        <p className="text-sm text-stone-500 mb-5 max-w-xs mx-auto">
          与其直接给你模板，不如通过 5 个层层递进的问题，帮你把灵感变成可执行的框架。
        </p>
        <Button onClick={start} className="bg-rose-500 hover:bg-rose-600 text-white">
          开始对话
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm flex flex-col h-[640px]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === 'ai' ? 'bg-rose-50 text-rose-500' : 'bg-stone-100 text-stone-500'
                }`}
              >
                {m.role === 'ai' ? <Bot size={14} /> : <User size={14} />}
              </div>
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'ai'
                    ? 'bg-stone-100 text-stone-800 rounded-tl-none'
                    : 'bg-rose-500 text-white rounded-tr-none'
                }`}
              >
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start gap-2">
            <div className="w-7 h-7 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-stone-100 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {step < STEPS.length ? (
        <div className="p-4 border-t border-stone-100">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={STEPS[step]?.placeholder}
              className="min-h-[64px] resize-none border-stone-200 focus-visible:ring-rose-400 focus-visible:ring-1 bg-stone-50"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <Button
              onClick={send}
              size="icon"
              className="bg-rose-500 hover:bg-rose-600 shrink-0 h-10 w-10 self-end"
            >
              <Send size={16} />
            </Button>
          </div>
          <p className="text-xs text-stone-400 mt-2">按 Enter 快速发送，Shift + Enter 换行</p>
        </div>
      ) : (
        <div className="p-4 border-t border-stone-100 overflow-y-auto max-h-[340px]">
          <ConversationSummary
            answers={answers}
            onRestart={() => {
              setStep(-1);
              setMsgs([]);
              setAnswers({});
              setInput('');
              setTyping(false);
            }}
          />
        </div>
      )}
    </div>
  );
};
