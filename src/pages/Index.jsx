import { useState } from 'react';
import { GuideInputForm } from '@/components/GuideInputForm';
import { AnalysisOutput } from '@/components/AnalysisOutput';

const defaultData = {
  topic: '夏威夷旅游攻略',
  audience: '第一次去夏威夷、预算有限、想自由行的年轻人。',
  experience: '去了欧胡岛和大岛，租车 7 天，预算约 1800 美元，最后悔没有提前预约浮潜。',
  references: `1. A 博主：夏威夷 7 天 6 晚路线，重点写欧胡岛 + 大岛路线。
2. B 博主：欧胡岛租车避坑，重点写停车、保险、租车平台。
3. C 博主：夏威夷项目预约清单，重点写浮潜、跳伞、火山公园。`,
  draft: '这次去了夏威夷，整体很开心。我们去了欧胡岛和大岛。租车挺方便的，但有些地方停车比较麻烦。第一次去的话，我建议不要安排太满。很多项目需要提前预约，不然很容易错过。',
};

const Index = () => {
  const [formData, setFormData] = useState(defaultData);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleReset = () => {
    setFormData(defaultData);
    setHasGenerated(false);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <h1 className="text-2xl font-bold text-stone-800 tracking-tight">
            攻略型创作者发帖助手
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            不是 AI 代写器，而是帮助创作者"想清楚再写"的写作前助手。
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <GuideInputForm
            data={formData}
            onChange={setFormData}
            onGenerate={() => setHasGenerated(true)}
            onReset={handleReset}
          />
          <AnalysisOutput data={formData} hasGenerated={hasGenerated} />
        </div>
      </main>
    </div>
  );
};

export default Index;
