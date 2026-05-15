import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Compass, MapPin, AlertTriangle } from 'lucide-react';

export const InspirationRadarCard = () => {
  return (
    <Card className="border-stone-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="bg-rose-50/50 border-b border-stone-100 pb-4">
        <CardTitle className="text-base font-semibold text-stone-800 flex items-center gap-2">
          <Compass className="w-5 h-5 text-rose-500" />
          灵感雷达 Inspiration Radar
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 space-y-5">
        <div>
          <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-rose-400" />
            灵感来源地图
          </h4>
          <ul className="text-sm text-stone-600 space-y-1.5 list-disc list-inside">
            <li>你的真实经历：双岛自驾、7 天行程、1800 美元预算、浮潜预约遗憾</li>
            <li>参考内容覆盖：路线规划（A）、租车实操（B）、项目预约（C）</li>
            <li>交叉地带：路线与租车的结合点、预算与项目选择的取舍</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-stone-50 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2">常见覆盖点</h4>
            <div className="flex flex-wrap gap-2">
              {['路线规划', '租车避坑', '项目预约', '住宿推荐'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-white border border-stone-200 rounded-full text-xs text-stone-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-rose-50/60 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2">潜在内容缺口</h4>
            <ul className="text-sm text-stone-600 space-y-1 list-disc list-inside">
              <li>大岛具体玩法细节</li>
              <li>预算分配 breakdown</li>
              <li>预约时间线（提前多久）</li>
              <li>遗憾复盘的价值</li>
            </ul>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-stone-700 mb-2">原创角度建议</h4>
          <div className="space-y-2">
            <div className="p-3 bg-white border border-rose-100 rounded-lg">
              <p className="text-sm text-stone-700 font-medium">
                "预算有限者的 7 天双岛决策手册"
              </p>
              <p className="text-xs text-stone-500 mt-1">强调预算约束下的取舍逻辑</p>
            </div>
            <div className="p-3 bg-white border border-rose-100 rounded-lg">
              <p className="text-sm text-stone-700 font-medium">
                "从错过浮潜学到的预约时间线"
              </p>
              <p className="text-xs text-stone-500 mt-1">以遗憾为切入点，提供实用时间规划</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 bg-amber-50/60 rounded-xl p-4">
          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-stone-700 mb-1">重复风险与来源提醒</h4>
            <p className="text-sm text-stone-600">
              A/B/C 三位博主已覆盖基础路线和租车通用建议，直接重复易导致同质化。建议从"预算数字+个人决策过程"切入，形成差异化。
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
