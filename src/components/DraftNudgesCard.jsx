import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  MessageSquare,
  HelpCircle,
  LayoutTemplate,
  PenTool,
  MessageCircle,
  Layers,
} from 'lucide-react';

export const DraftNudgesCard = () => {
  return (
    <Card className="border-stone-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="bg-rose-50/50 border-b border-stone-100 pb-4">
        <CardTitle className="text-base font-semibold text-stone-800 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-rose-500" />
          草稿提示 Draft Nudges
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 space-y-5">
        <div className="bg-stone-50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-stone-700 mb-2">当前草稿诊断</h4>
          <p className="text-sm text-stone-600">
            草稿中有情绪表达（"整体很开心"）和基础建议，但缺少具体决策依据、可操作建议和读者能直接复用的信息。
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-rose-400" />
            需要补充的问题
          </h4>
          <ul className="text-sm text-stone-600 space-y-1.5 list-disc list-inside bg-white border border-stone-200 rounded-xl p-4">
            <li>1800 美元具体是怎么分配的？（机票/住宿/租车/餐饮/活动）</li>
            <li>租车最终选了哪家平台，为什么？</li>
            <li>浮潜没约上是提前多久尝试预约的？</li>
            <li>停车麻烦具体发生在哪些场景？</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
              <LayoutTemplate className="w-4 h-4 text-rose-400" />
              结构提示
            </h4>
            <p className="text-sm text-stone-600">
              建议按"决策→准备→执行→复盘"或"Day-by-Day + 预算模块"组织内容。
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
              <PenTool className="w-4 h-4 text-rose-400" />
              细节提示
            </h4>
            <p className="text-sm text-stone-600">
              加入具体金额、平台名称、预约时间窗口、停车具体场景描述。
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-rose-400" />
              互动提示
            </h4>
            <p className="text-sm text-stone-600">
              结尾可问"你们最想在夏威夷体验什么？"或"1800 美元预算你想怎么分配？"
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 bg-rose-50/60 border border-rose-100 rounded-xl p-4">
          <Layers className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-stone-700 mb-1">是否需要拆成另一篇？</h4>
            <p className="text-sm text-stone-600">
              当前素材足够丰富，可考虑拆出"夏威夷 7 天预算明细"或"夏威夷项目预约时间表"作为系列第二篇，形成内容矩阵。
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
