import { PresetShowcase } from "./types";

export const PRESET_SHOWCASES: PresetShowcase[] = [
  {
    id: "neon-kobe-railway",
    name: "霓虹赛博之街 (视频)",
    type: "video",
    src: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0543542612cbd56e17e42d7b275cfd0&profile_id=139&oauth2_token_id=57447761",
    description: "赛博朋克风格的雨后街景，闪烁的霓虹灯倒影在积水中，呈现强烈的冷蓝与荧光红反差以及赛博街道特有的景深氛围。",
    result: {
      subject: "描绘了一条雨后日本雨夜街道。路面上布满大大小小的积水，倒映着商铺闪亮夺目的荧光霓虹招牌。中央为蜿蜒漫延的电车轨道，右侧有一位举着透明雨伞步行的孤独行人的背影。背景为高耸的密集高楼大厦，带有密密麻麻的霓虹灯与汉字广告牌。",
      style: "高级赛博朋克 (Cyberpunk) / 蒸汽波风格。完美的超写实三维数码渲染，结合了电影质感的特写合成与胶片颗粒感。",
      composition: "低角度纵深透视（两点透视）。画面采用了广角镜头，街道两旁的建筑呈对角线延伸到远方，强化了空间深度。前景地面的水洼呈大光圈浅景深，将视线汇聚于反射的霓虹光晕上。",
      lighting: "戏剧性的强冷暖色调对比照明（Chiaroscuro霓虹效果）。主要照明来源于街道两旁高饱和度的电子广告牌，蓝绿色与品红色光线在湿漉漉的地表上交织，形成迷人的镜面反光和侧逆光勾勒。",
      colors: [
        { name: "霓虹品红 (Neon Magenta)", hex: "#EF4444" },
        { name: "赛博湖蓝 (Cyber Cyan)", hex: "#06B6D4" },
        { name: "深钴蓝色 (Midnight Blue)", hex: "#1E3A8A" },
        { name: "荧光亮金 (Fluorescent Amber)", hex: "#F59E0B" },
        { name: "深冷灰调 (Deep Charcoal)", hex: "#111827" }
      ],
      optimizedPrompts: {
        midjourney: "Cinematic shot of a rainy neon-lit Tokyo street at night, wet asphalt with glowing puddles reflecting vibrant magenta and cyan neon signs, electric cables overhead, a single distant figure holding a transparent umbrella walking away, highly detailed composition, unreal engine 5 render, cinematic lighting, photorealistic, 8k resolution, wide-angle lens, shot on 35mm --ar 16:9 --style raw --v 6.0",
        stableDiffusion: "epic masterpiece, hyperrealistic cyberpunk street at night, kobe city lights, pouring rain, glowing neon signs, wet asphalt reflection, cinematic composition, depth of field, sharp focus, 3d render style, octane render path tracing, warm magenta and cool turquoise light, professional color grading, ultra high detail, 4k",
        naturalLanguage: "A breathtaking cinematic scene of a narrow city street in Japan during a rainy night. The wet tarmac is covered in vibrant puddles that act as mirrors, reflecting the dazzling pink, cyan, and gold light from glowing shop signs and neon advertisements. Long electric lines hang above, and far in the background, towering futuristic skyscrapers melt into the dark sky. Cozy, atmospheric, high-contrast digital art."
      },
      refinementSuggestions: [
        "在这个提示词中加入 '带有浓雾的天空' 以增强压抑氛围",
        "将原本的雨夜转换为 '飘雪的寂静冬夜'，霓虹灯更显冷冽",
        "添加一辆 '复古悬浮跑车' 停驻在一旁，使科幻感更充沛"
      ]
    }
  },
  {
    id: "mist-forest-stream",
    name: "晨雾暮影溪流 (视频)",
    type: "video",
    src: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27dbdeb2ec3ca70f8eeed83ea0d53e34bca8149&profile_id=165&oauth2_token_id=57447761",
    description: "高空电影感航拍视频。清晨的白色虚雾漂浮在幽绿深邃的森林山谷之上，一弯清澈透明的溪流在树影间蜿蜒闪烁掠过。",
    result: {
      subject: "广阔的原始针叶林峡谷，中间有一条波光粼粼、蜿蜒穿行于密林之中的溪流。晨雾如白纱般虚无缥缈地缠绕在山腰与松树梢上。晨光突破厚重雨雾，照亮溪流和树木顶部，展现出清冽纯净的自然奇观。",
      style: "国家地理风高端风光摄影。追求完美的自然摄影美学，注重微小的烟雾动态与透射光带来的唯美神圣感。",
      composition: "高空俯瞰俯仰视镜头（Drone Aerial Flyover）。溪流呈不对称的‘S’形曲线贯穿画面，引导视觉由前景向后景深处推移，构图充满了流动感与自然韵律。",
      lighting: "柔和的晨曦漫反射光，伴有微弱神秘的丁达尔效应。柔和如乳白色的晨雾在森林中蔓延，光线被层层穿透，投射下极其柔美平滑的阴影与高光阶调。",
      colors: [
        { name: "幽森松绿 (Spruce Green)", hex: "#065F46" },
        { name: "薄暮白雾 (Mist White)", hex: "#F3F4F6" },
        { name: "溪水浅蓝 (Glacier Teal)", hex: "#0D9488" },
        { name: "土壤乌木 (Earthy Spruce)", hex: "#374151" },
        { name: "晨曦微金 (Dawn Gold)", hex: "#FEF08A" }
      ],
      optimizedPrompts: {
        midjourney: "Cinematic drone aerial photography of a winding misty crystal river flowing through an old growth fir forest, dense foggy mist rolling over pine trees, divine morning solar rays piercing the fog, cool teal and deep emerald green tones, National Geographic style, shot on Hasselblad, 8k resolution, photorealistic, cinematic atmospheric lighting --ar 16:9 --stylize 350",
        stableDiffusion: "drone award-winning photography, lush dense norwegian forest and sharp winding stream, dramatic mist floating on canopy, cinematic morning sun beam, raytracing, epic scale, high microdetails, moody atmosphere, rich forest green, cold color grading",
        naturalLanguage: "A grand aerial perspective of an alpine coniferous forest at the break of dawn. A serpentine meltwater stream flows elegantly through towering pine trees. Billowing soft white mists drift lazily over the tree canopies, creating an ethereal and peaceful nature fantasy. Crisp morning air feel, soft light rays filtering through."
      },
      refinementSuggestions: [
        "追加 '春季盛开的粉樱与繁花'，为溪流蒙上一层粉红浪漫色彩",
        "添加一部 '木质古老独木舟' 在溪流中漂游，增加人类痕迹的孤寂感",
        "转换为 '极夜极光横扫天空' 状态，使场景带上北欧极光奇幻色调"
      ]
    }
  },
  {
    id: "gorgeous-ghibli-cottage",
    name: "夏日唯美小屋 (图片)",
    type: "image",
    src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
    description: "吉卜力天空之城/龙猫风格手绘质感插画。阳光普照下的温馨田园小屋，周围满是生机勃勃的草地和轻风摇曳的花海。",
    result: {
      subject: "一栋坐落在草丘上的温馨双层北欧原木筑建小木屋。小屋前生长着大片五彩斑斓的野生夏菊花、雏菊以及薰衣草，轻盈的风拂过，草木微微摇摆。后景为成片深浅不一的繁茂树群，天空中飘浮着动漫里巨大厚重的白棉花状积雨云。",
      style: "吉卜力工作室风格手绘动漫插画（Studio Ghibli style, Hayao Miyazaki aesthetic）。手绘水彩与厚涂水粉画混和质感，线条柔和富有温度，充满梦幻童真的舒适气息。",
      composition: "中远景单点透视。草坡从左下角斜向延伸，小屋位于黄金分割点上，巨大的动漫云彩占据了上部画幅的三分之一，营造出空间的广阔无垠感。",
      lighting: "顶侧光，明亮温暖的夏日阳光。金色光束无死角洒满草地，把木屋涂上一层金黄，小屋一侧在草丛里拉长了冷色调的蓝紫投影，冷明对比鲜活有趣。",
      colors: [
        { name: "夏日草绿 (Summer Meadow)", hex: "#10B981" },
        { name: "暖阳橙黄 (Sunlit Amber)", hex: "#FBBF24" },
        { name: "天空晴蓝 (Daylight Blue)", hex: "#60A5FA" },
        { name: "棉花糖白 (Fluffy Cloud White)", hex: "#FFFFFF" },
        { name: "木偶浅褐 (Timber Brown)", hex: "#B45309" }
      ],
      optimizedPrompts: {
        midjourney: "Studio Ghibli scenery watercolor illustration, cute wooden cottage on a green grassy hill surrounded by colorful blowing wildflowers daisy, giant fluffy cumulus clouds in a brilliant blue summer sky, summer daytime warmth, nostalgic, masterpiece by Makoto Shinkai and Hayao Miyazaki, hyper detailed, soft focus, retro pastel --ar 16:9 --style raw",
        stableDiffusion: "watercolor hand-drawn anime background, ghibli aesthetic, cozy wood cabin in high valley field, blossoming garden under golden sunshine, fluffy gorgeous white clouds, bright color palette, soft clean outlines, nostalgic masterpiece, ultra detailed",
        naturalLanguage: "A wonderful hand-drawn watercolor illustration of a charming wooden rural cottage sitting comfortably on a rolling lush green summer meadow. Endless colorful wildflowers like daisies, cosmos, and buttercups sway gently in the summer breeze. In the background under a vibrant warm sun, giant white cartoonish clouds hang in deep blue sky."
      },
      refinementSuggestions: [
        "把白昼改写为 '梦幻黄昏紫霞时分'，让整座山坡被落日余晖红霞笼罩",
        "在烟囱添加 '一缕缓缓升起的白色炊烟'，强化恬静幽居的生机感",
        "在花丛中心安排 '一个正在提着水壶浇水的神秘可爱少女'，让画面有故事"
      ]
    }
  }
];
