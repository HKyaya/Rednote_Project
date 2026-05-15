import { Button } from '@/components/ui/button';
import { RotateCcw, FileText, Lightbulb, AlertTriangle } from 'lucide-react';

const LABELS = ['开场', '读者洞察', '核心观点', '细节深挖', '价值锚点', '互动设计'];

export const ConversationSummary = ({ answers, onRestart }) => (
  <div className="space-y-4">
    <div className="bg-rose-50 rounded-xl p-5 border border-rose-100">
      <h4 className="font-semibold text-stone-800 mb-3 flex items-center gap-2 text-sm">
        <FileText className="w-4 h-4 text-rose-500" />
        你的创作备忘录
      </h4>
      <div className="space-y-3 text-sm text-stone-700">
        <p>
          <span className="font-medium text-stone-900">读者洞察：</span>
          {answers[1] || '—'}
        </p>
        <p>
          <span className="font-medium text-stone-900">核心观点：</span>
          {answers[2] || '—'}
        </p>
        <p>
          <span className="font-medium text-stone-900">细节补充：</span>
          {answers[3] || '—'}
        </p>
        <p>
          <span className="font-medium text-stone-900">价值锚点（收藏理由）：</span>
          {answers[4] || '—'}
        </p>
        <p>
          <span className="font-medium text-stone-900">互动钩子：</span>
          {answers[5] || '—'}
        </p>
      </div>
    </div>

    <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4">
      <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-amber-600" />
        基于对话的结构推断
      </h4>
      <ul className="text-sm text-stone-600 space-y-1.5 list-disc list-inside">
        <li>草稿目前情绪饱满，但可复用的决策信息较少，建议在正文中补充具体数字和平台名称。</li>
        <li>
          参考内容中 A/B/C 博主已覆盖通用路线和租车建议，你的差异化可能在于"预算约束下的真实取舍过程"。
        </li>
        <li>
          如果细节素材足够丰富，可考虑将"预算明细"或"预约时间线"拆成系列第二篇，形成内容矩阵。
        </li>
        <li>
          结构建议：按"决策背景 → 真实经历 → 具体数字 → 避坑复盘 → 互动提问"组织内容，降低阅读门槛。
        </li>
      </ul>
    </div>

    <div className="bg-white border border-stone-200 rounded-xl p-4 flex items-start gap-2">
      <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
      <div>
        <h4 className="text-sm font-semibold text-stone-700 mb-1">表达边界提醒</h4>
        <p className="text-sm text-stone-600">
          基于个人真实经历分享，不声称"最全攻略"或"必去清单"。不编造未核实的具体价格，不贬低特定平台或商家。
        </p>
      </div>
    </div>

    <Button variant="outline" onClick={onRestart} className="w-full border-stone-300 text-stone-600 hover:bg-stone-100">
      <RotateCcw className="w-4 h-4 mr-2" />
      重新对话
    </Button>
  </div>
);
