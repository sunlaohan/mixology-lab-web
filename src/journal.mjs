export const articles = [
  {
    slug: 'choose-your-first-cocktail', image: 'gin-fizz.jpg', position:'right',
    zh: {
      tag:'选配方', title:'第一杯，从手边的基酒开始', intro:'不必先买齐酒柜，按已有材料找一份愿意动手的配方。',
      sections:[
        ['先从已有的材料找起','在小程序的搜索栏输入酒名、基酒或材料。如果手边只有金酒和柠檬，就从这两个条件找灵感，不必急着添置新的酒。'],
        ['看清用量和时间','打开一份配方，浏览材料用量、难度和预计耗时。工作日晚上，可以把筛选条件设为「新手」和「5 分钟以内」。'],
        ['尝完再记下喜欢的味道','先做标准的一份，尝一口后记下最喜欢的风味。下次可以从同一基酒出发，换一个口味筛选条件再试。'],
      ],
    },
    en: {
      tag:'Finding a recipe', title:'Start with the spirit you already have', intro:'Pick a recipe around what’s in your cupboard and make one drink worth remembering.',
      sections:[
        ['Search what you have','In Mixology Lab, search by drink name, base spirit, or ingredient. If you have gin and a lemon, use those as starting points.'],
        ['Check the quantities and time','Open a recipe to see ingredients, difficulty, and estimated time. For a quick weeknight drink, try the beginner and under-five-minute filters.'],
        ['Notice what you liked','Start with one serving and take a moment to note the flavor you liked. Next time, keep the spirit and try a different flavor filter.'],
      ],
    },
  },
  {
    slug:'get-your-tools-ready', image:'citrus-pour.jpg', position:'center',
    zh:{
      tag:'动手准备', title:'开调前，把材料和工具放到手边', intro:'先核对清单，制作时才能专心看冰、看用量、看时间。',
      sections:[
        ['沿着用量清单备料','先确定份数，再核对每种材料的用量。把液体按配方排列，提前切好需要用的装饰。'],
        ['确认会用到哪些工具','配方详情会列出所需工具。量酒器用来控制比例，搅拌或摇和所需的容器也可以提前放在操作区。'],
        ['冰块留到动手时再取','清单核对完，再按配方准备冰。过早放在室温下，冰会融化，改变成品的稀释程度。'],
      ],
    },
    en:{
      tag:'Getting ready', title:'Get your tools and ingredients within reach', intro:'A quick check before you mix makes it easier to pay attention to the ice, measurements, and timing.',
      sections:[
        ['Work from the ingredient list','Decide how many servings you’re making, then check the quantity of each ingredient. Arrange the liquids in recipe order and prep the garnish.'],
        ['Check the tools called for','Recipe details list the tools you’ll use. Set out a jigger for measuring and the vessel you need for stirring or shaking.'],
        ['Save the ice for the last moment','Get your ice once everything else is ready. Ice left out too long can melt and change the drink’s dilution.'],
      ],
    },
  },
  {
    slug:'scale-a-recipe', image:'citrus-highball.jpg', position:'center',
    zh:{
      tag:'用量换算', title:'从一杯到四杯，先把比例算清楚', intro:'先在配方页调整份数，再决定工具是否装得下。',
      sections:[
        ['先切换份数','配方详情支持 1–4 份。选中份数后再看用量，开始制作时也会沿用当前份数。'],
        ['容器装不下就分批','材料可以按比例换算，但摇壶或搅拌杯容量有限。工具装不下、冰没有足够活动空间时，就分批制作。'],
        ['分杯后再做最后一步','需要气泡饮料或独立装饰时，按配方在各杯中完成，方便保持每杯的口感。'],
      ],
    },
    en:{
      tag:'Scaling recipes', title:'Keep the ratios from one glass to four', intro:'Set the servings first, then check whether your tools have enough room.',
      sections:[
        ['Set the number of servings','Choose one to four servings on the recipe page. Check the new quantities before you start, and mix mode will carry your selection forward.'],
        ['Make smaller batches if needed','The recipe can scale, but your shaker or mixing glass has a fixed size. If there isn’t enough room to move the ice freely, split the batch.'],
        ['Finish each glass on its own','If a recipe calls for a carbonated top-up or individual garnish, finish each glass after dividing the batch.'],
      ],
    },
  },
  {
    slug:'make-with-the-step-timer', image:'banner-penicillin.jpg', position:'center',
    zh:{
      tag:'分步制作', title:'让计时器帮你看住这一杯', intro:'先看清这一关要做什么，等真正开始操作再计时。',
      sections:[
        ['看清动作，再按开始','有计时的制作步骤会显示时间。先确认材料、工具和动作，再在开始操作时启动计时器。'],
        ['中断时暂停或重置','如果需要停下来补材料，可以暂停。需要重新做当前步骤时，使用重置回到配方设定的时长。'],
        ['完成后留下一点记录','登录后，可以把完成的配方保存到制作记录。下次再做，先回看自己做过的版本。'],
      ],
    },
    en:{
      tag:'Guided mixing', title:'Let the timer keep track of the step', intro:'Read the instruction first, then start the timer when you begin the action.',
      sections:[
        ['Read before you start','Timed steps show a duration. Check the ingredients, tools, and action before you press Start.'],
        ['Pause or reset when you need to','Pause if you have to stop and grab an ingredient. Use reset to restore the recipe’s original timing for that step.'],
        ['Keep a record of what you made','After signing in, you can save a completed mix in your history and revisit it the next time you make that drink.'],
      ],
    },
  },
  {
    slug:'write-an-original-recipe', image:'banner-negroni.jpg', position:'center',
    zh:{
      tag:'原创配方', title:'把即兴的一杯，写成可以复做的配方', intro:'写清材料、用量和关键动作，下一次就能调回那个味道。',
      sections:[
        ['先把灵感和材料写进草稿','在品鉴室的创作入口新建配方，给它一个名字，写清基酒和其他材料的用量。'],
        ['把关键动作分开写','一条步骤尽量只做一件事。需要等候的步骤写上时长，需要看质地或颜色的动作可以加图。'],
        ['用试做检验说明是否够清楚','打开草稿预览，按自己写下的步骤做一遍。修改之后再提交审核，审核通过会公开展示。'],
      ],
    },
    en:{
      tag:'Recipe writing', title:'Turn an improvised drink into a repeatable recipe', intro:'Write down the ingredients, quantities, and key steps so you can make that flavor again.',
      sections:[
        ['Put the idea into a draft','Create a recipe in the Tasting Room. Give it a name and write down the spirit, other ingredients, and their quantities.'],
        ['Give each action its own step','Try to keep each step to one action. Add a duration where timing matters and a photo where color or texture helps explain the result.'],
        ['Test what you wrote','Open the draft preview and follow your own instructions. Revise what’s unclear before submitting it for publication review.'],
      ],
    },
  },
  {
    slug:'explore-the-tasting-room', image:'card-night.jpg', position:'center',
    zh:{
      tag:'品鉴室', title:'在品鉴室，找到下一杯的灵感', intro:'翻翻其他创作者的配方，从你喜欢的风味或做法开始。',
      sections:[
        ['从推荐或最新开始','在品鉴室切换推荐或最新，看看创作者近期提交、通过审核的公开配方。'],
        ['收藏你以后想做的配方','登录后，给喜欢的作品点赞或收藏，也可以关注作者。想做的时候，回到收藏列表就能找到。'],
        ['做过之后再交流','可以在配方下分享你的制作心得。具体说明你用到的材料、操作和口味，比一句「好喝」更容易让对方回应。'],
      ],
    },
    en:{
      tag:'Tasting Room', title:'Find your next drink in the Tasting Room', intro:'Browse other creators’ recipes and take inspiration from a flavor or method that catches your eye.',
      sections:[
        ['Browse Featured or Latest','Switch between Featured and Latest in the Tasting Room to see published recipes from other creators.'],
        ['Save something to make later','Sign in to like a recipe, add it to your favorites, or follow its creator. When you’re ready to mix, open your favorites to find it again.'],
        ['Talk about what you made','Share how it went in the comments. Mention the ingredients, technique, or flavor you noticed to give the creator something specific to respond to.'],
      ],
    },
  },
];
