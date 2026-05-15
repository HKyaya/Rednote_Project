import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles, RotateCcw } from 'lucide-react';

export const GuideInputForm = ({ data, onChange, onGenerate, onReset }) => {
  const updateField = (field) => (e) => {
    onChange((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const fields = [
    { key: 'topic', label: '攻略主题', placeholder: '例如：夏威夷旅游攻略' },
    { key: 'audience', label: '目标读者', placeholder: '描述你的目标读者群体...' },
    { key: 'experience', label: '我的真实经历', placeholder: '分享你的真实旅行经历...' },
    { key: 'references', label: '参考内容', placeholder: '列出你参考的博主或文章...' },
    { key: 'draft', label: '草稿', placeholder: '写下你的初稿...' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-stone-800 mb-5">创作输入</h2>
      <div className="space-y-5">
        {fields.map(({ key, label, placeholder }) => (
          <div key={key} className="space-y-2">
            <Label htmlFor={key} className="text-sm font-medium text-stone-700">
              {label}
            </Label>
            <Textarea
              id={key}
              value={data[key]}
              onChange={updateField(key)}
              placeholder={placeholder}
              rows={key === 'draft' || key === 'references' ? 5 : 3}
              className="resize-none border-stone-200 focus-visible:ring-rose-400 focus-visible:ring-1 focus-visible:border-rose-400 bg-stone-50"
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3 mt-6">
        <Button
          onClick={onGenerate}
          className="flex-1 bg-rose-500 hover:bg-rose-600 text-white"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          生成 Mock 输出
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          className="border-stone-300 text-stone-600 hover:bg-stone-100"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          重置案例
        </Button>
      </div>
    </div>
  );
};
