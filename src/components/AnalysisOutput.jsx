import { InspirationRadarCard } from '@/components/InspirationRadarCard';
import { AiConversation } from '@/components/AiConversation';
import { Info, Sparkles } from 'lucide-react';

export const AnalysisOutput = ({ hasGenerated }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <Info className="w-4 h-4 mt-0.5 shrink-0" />
        <p>
          本 Demo 不使用真实小红书平台数据，所有输出均基于用户输入、参考内容和一般攻略写作结构推断。
        </p>
      </div>

      {!hasGenerated ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 shadow-sm text-center">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-stone-400" />
          </div>
          <p className="text-stone-500 text-lg">
            点击"生成 Mock 输出"，运行这个攻略创作 Skill。
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <InspirationRadarCard />
          <AiConversation />
        </div>
      )}
    </div>
  );
};
