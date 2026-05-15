import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Search, Eye, XCircle } from 'lucide-react';

export const CreativeBriefCard = () => {
  return (
    <Card className="border-stone-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="bg-rose-50/50 border-b border-stone-100 pb-4">
        <CardTitle className="text-base font-semibold text-stone-800 flex items-center gap-2">
          <FileText className="w-5 h-5 text-rose-500" />
          可编辑创作 Brief
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 space-y-5">
        <div className="bg-stone-50 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-stone-700 mb-2">目标读者</h4>
          <p className="text-sm text-stone-600">
            第一次去夏威夷、预算有限、想自由行的年轻人。
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
            <Search className="w-4 h-4 text-rose-400" />
            可能搜索问题
          </h4>
          <div className="flex flex-wrap gap-2">
            {[
              '夏威夷自由行预算',
              '欧胡岛大岛怎么分配时间',
              '夏威夷浮潜提前多久预约',
              '夏威夷租车停车攻略',
            ].map((q) => (
              <span
                key={q}
                className="px-3 py-1.5 bg-white border border-stone-200 rounded-lg text-xs text-stone-600"
              >
                {q}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2">核心观点</h4>
            <p className="text-sm text-stone-600">
              预算有限也能玩透双岛，关键是提前规划和取舍。
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2">收藏理由</h4>
            <p className="text-sm text-stone-600">
              附具体预算数字和预约时间线，读者可直接参考制定计划。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-50/60 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-emerald-600" />
              表达边界
            </h4>
            <p className="text-sm text-stone-600">
              基于个人真实经历分享，不声称"最全攻略"或"必去清单"。
            </p>
          </div>

          <div className="bg-red-50/60 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-red-500" />
              不能写什么
            </h4>
            <ul className="text-sm text-stone-600 space-y-1 list-disc list-inside">
              <li>不编造未核实的具体价格</li>
              <li>不承诺所有项目都适合预算有限者</li>
              <li>不贬低特定平台或商家</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
