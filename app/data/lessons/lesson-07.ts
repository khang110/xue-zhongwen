import type { Lesson } from '../../../types/lesson'

export const lesson07: Lesson = {
  id: 'L7',
  number: 7,
  titleTraditional: '我最親的家「人」',
  titleSimplified: '我最亲的家「人」',
  titlePinyin: 'Wǒ zuì qīn de jiā "rén"',
  titleVi: 'Người thân thiết nhất trong "nhà" tôi',
  status: 'available',

  dialogues: [
    [
      { speaker: '羅珊蒂', traditional: '何雅婷，昨天我們去打籃球，妳怎麼沒去？', simplified: '何雅婷，昨天我们去打篮球，妳怎么没去？', pinyin: 'Hé Yǎtíng, zuótiān wǒmen qù dǎ lánqiú, nǐ zěnme méi qù?', english: "He Yating, yesterday we went to play basketball. Why didn't you go?", vietnamese: 'Hà Nhã Đình, hôm qua bọn mình đi chơi bóng rổ, sao cậu không đi vậy?' },
      { speaker: '何雅婷', traditional: '我媽說我爺爺跌倒，叫我去看他。', simplified: '我妈说我爷爷跌倒，叫我去看他。', pinyin: 'Wǒ mā shuō wǒ yéye diédǎo, jiào wǒ qù kàn tā.', english: 'My mom said my grandpa had a fall and told me to go see him.', vietnamese: 'Mẹ mình nói ông nội mình bị ngã, bảo mình đến thăm ông.' },
      { speaker: '羅珊蒂', traditional: '妳爺爺還好吧？', simplified: '妳爷爷还好吧？', pinyin: 'Nǐ yéye hái hǎo ba?', english: 'Is your grandpa OK?', vietnamese: 'Ông cậu ổn chứ?' },
      { speaker: '何雅婷', traditional: '還好。幸虧鄰居聽見狗一直叫，很快地過來幫忙，所以沒什麼關係。', simplified: '还好。幸亏邻居听见狗一直叫，很快地过来帮忙，所以没什么关系。', pinyin: 'Hái hǎo. Xìngkuī línjū tīngjiàn gǒu yìzhí jiào, hěn kuài de guòlái bāngmáng, suǒyǐ méi shénme guānxi.', english: "He's all right. Luckily, the neighbors heard his dog's non-stop barking and quickly went over to help, so it wasn't a big deal.", vietnamese: 'Ổn rồi. May mà hàng xóm nghe thấy chó sủa mãi, chạy qua giúp ngay, nên không sao cả.' },
      { speaker: '羅珊蒂', traditional: '妳爺爺一個人住啊？', simplified: '妳爷爷一个人住啊？', pinyin: 'Nǐ yéye yí ge rén zhù a?', english: 'Does your grandpa live alone?', vietnamese: 'Ông cậu sống một mình à?' },
      { speaker: '何雅婷', traditional: '嗯，奶奶過世以後，爺爺就一個人住。我爸擔心爺爺，所以領養了一隻狗陪他。', simplified: '嗯，奶奶过世以后，爷爷就一个人住。我爸担心爷爷，所以领养了一只狗陪他。', pinyin: 'En, nǎinai guòshì yǐhòu, yéye jiù yí ge rén zhù. Wǒ bà dānxīn yéye, suǒyǐ lǐngyǎng le yì zhī gǒu péi tā.', english: "Uh-huh. Since my grandma died, my grandpa has been living alone. My dad is worried about him, so he adopted a dog to keep him company.", vietnamese: 'Ừ, từ khi bà mất, ông sống một mình. Bố mình lo cho ông, nên nhận nuôi một con chó để bầu bạn với ông.' },
      { speaker: '羅珊蒂', traditional: '幸虧有這隻可愛的狗，要不然就太孤單了。', simplified: '幸亏有这只可爱的狗，要不然就太孤单了。', pinyin: 'Xìngkuī yǒu zhè zhī kě\'ài de gǒu, yàobùrán jiù tài gūdān le.', english: "Luckily he has the cute dog. Otherwise, he would be really lonely.", vietnamese: 'May mà có con chó dễ thương này, không thì buồn lắm.' },
      { speaker: '何雅婷', traditional: '我爺爺很愛牠，把牠當成家人一樣，晚上還讓牠睡在自己的床上。', simplified: '我爷爷很爱它，把它当成家人一样，晚上还让它睡在自己的床上。', pinyin: 'Wǒ yéye hěn ài tā, bǎ tā dāngchéng jiārén yíyàng, wǎnshàng hái ràng tā shuì zài zìjǐ de chuáng shàng.', english: "My grandpa loves it and considers it family. At night, he even lets it sleep with him in his own bed.", vietnamese: 'Ông mình rất thương nó, coi nó như người nhà, tối còn cho nó ngủ trên giường của mình.' },
      { speaker: '', traditional: '（李文彥走過來）', simplified: '（李文彦走过来）', pinyin: '(Lǐ Wényàn zǒu guòlái)', english: '(Li Wenyan walks over)', vietnamese: '(Lý Văn Ngạn đi tới)' },
      { speaker: '李文彥', traditional: '什麼？睡在他床上？狗不髒嗎？不怕牠把床弄髒嗎？', simplified: '什么？睡在他床上？狗不脏吗？不怕它把床弄脏吗？', pinyin: 'Shénme? Shuì zài tā chuáng shàng? Gǒu bù zāng ma? Bú pà tā bǎ chuáng nòng zāng ma?', english: "What?! Sleep in his bed? Aren't dogs dirty? Isn't he afraid it'll get the bed dirty?", vietnamese: 'Gì cơ? Ngủ trên giường ông? Chó không bẩn à? Không sợ nó làm bẩn giường à?' },
      { speaker: '何雅婷', traditional: '我爺爺常給狗洗澡，牠乾淨得很。', simplified: '我爷爷常给狗洗澡，它干净得很。', pinyin: 'Wǒ yéye cháng gěi gǒu xǐzǎo, tā gānjìng de hěn.', english: 'My grandpa often washes the dog. It\'s extremely clean.', vietnamese: 'Ông mình hay tắm cho chó, nó sạch lắm.' },
      { speaker: '李文彥', traditional: '以前我女朋友養了一隻狗，整天亂叫、亂咬東西。有一天，我忍不住打了牠，我女朋友氣得要跟我分手。', simplified: '以前我女朋友养了一只狗，整天乱叫、乱咬东西。有一天，我忍不住打了它，我女朋友气得要跟我分手。', pinyin: 'Yǐqián wǒ nǚpéngyǒu yǎng le yì zhī gǒu, zhěngtiān luàn jiào, luàn yǎo dōngxi. Yǒu yì tiān, wǒ rěn bú zhù dǎ le tā, wǒ nǚpéngyǒu qì de yào gēn wǒ fēnshǒu.', english: 'My girlfriend once had a dog. It barked all day long and chewed everything up. One day my patience ran out and I hit it. My girlfriend was so angry that she wanted to break up with me.', vietnamese: 'Trước đây bạn gái mình nuôi một con chó, suốt ngày sủa bậy, cắn bậy đồ đạc. Có lần mình không kìm được đánh nó, bạn gái mình giận đến mức đòi chia tay.' },
      { speaker: '羅珊蒂', traditional: '你怎麼可以打狗？狗是人最好的朋友。很多研究報告都說，人緊張的時候，摸摸狗會減輕壓力。', simplified: '你怎么可以打狗？狗是人最好的朋友。很多研究报告都说，人紧张的时候，摸摸狗会减轻压力。', pinyin: 'Nǐ zěnme kěyǐ dǎ gǒu? Gǒu shì rén zuì hǎo de péngyǒu. Hěn duō yánjiū bàogào dōu shuō, rén jǐnzhāng de shíhòu, mōmō gǒu huì jiǎnqīng yālì.', english: "How could you hit a dog? Dogs are a man's best friend. Many studies say that when a person is tense, patting a dog can reduce stress.", vietnamese: 'Sao cậu lại đánh chó? Chó là người bạn tốt nhất của con người. Nhiều báo cáo nghiên cứu nói rằng, lúc người ta căng thẳng, vuốt ve chó sẽ giảm bớt áp lực.' },
      { speaker: '李文彥', traditional: '不過台灣人對狗太好了。不但送狗去美容院，還帶狗去餐廳慶祝生日。現在狗連路都不必走了，坐在推車裡讓主人推著逛街。', simplified: '不过台湾人对狗太好了。不但送狗去美容院，还带狗去餐厅庆祝生日。现在狗连路都不必走了，坐在推车里让主人推着逛街。', pinyin: 'Búguò Táiwān rén duì gǒu tài hǎo le. Búdàn sòng gǒu qù měiróngyuàn, hái dài gǒu qù cāntīng qìngzhù shēngrì. Xiànzài gǒu lián lù dōu búbì zǒu le, zuò zài tuīchē lǐ ràng zhǔrén tuī zhe guàngjiē.', english: "But Taiwanese are too good to dogs. Not only do they take them to beauty salons, they even bring them to restaurants to celebrate their birthdays. Dogs today don't even have to walk. They sit in dog strollers that their owners push as they window shop.", vietnamese: 'Nhưng người Đài Loan tốt với chó quá rồi. Không những đưa chó đi làm đẹp, còn đưa chó đến nhà hàng mừng sinh nhật. Bây giờ chó còn chẳng cần tự đi đường nữa, ngồi trong xe đẩy để chủ đẩy đi dạo phố.' },
      { speaker: '羅珊蒂', traditional: '對狗好有什麼不對？現代社會大家各忙各的，常常回到家就只有一個人。人跟狗相處的時間有時候比家人還長呢。', simplified: '对狗好有什么不对？现代社会大家各忙各的，常常回到家就只有一个人。人跟狗相处的时间有时候比家人还长呢。', pinyin: 'Duì gǒu hǎo yǒu shénme búduì? Xiàndài shèhuì dàjiā gè máng gè de, chángcháng huídào jiā jiù zhǐyǒu yí ge rén. Rén gēn gǒu xiāngchǔ de shíjiān yǒu shíhòu bǐ jiārén hái cháng ne.', english: "What's wrong with treating dogs well? Nowadays, everybody's busy with their own things and often when they get home, they are alone. Sometimes, people spend more time with dogs than with family.", vietnamese: 'Tốt với chó thì có gì sai? Xã hội hiện đại ai cũng bận rộn việc của mình, thường về đến nhà chỉ có một mình. Thời gian người ở cùng chó đôi khi còn dài hơn ở cùng người nhà ấy.' },
      { speaker: '何雅婷', traditional: '是啊，現在有些人覺得生活壓力太大，養不起孩子，就算結了婚也不生孩子，寧可養寵物。還有很多單身的人，他們一個人住，寵物對他們來說，比家人還親。', simplified: '是啊，现在有些人觉得生活压力太大，养不起孩子，就算结了婚也不生孩子，宁可养宠物。还有很多单身的人，他们一个人住，宠物对他们来说，比家人还亲。', pinyin: 'Shì a, xiànzài yǒuxiē rén juéde shēnghuó yālì tài dà, yǎng bù qǐ háizi, jiùsuàn jié le hūn yě bù shēng háizi, níngkě yǎng chǒngwù. Hái yǒu hěn duō dānshēn de rén, tāmen yí ge rén zhù, chǒngwù duì tāmen lái shuō, bǐ jiārén hái qīn.', english: "That's right. Some people today feel that life is filled with stress. They can't afford to raise children and even if they do get married, they don't have any. They'd rather raise pets. There are also many single people who live alone. To them, pets are closer than family.", vietnamese: 'Đúng vậy, bây giờ có người thấy áp lực cuộc sống quá lớn, nuôi không nổi con, dù kết hôn cũng không sinh con, thà nuôi thú cưng. Còn nhiều người độc thân, sống một mình, thú cưng đối với họ còn thân hơn cả người nhà.' },
      { speaker: '李文彥', traditional: '不管怎麼說，狗不是人。你生病的時候，牠不能照顧你，幫你買晚飯，陪你去醫院。而且，你有問題的時候，也不能問牠的意見。人還是應該建立跟人的關係。', simplified: '不管怎么说，狗不是人。你生病的时候，它不能照顾你，帮你买晚饭，陪你去医院。而且，你有问题的时候，也不能问它的意见。人还是应该建立跟人的关系。', pinyin: 'Bùguǎn zěnme shuō, gǒu bú shì rén. Nǐ shēngbìng de shíhòu, tā bù néng zhàogù nǐ, bāng nǐ mǎi wǎnfàn, péi nǐ qù yīyuàn. Érqiě, nǐ yǒu wèntí de shíhòu, yě bù néng wèn tā de yìjiàn. Rén háishì yīnggāi jiànlì gēn rén de guānxi.', english: "In any case, a dog isn't a person. When you're sick, it can't take care of you, buy dinner for you, or go with you to the hospital. And when you have problems, you can't ask its opinion. People should still build relationships with people.", vietnamese: 'Dù sao thì chó cũng không phải là người. Lúc cậu ốm, nó không thể chăm sóc cậu, mua cơm tối cho cậu, đưa cậu đi bệnh viện. Hơn nữa, lúc cậu có vấn đề, cũng không thể hỏi ý kiến nó được. Con người vẫn nên xây dựng mối quan hệ với con người.' },
      { speaker: '羅珊蒂', traditional: '可是狗可以幫你建立跟別人的關係。', simplified: '可是狗可以帮你建立跟别人的关系。', pinyin: 'Kěshì gǒu kěyǐ bāng nǐ jiànlì gēn biérén de guānxi.', english: 'But dogs can help you build relationships with others.', vietnamese: 'Nhưng chó có thể giúp cậu xây dựng mối quan hệ với người khác mà.' },
      { speaker: '何雅婷', traditional: '是啊，我爺爺養狗以後，快樂多了。每天帶著狗去散步，認識了很多朋友。他們有說不完的話，回家以後還上網繼續聊。', simplified: '是啊，我爷爷养狗以后，快乐多了。每天带着狗去散步，认识了很多朋友。他们有说不完的话，回家以后还上网继续聊。', pinyin: 'Shì a, wǒ yéye yǎng gǒu yǐhòu, kuàilè duō le. Měitiān dàizhe gǒu qù sànbù, rènshì le hěn duō péngyǒu. Tāmen yǒu shuō bù wán de huà, huí jiā yǐhòu hái shàngwǎng jìxù liáo.', english: "That's right. After my grandfather started raising a dog, he was much happier. Every day, he took the dog on walks where he made many friends. They had a lot to talk about and after they got home, they would continue chatting online.", vietnamese: 'Đúng đó, từ khi ông mình nuôi chó, ông vui hơn nhiều. Ngày nào cũng dắt chó đi dạo, quen được nhiều bạn. Họ có bao nhiêu chuyện để nói, về nhà rồi còn lên mạng tiếp tục trò chuyện.' },
      { speaker: '李文彥', traditional: '妳們說的也對。可是我還是覺得一個人應該有家庭，更應該有孩子，一家人熱熱鬧鬧地一起生活才是真正的幸福。', simplified: '妳们说的也对。可是我还是觉得一个人应该有家庭，更应该有孩子，一家人热热闹闹地一起生活才是真正的幸福。', pinyin: 'Nǐmen shuō de yě duì. Kěshì wǒ háishì juéde yí ge rén yīnggāi yǒu jiātíng, gèng yīnggāi yǒu háizi, yì jiārén rèrènàonào de yìqǐ shēnghuó cái shì zhēnzhèng de xìngfú.', english: "You're probably right. But I still think that people should have families and more importantly, they should have children. True happiness is a family living together, full of life.", vietnamese: 'Các cậu nói cũng đúng. Nhưng mình vẫn thấy một người nên có gia đình, càng nên có con cái, cả nhà sống vui vẻ náo nhiệt cùng nhau mới là hạnh phúc thật sự.' }
    ]
  ],

  shortReading: {
    traditional:
      '多元家庭\n\n　　李文彥的阿姨一個人帶著孩子住在台北。她的先生因為工作的關係，大部分的時間都在國外。阿姨白天在學校教書，下了班，接了孩子回家，就忙著做飯、陪孩子做功課。好不容易等孩子睡了，才能開始改學生的作業，準備第二天上課的資料。週末的時候，還要上市場幫公公買一個星期的菜。家裡大大小小的事全靠她一個人。她常說，她雖然不是單親媽媽，可是生活比單親媽媽更辛苦。\n\n　　阿姨很羨慕她的同學——美真。美真是一個單身貴族。大學時代，在學校就是一個風雲人物，不但人長得美，而且能力強，追她的人多得不得了。可是她一直不想結婚，一來怕結了婚不自由，不能發展自己的興趣，二來，她的經濟獨立，可以把自己的生活安排得很好。雖然大部分的時候她都很享受單身生活，但是一個人旅行的時候，她也常想，要是身邊有個伴也不錯。\n\n　　美真的朋友——家華，也不願意結婚。他雖然跟女朋友已經同居好幾年了，但是一想到成家以後，得負擔起養家的責任，他就下不了決心。而且，要是結了婚，就會有生孩子的壓力。現在社會這麼亂，怎麼教養孩子？他想來想去，覺得還是現在的生活比較好。雖然女朋友跟他說過幾次，年紀不小，應該結婚了，他還是沒答應。\n\n　　現在社會慢慢地接受了各種家庭的組成方式。同居不再被認為是不道德的事了，一個人也能是一個「單身家庭」。因此，只要有愛，愛自己、愛家人，就是一個完整的家。',
    simplified:
      '多元家庭\n\n　　李文彦的阿姨一个人带着孩子住在台北。她的先生因为工作的关系，大部分的时间都在国外。阿姨白天在学校教书，下了班，接了孩子回家，就忙着做饭、陪孩子做功课。好不容易等孩子睡了，才能开始改学生的作业，准备第二天上课的资料。周末的时候，还要上市场帮公公买一个星期的菜。家里大大小小的事全靠她一个人。她常说，她虽然不是单亲妈妈，可是生活比单亲妈妈更辛苦。\n\n　　阿姨很羡慕她的同学——美真。美真是一个单身贵族。大学时代，在学校就是一个风云人物，不但人长得美，而且能力强，追她的人多得不得了。可是她一直不想结婚，一来怕结了婚不自由，不能发展自己的兴趣，二来，她的经济独立，可以把自己的生活安排得很好。虽然大部分的时候她都很享受单身生活，但是一个人旅行的时候，她也常想，要是身边有个伴也不错。\n\n　　美真的朋友——家华，也不愿意结婚。他虽然跟女朋友已经同居好几年了，但是一想到成家以后，得负担起养家的责任，他就下不了决心。而且，要是结了婚，就会有生孩子的压力。现在社会这么乱，怎么教养孩子？他想来想去，觉得还是现在的生活比较好。虽然女朋友跟他说过几次，年纪不小，应该结婚了，他还是没答应。\n\n　　现在社会慢慢地接受了各种家庭的组成方式。同居不再被认为是不道德的事了，一个人也能是一个「单身家庭」。因此，只要有爱，爱自己、爱家人，就是一个完整的家。',
    vietnamese:
      'Gia đình đa dạng\n\nDì của Lý Văn Ngạn một mình nuôi con ở Đài Bắc. Vì công việc, chồng dì phần lớn thời gian ở nước ngoài. Ban ngày dì dạy học ở trường, tan làm đón con về nhà, liền bận nấu cơm, kèm con làm bài tập. Mãi đến khi con ngủ rồi, dì mới có thể bắt đầu chấm bài cho học sinh, chuẩn bị tài liệu cho buổi học hôm sau. Cuối tuần còn phải ra chợ mua đồ ăn cả tuần cho bố chồng. Mọi việc lớn nhỏ trong nhà đều một tay dì lo liệu. Dì thường nói, tuy không phải mẹ đơn thân, nhưng cuộc sống còn vất vả hơn cả mẹ đơn thân.\n\nDì rất ngưỡng mộ bạn học của mình — Mỹ Chân. Mỹ Chân là một "quý tộc độc thân". Thời đại học, cô là nhân vật nổi bật ở trường, không chỉ xinh đẹp mà còn năng lực giỏi, người theo đuổi cô nhiều không đếm xuể. Nhưng cô luôn không muốn kết hôn. Một là sợ kết hôn rồi sẽ mất tự do, không thể phát triển sở thích của mình; hai là, cô độc lập về kinh tế, có thể sắp xếp cuộc sống của mình thật tốt. Tuy phần lớn thời gian cô rất tận hưởng cuộc sống độc thân, nhưng lúc đi du lịch một mình, cô cũng thường nghĩ, giá mà bên cạnh có một người bạn đồng hành thì cũng tốt.\n\nBạn của Mỹ Chân — Gia Hoa, cũng không muốn kết hôn. Anh tuy đã sống chung với bạn gái mấy năm nay, nhưng hễ nghĩ đến chuyện lập gia đình rồi phải gánh trách nhiệm nuôi gia đình, anh lại không quyết tâm được. Hơn nữa, nếu kết hôn, sẽ có áp lực phải sinh con. Xã hội bây giờ hỗn loạn thế này, biết dạy con thế nào? Anh nghĩ đi nghĩ lại, thấy cuộc sống hiện tại vẫn tốt hơn. Dù bạn gái đã nói với anh mấy lần, tuổi không còn nhỏ nữa, nên kết hôn rồi, anh vẫn chưa đồng ý.\n\nXã hội hiện nay dần dần chấp nhận các kiểu cấu trúc gia đình khác nhau. Sống chung không còn bị coi là chuyện trái đạo đức nữa, một người cũng có thể là một "gia đình đơn thân". Vì vậy, chỉ cần có tình yêu — yêu bản thân, yêu người thân — thì đó chính là một gia đình trọn vẹn.'
  },

  phrases: [
    { group: 'vocab1', phraseTraditional: '跌倒', phraseSimplified: '跌倒', pinyin: 'diédǎo', meaningVi: 'ngã, té' },
    { group: 'vocab1', phraseTraditional: '當成', phraseSimplified: '当成', pinyin: 'dāngchéng', meaningVi: 'coi như, xem như' },
    { group: 'vocab1', phraseTraditional: '忍不住', phraseSimplified: '忍不住', pinyin: 'rěn bú zhù', meaningVi: 'không kìm được, không nhịn được' },
    { group: 'vocab2', phraseTraditional: '風雲人物', phraseSimplified: '风云人物', pinyin: 'fēngyún rénwù', meaningVi: 'nhân vật nổi bật, ngôi sao' },
    { group: 'vocab2', phraseTraditional: '下決心', phraseSimplified: '下决心', pinyin: 'xià juéxīn', meaningVi: 'quyết tâm, hạ quyết tâm' },
    { group: 'vocab2', phraseTraditional: '各V各的', phraseSimplified: '各V各的', pinyin: 'gè V gè de', meaningVi: 'ai làm việc nấy, mạnh ai nấy làm' },
    { group: 'vocab1', phraseTraditional: '說不完的話', phraseSimplified: '说不完的话', pinyin: 'shuō bù wán de huà', meaningVi: 'nói mãi không hết chuyện' },
    { group: 'vocab1', phraseTraditional: '熱熱鬧鬧', phraseSimplified: '热热闹闹', pinyin: 'rèrènàonào', meaningVi: 'náo nhiệt, vui vẻ rộn ràng' },
    { group: 'vocab2', phraseTraditional: '單身貴族', phraseSimplified: '单身贵族', pinyin: 'dānshēn guìzú', meaningVi: '"quý tộc độc thân" (người độc thân, có điều kiện tốt)' },
    { group: 'vocab1', phraseTraditional: '養不起', phraseSimplified: '养不起', pinyin: 'yǎng bù qǐ', meaningVi: 'nuôi không nổi' },
    { group: 'vocab2', phraseTraditional: '下不了決心', phraseSimplified: '下不了决心', pinyin: 'xià bùliǎo juéxīn', meaningVi: 'không quyết tâm được' },
    { group: 'vocab2', phraseTraditional: '身邊有個伴', phraseSimplified: '身边有个伴', pinyin: 'shēnbiān yǒu ge bàn', meaningVi: 'bên cạnh có người đồng hành' },
    { group: 'vocab1', phraseTraditional: '比家人還親', phraseSimplified: '比家人还亲', pinyin: 'bǐ jiārén hái qīn', meaningVi: 'còn thân hơn cả người nhà' },
    { group: 'vocab1', phraseTraditional: '人最好的朋友', phraseSimplified: '人最好的朋友', pinyin: 'rén zuì hǎo de péngyǒu', meaningVi: 'người bạn tốt nhất của con người' },
    { group: 'vocab1', phraseTraditional: '整天亂叫', phraseSimplified: '整天乱叫', pinyin: 'zhěngtiān luàn jiào', meaningVi: 'sủa bậy cả ngày' }
  ],

  vocab: [
    { id: 'L7-001', lessonId: 'L7', order: 1, group: 'vocab1', traditional: '親', simplified: '亲', pinyin: 'qīn', wordClass: ['Vs'], meaningVi: 'gần gũi, thân thiết (quan hệ gia đình)', meaningEn: 'close (as of familial relationship)', examples: [{ traditional: '寵物對他們來說，比家人還親。', simplified: '宠物对他们来说，比家人还亲。', vietnamese: 'Thú cưng đối với họ còn thân hơn cả người nhà.' }] },
    { id: 'L7-002', lessonId: 'L7', order: 2, group: 'vocab1', traditional: '爺爺', simplified: '爷爷', pinyin: 'yéye', wordClass: ['N'], meaningVi: 'ông nội', meaningEn: "grandpa (father's side)", tags: ['gia-dinh'], examples: [{ traditional: '我媽說我爺爺跌倒，叫我去看他。', simplified: '我妈说我爷爷跌倒，叫我去看他。', vietnamese: 'Mẹ mình nói ông nội mình bị ngã, bảo mình đến thăm ông.' }] },
    { id: 'L7-003', lessonId: 'L7', order: 3, group: 'vocab1', traditional: '鄰居', simplified: '邻居', pinyin: 'línjū', wordClass: ['N'], meaningVi: 'hàng xóm', meaningEn: 'neighbor', examples: [{ traditional: '幸虧鄰居聽見狗一直叫，很快地過來幫忙。', simplified: '幸亏邻居听见狗一直叫，很快地过来帮忙。', vietnamese: 'May mà hàng xóm nghe thấy chó sủa mãi, chạy qua giúp ngay.' }] },
    { id: 'L7-004', lessonId: 'L7', order: 4, group: 'vocab1', traditional: '狗', simplified: '狗', pinyin: 'gǒu', wordClass: ['N'], meaningVi: 'chó', meaningEn: 'dog', tags: ['thu-cung'], examples: [{ traditional: '我爸擔心爺爺，所以領養了一隻狗陪他。', simplified: '我爸担心爷爷，所以领养了一只狗陪他。', vietnamese: 'Bố mình lo cho ông, nên nhận nuôi một con chó để bầu bạn với ông.' }] },
    { id: 'L7-005', lessonId: 'L7', order: 5, group: 'vocab1', traditional: '叫', simplified: '叫', pinyin: 'jiào', wordClass: ['Vi'], meaningVi: 'sủa, kêu', meaningEn: 'to bark', examples: [{ traditional: '幸虧鄰居聽見狗一直叫。', simplified: '幸亏邻居听见狗一直叫。', vietnamese: 'May mà hàng xóm nghe thấy chó sủa mãi.' }] },
    { id: 'L7-006', lessonId: 'L7', order: 6, group: 'vocab1', traditional: '嗯', simplified: '嗯', pinyin: 'en', wordClass: ['Ptc'], meaningVi: 'ừm (từ đệm biểu thị đồng ý)', meaningEn: "an interjection indicating the speaker's agreement", examples: [{ traditional: '嗯，奶奶過世以後，爺爺就一個人住。', simplified: '嗯，奶奶过世以后，爷爷就一个人住。', vietnamese: 'Ừ, từ khi bà mất, ông sống một mình.' }] },
    { id: 'L7-007', lessonId: 'L7', order: 7, group: 'vocab1', traditional: '奶奶', simplified: '奶奶', pinyin: 'nǎinai', wordClass: ['N'], meaningVi: 'bà nội', meaningEn: "grandma (father's side)", tags: ['gia-dinh'], examples: [{ traditional: '奶奶過世以後，爺爺就一個人住。', simplified: '奶奶过世以后，爷爷就一个人住。', vietnamese: 'Từ khi bà mất, ông sống một mình.' }] },
    { id: 'L7-008', lessonId: 'L7', order: 8, group: 'vocab1', traditional: '過世', simplified: '过世', pinyin: 'guòshì', wordClass: ['Vp'], meaningVi: 'qua đời, mất (kính ngữ)', meaningEn: 'to die, to pass away (honorific)', examples: [{ traditional: '奶奶過世以後，爺爺就一個人住。', simplified: '奶奶过世以后，爷爷就一个人住。', vietnamese: 'Từ khi bà mất, ông sống một mình.' }] },
    { id: 'L7-009', lessonId: 'L7', order: 9, group: 'vocab1', traditional: '領養', simplified: '领养', pinyin: 'lǐngyǎng', wordClass: ['V'], meaningVi: 'nhận nuôi', meaningEn: 'to adopt', tags: ['thu-cung'], examples: [{ traditional: '我爸擔心爺爺，所以領養了一隻狗陪他。', simplified: '我爸担心爷爷，所以领养了一只狗陪他。', vietnamese: 'Bố mình lo cho ông, nên nhận nuôi một con chó để bầu bạn với ông.' }] },
    { id: 'L7-010', lessonId: 'L7', order: 10, group: 'vocab1', traditional: '隻', simplified: '只', pinyin: 'zhī', wordClass: ['M'], meaningVi: 'lượng từ cho động vật', meaningEn: 'measure word for animals', examples: [{ traditional: '領養了一隻狗陪他。', simplified: '领养了一只狗陪他。', vietnamese: 'Nhận nuôi một con chó để bầu bạn với ông.' }] },
    { id: 'L7-011', lessonId: 'L7', order: 11, group: 'vocab1', traditional: '可愛', simplified: '可爱', pinyin: 'kě\'ài', wordClass: ['Vs'], meaningVi: 'dễ thương', meaningEn: 'cute', examples: [{ traditional: '幸虧有這隻可愛的狗，要不然就太孤單了。', simplified: '幸亏有这只可爱的狗，要不然就太孤单了。', vietnamese: 'May mà có con chó dễ thương này, không thì buồn lắm.' }] },
    { id: 'L7-012', lessonId: 'L7', order: 12, group: 'vocab1', traditional: '孤單', simplified: '孤单', pinyin: 'gūdān', wordClass: ['Vs'], meaningVi: 'cô đơn', meaningEn: 'lonely', examples: [{ traditional: '要不然就太孤單了。', simplified: '要不然就太孤单了。', vietnamese: 'Không thì buồn lắm.' }] },
    { id: 'L7-013', lessonId: 'L7', order: 13, group: 'vocab1', traditional: '牠', simplified: '它', pinyin: 'tā', wordClass: ['N'], meaningVi: 'nó (động vật)', meaningEn: 'it (animals)', examples: [{ traditional: '我爺爺很愛牠，把牠當成家人一樣。', simplified: '我爷爷很爱它，把它当成家人一样。', vietnamese: 'Ông mình rất thương nó, coi nó như người nhà.' }] },
    { id: 'L7-014', lessonId: 'L7', order: 14, group: 'vocab1', traditional: '髒', simplified: '脏', pinyin: 'zāng', wordClass: ['Vs'], meaningVi: 'bẩn', meaningEn: 'dirty', examples: [{ traditional: '狗不髒嗎？不怕牠把床弄髒嗎？', simplified: '狗不脏吗？不怕它把床弄脏吗？', vietnamese: 'Chó không bẩn à? Không sợ nó làm bẩn giường à?' }] },
    { id: 'L7-015', lessonId: 'L7', order: 15, group: 'vocab1', traditional: '洗澡', simplified: '洗澡', pinyin: 'xǐzǎo', wordClass: ['V-sep'], meaningVi: 'tắm', meaningEn: 'to take a bath', examples: [{ traditional: '我爺爺常給狗洗澡，牠乾淨得很。', simplified: '我爷爷常给狗洗澡，它干净得很。', vietnamese: 'Ông mình hay tắm cho chó, nó sạch lắm.' }] },
    { id: 'L7-016', lessonId: 'L7', order: 16, group: 'vocab1', traditional: '養', simplified: '养', pinyin: 'yǎng', wordClass: ['V'], meaningVi: 'nuôi', meaningEn: 'to raise, to keep', tags: ['thu-cung'], examples: [{ traditional: '以前我女朋友養了一隻狗。', simplified: '以前我女朋友养了一只狗。', vietnamese: 'Trước đây bạn gái mình nuôi một con chó.' }] },
    { id: 'L7-017', lessonId: 'L7', order: 17, group: 'vocab1', traditional: '亂', simplified: '乱', pinyin: 'luàn', wordClass: ['Adv'], meaningVi: 'bừa bãi, tùy tiện', meaningEn: 'arbitrarily, without rhyme or reason', notes: 'Xem ngữ pháp I: 亂 + V.', examples: [{ traditional: '整天亂叫、亂咬東西。', simplified: '整天乱叫、乱咬东西。', vietnamese: 'Suốt ngày sủa bậy, cắn bậy đồ đạc.' }] },
    { id: 'L7-018', lessonId: 'L7', order: 18, group: 'vocab1', traditional: '咬', simplified: '咬', pinyin: 'yǎo', wordClass: ['V'], meaningVi: 'cắn', meaningEn: 'to bite', examples: [{ traditional: '整天亂叫、亂咬東西。', simplified: '整天乱叫、乱咬东西。', vietnamese: 'Suốt ngày sủa bậy, cắn bậy đồ đạc.' }] },
    { id: 'L7-019', lessonId: 'L7', order: 19, group: 'vocab1', traditional: '打', simplified: '打', pinyin: 'dǎ', wordClass: ['V'], meaningVi: 'đánh', meaningEn: 'to hit, to beat, to smack, to slap', examples: [{ traditional: '我忍不住打了牠。', simplified: '我忍不住打了它。', vietnamese: 'Mình không kìm được đánh nó.' }] },
    { id: 'L7-020', lessonId: 'L7', order: 20, group: 'vocab1', traditional: '分手', simplified: '分手', pinyin: 'fēnshǒu', wordClass: ['Vp'], meaningVi: 'chia tay', meaningEn: 'to break up (romantic relationships)', examples: [{ traditional: '我女朋友氣得要跟我分手。', simplified: '我女朋友气得要跟我分手。', vietnamese: 'Bạn gái mình giận đến mức đòi chia tay.' }] },
    { id: 'L7-021', lessonId: 'L7', order: 21, group: 'vocab1', traditional: '緊張', simplified: '紧张', pinyin: 'jǐnzhāng', wordClass: ['Vs'], meaningVi: 'căng thẳng', meaningEn: 'tense', examples: [{ traditional: '人緊張的時候，摸摸狗會減輕壓力。', simplified: '人紧张的时候，摸摸狗会减轻压力。', vietnamese: 'Lúc người ta căng thẳng, vuốt ve chó sẽ giảm bớt áp lực.' }] },
    { id: 'L7-022', lessonId: 'L7', order: 22, group: 'vocab1', traditional: '減輕', simplified: '减轻', pinyin: 'jiǎnqīng', wordClass: ['V'], meaningVi: 'giảm nhẹ', meaningEn: 'to reduce', examples: [{ traditional: '摸摸狗會減輕壓力。', simplified: '摸摸狗会减轻压力。', vietnamese: 'Vuốt ve chó sẽ giảm bớt áp lực.' }] },
    { id: 'L7-023', lessonId: 'L7', order: 23, group: 'vocab1', traditional: '送', simplified: '送', pinyin: 'sòng', wordClass: ['V'], meaningVi: 'đưa đến', meaningEn: 'to take to', examples: [{ traditional: '不但送狗去美容院，還帶狗去餐廳慶祝生日。', simplified: '不但送狗去美容院，还带狗去餐厅庆祝生日。', vietnamese: 'Không những đưa chó đi làm đẹp, còn đưa chó đến nhà hàng mừng sinh nhật.' }] },
    { id: 'L7-024', lessonId: 'L7', order: 24, group: 'vocab1', traditional: '美容院', simplified: '美容院', pinyin: 'měiróngyuàn', wordClass: ['N'], meaningVi: 'thẩm mỹ viện', meaningEn: 'beauty salon', examples: [{ traditional: '不但送狗去美容院。', simplified: '不但送狗去美容院。', vietnamese: 'Không những đưa chó đi làm đẹp.' }] },
    { id: 'L7-025', lessonId: 'L7', order: 25, group: 'vocab1', traditional: '推車', simplified: '推车', pinyin: 'tuīchē', wordClass: ['N'], meaningVi: 'xe đẩy', meaningEn: 'stroller', examples: [{ traditional: '坐在推車裡讓主人推著逛街。', simplified: '坐在推车里让主人推着逛街。', vietnamese: 'Ngồi trong xe đẩy để chủ đẩy đi dạo phố.' }] },
    { id: 'L7-026', lessonId: 'L7', order: 26, group: 'vocab1', traditional: '主人', simplified: '主人', pinyin: 'zhǔrén', wordClass: ['N'], meaningVi: 'chủ nhân', meaningEn: 'master, owner', examples: [{ traditional: '坐在推車裡讓主人推著逛街。', simplified: '坐在推车里让主人推着逛街。', vietnamese: 'Ngồi trong xe đẩy để chủ đẩy đi dạo phố.' }] },
    { id: 'L7-027', lessonId: 'L7', order: 27, group: 'vocab1', traditional: '相處', simplified: '相处', pinyin: 'xiāngchǔ', wordClass: ['Vi'], meaningVi: 'sống chung, qua lại với nhau', meaningEn: 'to get along (with), to spend time together', examples: [{ traditional: '人跟狗相處的時間有時候比家人還長呢。', simplified: '人跟狗相处的时间有时候比家人还长呢。', vietnamese: 'Thời gian người ở cùng chó đôi khi còn dài hơn ở cùng người nhà ấy.' }] },
    { id: 'L7-028', lessonId: 'L7', order: 28, group: 'vocab1', traditional: '生', simplified: '生', pinyin: 'shēng', wordClass: ['V'], meaningVi: 'sinh (con)', meaningEn: 'to give birth to, to bear', examples: [{ traditional: '就算結了婚也不生孩子。', simplified: '就算结了婚也不生孩子。', vietnamese: 'Dù kết hôn cũng không sinh con.' }] },
    { id: 'L7-029', lessonId: 'L7', order: 29, group: 'vocab1', traditional: '寵物', simplified: '宠物', pinyin: 'chǒngwù', wordClass: ['N'], meaningVi: 'thú cưng', meaningEn: 'pet', tags: ['thu-cung'], examples: [{ traditional: '寧可養寵物。', simplified: '宁可养宠物。', vietnamese: 'Thà nuôi thú cưng.' }] },
    { id: 'L7-030', lessonId: 'L7', order: 30, group: 'vocab1', traditional: '單身', simplified: '单身', pinyin: 'dānshēn', wordClass: ['Vs'], meaningVi: 'độc thân', meaningEn: 'to be single', examples: [{ traditional: '還有很多單身的人，他們一個人住。', simplified: '还有很多单身的人，他们一个人住。', vietnamese: 'Còn nhiều người độc thân, sống một mình.' }] },
    { id: 'L7-031', lessonId: 'L7', order: 31, group: 'vocab1', traditional: '醫院', simplified: '医院', pinyin: 'yīyuàn', wordClass: ['N'], meaningVi: 'bệnh viện', meaningEn: 'hospital', examples: [{ traditional: '牠不能照顧你，陪你去醫院。', simplified: '它不能照顾你，陪你去医院。', vietnamese: 'Nó không thể chăm sóc cậu, đưa cậu đi bệnh viện.' }] },
    { id: 'L7-032', lessonId: 'L7', order: 32, group: 'vocab1', traditional: '意見', simplified: '意见', pinyin: 'yìjiàn', wordClass: ['N'], meaningVi: 'ý kiến', meaningEn: 'suggestion, opinion', examples: [{ traditional: '你有問題的時候，也不能問牠的意見。', simplified: '你有问题的时候，也不能问它的意见。', vietnamese: 'Lúc cậu có vấn đề, cũng không thể hỏi ý kiến nó được.' }] },
    { id: 'L7-033', lessonId: 'L7', order: 33, group: 'vocab1', traditional: '建立', simplified: '建立', pinyin: 'jiànlì', wordClass: ['V'], meaningVi: 'xây dựng, thiết lập', meaningEn: 'to establish', examples: [{ traditional: '人還是應該建立跟人的關係。', simplified: '人还是应该建立跟人的关系。', vietnamese: 'Con người vẫn nên xây dựng mối quan hệ với con người.' }] },
    { id: 'L7-034', lessonId: 'L7', order: 34, group: 'vocab1', traditional: '散步', simplified: '散步', pinyin: 'sànbù', wordClass: ['V-sep'], meaningVi: 'đi dạo', meaningEn: 'to take a walk', examples: [{ traditional: '每天帶著狗去散步，認識了很多朋友。', simplified: '每天带着狗去散步，认识了很多朋友。', vietnamese: 'Ngày nào cũng dắt chó đi dạo, quen được nhiều bạn.' }] },
    { id: 'L7-035', lessonId: 'L7', order: 35, group: 'vocab1', traditional: '家庭', simplified: '家庭', pinyin: 'jiātíng', wordClass: ['N'], meaningVi: 'gia đình', meaningEn: 'family', tags: ['gia-dinh'], examples: [{ traditional: '一個人應該有家庭，更應該有孩子。', simplified: '一个人应该有家庭，更应该有孩子。', vietnamese: 'Một người nên có gia đình, càng nên có con cái.' }] },
    { id: 'L7-036', lessonId: 'L7', order: 36, group: 'vocab1', traditional: '真正', simplified: '真正', pinyin: 'zhēnzhèng', wordClass: ['Vs-attr'], meaningVi: 'thật sự, chân chính', meaningEn: 'real, true, genuine', examples: [{ traditional: '一家人熱熱鬧鬧地一起生活才是真正的幸福。', simplified: '一家人热热闹闹地一起生活才是真正的幸福。', vietnamese: 'Cả nhà sống vui vẻ náo nhiệt cùng nhau mới là hạnh phúc thật sự.' }] },
    { id: 'L7-037', lessonId: 'L7', order: 37, group: 'vocab1', traditional: '幸福', simplified: '幸福', pinyin: 'xìngfú', wordClass: ['N'], meaningVi: 'hạnh phúc', meaningEn: 'happiness, blessing', examples: [{ traditional: '一家人熱熱鬧鬧地一起生活才是真正的幸福。', simplified: '一家人热热闹闹地一起生活才是真正的幸福。', vietnamese: 'Cả nhà sống vui vẻ náo nhiệt cùng nhau mới là hạnh phúc thật sự.' }] },
    { id: 'L7-038', lessonId: 'L7', order: 38, group: 'vocab1', traditional: '跌倒', simplified: '跌倒', pinyin: 'diédǎo', wordClass: ['Other'], meaningVi: 'ngã, té', meaningEn: 'to fall down', examples: [{ traditional: '我媽說我爺爺跌倒，叫我去看他。', simplified: '我妈说我爷爷跌倒，叫我去看他。', vietnamese: 'Mẹ mình nói ông nội mình bị ngã, bảo mình đến thăm ông.' }] },
    { id: 'L7-039', lessonId: 'L7', order: 39, group: 'vocab1', traditional: '當成', simplified: '当成', pinyin: 'dāngchéng', wordClass: ['Other'], meaningVi: 'coi như, xem như', meaningEn: 'to consider, to view as, to regard as', examples: [{ traditional: '把牠當成家人一樣。', simplified: '把它当成家人一样。', vietnamese: 'Coi nó như người nhà.' }] },
    { id: 'L7-040', lessonId: 'L7', order: 40, group: 'vocab1', traditional: '忍不住', simplified: '忍不住', pinyin: 'rěn bú zhù', wordClass: ['Other'], meaningVi: 'không kìm được, không nhịn được', meaningEn: 'to be beyond the limits of endurance', examples: [{ traditional: '我忍不住打了牠。', simplified: '我忍不住打了它。', vietnamese: 'Mình không kìm được đánh nó.' }] },

    { id: 'L7-041', lessonId: 'L7', order: 1, group: 'vocab2', traditional: '多元', simplified: '多元', pinyin: 'duōyuán', wordClass: ['Vs-attr'], meaningVi: 'đa dạng, đa nguyên', meaningEn: 'diverse, diversified', examples: [{ traditional: '多元家庭', simplified: '多元家庭', vietnamese: 'Gia đình đa dạng (nhiều kiểu cấu trúc khác nhau).' }] },
    { id: 'L7-042', lessonId: 'L7', order: 2, group: 'vocab2', traditional: '阿姨', simplified: '阿姨', pinyin: 'āyí', wordClass: ['N'], meaningVi: 'dì (chị/em gái của mẹ)', meaningEn: "aunt (mother's sisters)", tags: ['gia-dinh'], examples: [{ traditional: '李文彥的阿姨一個人帶著孩子住在台北。', simplified: '李文彦的阿姨一个人带着孩子住在台北。', vietnamese: 'Dì của Lý Văn Ngạn một mình nuôi con ở Đài Bắc.' }] },
    { id: 'L7-043', lessonId: 'L7', order: 3, group: 'vocab2', traditional: '先生', simplified: '先生', pinyin: 'xiānshēng', wordClass: ['N'], meaningVi: 'chồng', meaningEn: 'husband', tags: ['gia-dinh'], examples: [{ traditional: '她的先生因為工作的關係，大部分的時間都在國外。', simplified: '她的先生因为工作的关系，大部分的时间都在国外。', vietnamese: 'Vì công việc, chồng dì phần lớn thời gian ở nước ngoài.' }] },
    { id: 'L7-044', lessonId: 'L7', order: 4, group: 'vocab2', traditional: '下班', simplified: '下班', pinyin: 'xiàbān', wordClass: ['V-sep'], meaningVi: 'tan làm', meaningEn: 'to get off work', examples: [{ traditional: '下了班，接了孩子回家。', simplified: '下了班，接了孩子回家。', vietnamese: 'Tan làm đón con về nhà.' }] },
    { id: 'L7-045', lessonId: 'L7', order: 5, group: 'vocab2', traditional: '改', simplified: '改', pinyin: 'gǎi', wordClass: ['V'], meaningVi: 'chấm, sửa (bài)', meaningEn: 'to correct, to check (homework)', examples: [{ traditional: '才能開始改學生的作業。', simplified: '才能开始改学生的作业。', vietnamese: 'Dì mới có thể bắt đầu chấm bài cho học sinh.' }] },
    { id: 'L7-046', lessonId: 'L7', order: 6, group: 'vocab2', traditional: '公公', simplified: '公公', pinyin: 'gōnggōng', wordClass: ['N'], meaningVi: 'bố chồng', meaningEn: 'father-in-law (of a female)', tags: ['gia-dinh'], examples: [{ traditional: '還要上市場幫公公買一個星期的菜。', simplified: '还要上市场帮公公买一个星期的菜。', vietnamese: 'Còn phải ra chợ mua đồ ăn cả tuần cho bố chồng.' }] },
    { id: 'L7-047', lessonId: 'L7', order: 7, group: 'vocab2', traditional: '全', simplified: '全', pinyin: 'quán', wordClass: ['Adv'], meaningVi: 'hoàn toàn, tất cả', meaningEn: 'completely, entirely', examples: [{ traditional: '家裡大大小小的事全靠她一個人。', simplified: '家里大大小小的事全靠她一个人。', vietnamese: 'Mọi việc lớn nhỏ trong nhà đều một tay dì lo liệu.' }] },
    { id: 'L7-048', lessonId: 'L7', order: 8, group: 'vocab2', traditional: '靠', simplified: '靠', pinyin: 'kào', wordClass: ['V'], meaningVi: 'dựa vào, nhờ cậy', meaningEn: 'to depend on, to rely on', examples: [{ traditional: '家裡大大小小的事全靠她一個人。', simplified: '家里大大小小的事全靠她一个人。', vietnamese: 'Mọi việc lớn nhỏ trong nhà đều một tay dì lo liệu.' }] },
    { id: 'L7-049', lessonId: 'L7', order: 9, group: 'vocab2', traditional: '單親', simplified: '单亲', pinyin: 'dānqīn', wordClass: ['Vs-attr'], meaningVi: 'đơn thân (cha/mẹ đơn thân)', meaningEn: 'single parent', tags: ['gia-dinh'], examples: [{ traditional: '她雖然不是單親媽媽，可是生活比單親媽媽更辛苦。', simplified: '她虽然不是单亲妈妈，可是生活比单亲妈妈更辛苦。', vietnamese: 'Dì tuy không phải mẹ đơn thân, nhưng cuộc sống còn vất vả hơn cả mẹ đơn thân.' }] },
    { id: 'L7-050', lessonId: 'L7', order: 10, group: 'vocab2', traditional: '貴族', simplified: '贵族', pinyin: 'guìzú', wordClass: ['N'], meaningVi: 'quý tộc', meaningEn: 'nobility, aristocrat', examples: [{ traditional: '美真是一個單身貴族。', simplified: '美真是一个单身贵族。', vietnamese: 'Mỹ Chân là một "quý tộc độc thân".' }] },
    { id: 'L7-051', lessonId: 'L7', order: 11, group: 'vocab2', traditional: '時代', simplified: '时代', pinyin: 'shídài', wordClass: ['N'], meaningVi: 'thời đại', meaningEn: 'period, time of', examples: [{ traditional: '大學時代，在學校就是一個風雲人物。', simplified: '大学时代，在学校就是一个风云人物。', vietnamese: 'Thời đại học, cô là nhân vật nổi bật ở trường.' }] },
    { id: 'L7-052', lessonId: 'L7', order: 12, group: 'vocab2', traditional: '強', simplified: '强', pinyin: 'qiáng', wordClass: ['Vs'], meaningVi: 'mạnh, giỏi', meaningEn: 'strong', examples: [{ traditional: '不但人長得美，而且能力強。', simplified: '不但人长得美，而且能力强。', vietnamese: 'Không chỉ xinh đẹp mà còn năng lực giỏi.' }] },
    { id: 'L7-053', lessonId: 'L7', order: 13, group: 'vocab2', traditional: '追', simplified: '追', pinyin: 'zhuī', wordClass: ['V'], meaningVi: 'theo đuổi (tình cảm)', meaningEn: 'to go after someone trying to establish a relationship of love, to chase', examples: [{ traditional: '追她的人多得不得了。', simplified: '追她的人多得不得了。', vietnamese: 'Người theo đuổi cô nhiều không đếm xuể.' }] },
    { id: 'L7-054', lessonId: 'L7', order: 14, group: 'vocab2', traditional: '自由', simplified: '自由', pinyin: 'zìyóu', wordClass: ['Vs'], meaningVi: 'tự do', meaningEn: 'free', examples: [{ traditional: '一來怕結了婚不自由，不能發展自己的興趣。', simplified: '一来怕结了婚不自由，不能发展自己的兴趣。', vietnamese: 'Một là sợ kết hôn rồi sẽ mất tự do, không thể phát triển sở thích của mình.' }] },
    { id: 'L7-055', lessonId: 'L7', order: 15, group: 'vocab2', traditional: '獨立', simplified: '独立', pinyin: 'dúlì', wordClass: ['Vs'], meaningVi: 'độc lập', meaningEn: 'independent', examples: [{ traditional: '她的經濟獨立，可以把自己的生活安排得很好。', simplified: '她的经济独立，可以把自己的生活安排得很好。', vietnamese: 'Cô độc lập về kinh tế, có thể sắp xếp cuộc sống của mình thật tốt.' }] },
    { id: 'L7-056', lessonId: 'L7', order: 16, group: 'vocab2', traditional: '安排', simplified: '安排', pinyin: 'ānpái', wordClass: ['V'], meaningVi: 'sắp xếp', meaningEn: 'to handle, to arrange', examples: [{ traditional: '她的經濟獨立，可以把自己的生活安排得很好。', simplified: '她的经济独立，可以把自己的生活安排得很好。', vietnamese: 'Cô độc lập về kinh tế, có thể sắp xếp cuộc sống của mình thật tốt.' }] },
    { id: 'L7-057', lessonId: 'L7', order: 17, group: 'vocab2', traditional: '享受', simplified: '享受', pinyin: 'xiǎngshòu', wordClass: ['Vst'], meaningVi: 'hưởng thụ', meaningEn: 'to enjoy', examples: [{ traditional: '大部分的時候她都很享受單身生活。', simplified: '大部分的时候她都很享受单身生活。', vietnamese: 'Phần lớn thời gian cô rất tận hưởng cuộc sống độc thân.' }] },
    { id: 'L7-058', lessonId: 'L7', order: 18, group: 'vocab2', traditional: '身邊', simplified: '身边', pinyin: 'shēnbiān', wordClass: ['N'], meaningVi: 'bên cạnh', meaningEn: "by one's side", examples: [{ traditional: '要是身邊有個伴也不錯。', simplified: '要是身边有个伴也不错。', vietnamese: 'Giá mà bên cạnh có một người bạn đồng hành thì cũng tốt.' }] },
    { id: 'L7-059', lessonId: 'L7', order: 19, group: 'vocab2', traditional: '伴', simplified: '伴', pinyin: 'bàn', wordClass: ['N'], meaningVi: 'bạn đồng hành', meaningEn: 'companion', examples: [{ traditional: '要是身邊有個伴也不錯。', simplified: '要是身边有个伴也不错。', vietnamese: 'Giá mà bên cạnh có một người bạn đồng hành thì cũng tốt.' }] },
    { id: 'L7-060', lessonId: 'L7', order: 20, group: 'vocab2', traditional: '同居', simplified: '同居', pinyin: 'tóngjū', wordClass: ['Vi'], meaningVi: 'sống chung (như vợ chồng)', meaningEn: 'to live together (as a couple), to cohabit', examples: [{ traditional: '他雖然跟女朋友已經同居好幾年了。', simplified: '他虽然跟女朋友已经同居好几年了。', vietnamese: 'Anh tuy đã sống chung với bạn gái mấy năm nay.' }] },
    { id: 'L7-061', lessonId: 'L7', order: 21, group: 'vocab2', traditional: '成家', simplified: '成家', pinyin: 'chéngjiā', wordClass: ['Vp'], meaningVi: 'lập gia đình (góc độ nam giới)', meaningEn: "to set up a family, to marry (from the male's perspective)", examples: [{ traditional: '一想到成家以後，得負擔起養家的責任。', simplified: '一想到成家以后，得负担起养家的责任。', vietnamese: 'Hễ nghĩ đến chuyện lập gia đình rồi phải gánh trách nhiệm nuôi gia đình.' }] },
    { id: 'L7-062', lessonId: 'L7', order: 22, group: 'vocab2', traditional: '負擔', simplified: '负担', pinyin: 'fùdān', wordClass: ['V'], meaningVi: 'gánh vác (trách nhiệm)', meaningEn: 'to bear (a burden, responsibility)', examples: [{ traditional: '得負擔起養家的責任。', simplified: '得负担起养家的责任。', vietnamese: 'Phải gánh trách nhiệm nuôi gia đình.' }] },
    { id: 'L7-063', lessonId: 'L7', order: 23, group: 'vocab2', traditional: '養家', simplified: '养家', pinyin: 'yǎngjiā', wordClass: ['V-sep'], meaningVi: 'nuôi gia đình', meaningEn: "to support one's family", examples: [{ traditional: '得負擔起養家的責任。', simplified: '得负担起养家的责任。', vietnamese: 'Phải gánh trách nhiệm nuôi gia đình.' }] },
    { id: 'L7-064', lessonId: 'L7', order: 24, group: 'vocab2', traditional: '責任', simplified: '责任', pinyin: 'zérèn', wordClass: ['N'], meaningVi: 'trách nhiệm', meaningEn: 'responsibility', examples: [{ traditional: '得負擔起養家的責任。', simplified: '得负担起养家的责任。', vietnamese: 'Phải gánh trách nhiệm nuôi gia đình.' }] },
    { id: 'L7-065', lessonId: 'L7', order: 25, group: 'vocab2', traditional: '亂', simplified: '乱', pinyin: 'luàn', wordClass: ['Vs'], meaningVi: 'hỗn loạn', meaningEn: 'to be in turmoil, to be in chaos', examples: [{ traditional: '現在社會這麼亂，怎麼教養孩子？', simplified: '现在社会这么乱，怎么教养孩子？', vietnamese: 'Xã hội bây giờ hỗn loạn thế này, biết dạy con thế nào?' }] },
    { id: 'L7-066', lessonId: 'L7', order: 26, group: 'vocab2', traditional: '教養', simplified: '教养', pinyin: 'jiàoyǎng', wordClass: ['V'], meaningVi: 'giáo dưỡng, nuôi dạy', meaningEn: 'to raise, to bring up, to train, to educate (one\'s children)', examples: [{ traditional: '現在社會這麼亂，怎麼教養孩子？', simplified: '现在社会这么乱，怎么教养孩子？', vietnamese: 'Xã hội bây giờ hỗn loạn thế này, biết dạy con thế nào?' }] },
    { id: 'L7-067', lessonId: 'L7', order: 27, group: 'vocab2', traditional: '接受', simplified: '接受', pinyin: 'jiēshòu', wordClass: ['V'], meaningVi: 'chấp nhận', meaningEn: 'to accept', examples: [{ traditional: '現在社會慢慢地接受了各種家庭的組成方式。', simplified: '现在社会慢慢地接受了各种家庭的组成方式。', vietnamese: 'Xã hội hiện nay dần dần chấp nhận các kiểu cấu trúc gia đình khác nhau.' }] },
    { id: 'L7-068', lessonId: 'L7', order: 28, group: 'vocab2', traditional: '組成', simplified: '组成', pinyin: 'zǔchéng', wordClass: ['V'], meaningVi: 'tạo thành, cấu thành', meaningEn: 'to form', examples: [{ traditional: '現在社會慢慢地接受了各種家庭的組成方式。', simplified: '现在社会慢慢地接受了各种家庭的组成方式。', vietnamese: 'Xã hội hiện nay dần dần chấp nhận các kiểu cấu trúc gia đình khác nhau.' }] },
    { id: 'L7-069', lessonId: 'L7', order: 29, group: 'vocab2', traditional: '道德', simplified: '道德', pinyin: 'dàodé', wordClass: ['Vs'], meaningVi: 'đạo đức', meaningEn: 'moral', examples: [{ traditional: '同居不再被認為是不道德的事了。', simplified: '同居不再被认为是不道德的事了。', vietnamese: 'Sống chung không còn bị coi là chuyện trái đạo đức nữa.' }] },
    { id: 'L7-070', lessonId: 'L7', order: 30, group: 'vocab2', traditional: '因此', simplified: '因此', pinyin: 'yīncǐ', wordClass: ['Conj'], meaningVi: 'vì vậy, do đó', meaningEn: 'therefore, so', examples: [{ traditional: '因此，只要有愛，就是一個完整的家。', simplified: '因此，只要有爱，就是一个完整的家。', vietnamese: 'Vì vậy, chỉ cần có tình yêu thì đó chính là một gia đình trọn vẹn.' }] },
    { id: 'L7-071', lessonId: 'L7', order: 31, group: 'vocab2', traditional: '完整', simplified: '完整', pinyin: 'wánzhěng', wordClass: ['Vs'], meaningVi: 'hoàn chỉnh, trọn vẹn', meaningEn: 'complete, integral, whole', examples: [{ traditional: '只要有愛，就是一個完整的家。', simplified: '只要有爱，就是一个完整的家。', vietnamese: 'Chỉ cần có tình yêu thì đó chính là một gia đình trọn vẹn.' }] },
    { id: 'L7-072', lessonId: 'L7', order: 32, group: 'vocab2', traditional: '風雲人物', simplified: '风云人物', pinyin: 'fēngyún rénwù', wordClass: ['Other'], meaningVi: 'nhân vật nổi bật, ngôi sao', meaningEn: 'mover and shaker, popular and influential person', examples: [{ traditional: '在學校就是一個風雲人物。', simplified: '在学校就是一个风云人物。', vietnamese: 'Cô là nhân vật nổi bật ở trường.' }] },
    { id: 'L7-073', lessonId: 'L7', order: 33, group: 'vocab2', traditional: '下決心', simplified: '下决心', pinyin: 'xià juéxīn', wordClass: ['Other'], meaningVi: 'quyết tâm, hạ quyết tâm', meaningEn: "to resolve oneself, make up one's mind (to do something)", examples: [{ traditional: '他就下不了決心。', simplified: '他就下不了决心。', vietnamese: 'Anh ấy cứ không quyết tâm được.' }] }
  ],

  grammar: [
    {
      id: 'L7-G1', lessonId: 'L7', order: 1, pattern: '亂 + V',
      functionVi: '亂 là phó từ, diễn tả hành động làm một cách bừa bãi, tùy tiện, thiếu trách nhiệm, có thể dẫn đến hậu quả không mong muốn.',
      functionEn: '亂 is an adverb and refers to doing some action in a disorderly, irresponsible, destructive manner, risking undesirable consequences.',
      examples: [
        { traditional: '你不能亂倒垃圾，得等垃圾車來才能倒。', simplified: '你不能乱倒垃圾，得等垃圾车来才能倒。', english: "You can't just dump your garbage anywhere. You need to wait for the garbage truck before you can dump it.", vietnamese: 'Cậu không được vứt rác bừa bãi, phải đợi xe rác đến mới được đổ.' },
        { traditional: '功課要好好地寫，不能亂寫。', simplified: '功课要好好地写，不能乱写。', english: "You need to do a good job on your homework. You can't just do it haphazardly.", vietnamese: 'Bài tập phải làm cho cẩn thận, không được làm bừa.' },
        { traditional: '這些座位都有人坐，不能亂坐。', simplified: '这些座位都有人坐，不能乱坐。', english: "These seats are all occupied. You can't just sit anywhere you please.", vietnamese: 'Những chỗ ngồi này đều có người ngồi rồi, không được ngồi bừa.' },
        { traditional: '你的感冒雖然不嚴重，可是不能自己亂買藥吃。', simplified: '你的感冒虽然不严重，可是不能自己乱买药吃。', english: "Your cold isn't serious, but you can't just go and buy any meds you want.", vietnamese: 'Cảm của cậu tuy không nặng, nhưng không được tự ý mua thuốc uống bừa.' },
        { traditional: '媽媽怕孩子亂花錢，不敢給孩子太多錢。', simplified: '妈妈怕孩子乱花钱，不敢给孩子太多钱。', english: "Moms are afraid their kids will spend money like there's no tomorrow, so they don't dare give them too much.", vietnamese: 'Mẹ sợ con tiêu tiền bừa bãi, không dám cho con quá nhiều tiền.' }
      ],
      usageNotesVi: '亂 luôn mang nghĩa tiêu cực. Ví dụ: 亂寫、亂做、亂選、亂走、亂翻譯、亂交朋友、亂打電話… đều gợi ý thái độ làm việc cẩu thả, tùy tiện. Khác với 隨便 trong 隨便走走、隨便拿一個、隨便坐 — 隨便 không mang sắc thái tiêu cực. 亂 + V đôi khi còn dùng để khiêm tốn, tự hạ thấp mình, ví dụ: A：妳真會穿，妳的衣服都很講究。B：哪裡，我是亂穿的。',
      exercises: [
        { id: 'L7-G1-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', textWithBlanks: '這張申請表要是你不知道怎麼填，就別___。填錯就麻煩了。', blanks: [{ index: 0, acceptedAnswers: ['亂填'] }], targetPattern: 'L7-G1' },
        { id: 'L7-G1-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', textWithBlanks: '考試的時候別___，成績不好會被當的。', blanks: [{ index: 0, acceptedAnswers: ['亂寫'] }], targetPattern: 'L7-G1' },
        { id: 'L7-G1-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', textWithBlanks: '你們店的招牌不能___，鄰居會生氣的。', blanks: [{ index: 0, acceptedAnswers: ['亂掛'] }], targetPattern: 'L7-G1' },
        { id: 'L7-G1-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', textWithBlanks: '你一定能畢業的，別___。有問題就給我打電話。', blanks: [{ index: 0, acceptedAnswers: ['亂想'] }], targetPattern: 'L7-G1' },
        { id: 'L7-G1-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', textWithBlanks: '這些資料很重要，別___。要是找不到就麻煩了。', blanks: [{ index: 0, acceptedAnswers: ['亂放'] }], targetPattern: 'L7-G1' }
      ]
    },
    {
      id: 'L7-G2', lessonId: 'L7', order: 2, pattern: '各 V 各的',
      functionVi: '各 đứng trước động từ lặp lại hai lần, mỗi lần chỉ một chủ thể trong nhóm làm việc riêng của mình, không cùng chung một hành động.',
      functionEn: 'This pattern refers to each member of a given group engaged in her/his own pursuit.',
      examples: [
        { traditional: '他們結婚以後，因為在不同的城市上班，還是各住各的。', simplified: '他们结婚以后，因为在不同的城市上班，还是各住各的。', english: "Since they've been married, because they work in different cities, each lives his or her own life.", vietnamese: 'Sau khi kết hôn, vì làm việc ở thành phố khác nhau, họ vẫn sống riêng ai nấy ở.' },
        { traditional: '他們各說各的，沒辦法一起討論。', simplified: '他们各说各的，没办法一起讨论。', english: 'Everyone was talking past each other. There was no way to get any discussion done.', vietnamese: 'Họ ai nói nấy nghe, không cách nào thảo luận chung được.' },
        { traditional: '我們雖然一起去故宮博物院，可是我們的興趣不同，各看各的。', simplified: '我们虽然一起去故宫博物院，可是我们的兴趣不同，各看各的。', english: 'Although we went to the Palace Museum together, each of us has his own interest, so each visited what he wanted to see.', vietnamese: 'Tuy cùng đi Bảo tàng Cố Cung, nhưng sở thích khác nhau, ai xem phần nấy.' },
        { traditional: '他們同居好幾年了，可是晚飯常常是各吃各的。', simplified: '他们同居好几年了，可是晚饭常常是各吃各的。', english: 'They have lived together for many years, but they often eat their meals on their own.', vietnamese: 'Họ sống chung mấy năm rồi, nhưng bữa tối thường ai ăn nấy.' },
        { traditional: '他們一起去夜市，可是各逛各的。', simplified: '他们一起去夜市，可是各逛各的。', english: 'They went to the night market together, but split so each could check out what they wanted to see.', vietnamese: 'Họ cùng đi chợ đêm, nhưng ai đi xem phần nấy.' }
      ],
      usageNotesVi: '各 V 各的 nhấn mạnh mỗi người trong nhóm làm một việc riêng, độc lập với nhau, dù đang ở cùng một hoàn cảnh hay nhóm. Thường mang hàm ý thiếu sự gắn kết hoặc thống nhất.',
      exercises: [
        { id: 'L7-G2-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你常常跟同學一起去玩嗎？', textWithBlanks: 'B：我們興趣不同，平常都是___。', blanks: [{ index: 0, acceptedAnswers: ['各玩各的'] }], targetPattern: 'L7-G2' },
        { id: 'L7-G2-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你覺得早一點結婚好，還是晚一點結婚好？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['我覺得每個人的情況不一樣，應該各過各的生活步調，不用一定要早或晚。'] }], targetPattern: 'L7-G2' },
        { id: 'L7-G2-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：妳常常跟妳姐姐交換包包用嗎？', textWithBlanks: 'B：我們喜歡的款式不一樣，我們都___。', blanks: [{ index: 0, acceptedAnswers: ['各買各的'] }], targetPattern: 'L7-G2' },
        { id: 'L7-G2-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你今天跟同學一起吃飯，誰請客？', textWithBlanks: 'B：沒有人請客。我們___。', blanks: [{ index: 0, acceptedAnswers: ['各付各的'] }], targetPattern: 'L7-G2' },
        { id: 'L7-G2-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你跟你弟弟都賣寵物。你們一起在媒體上做廣告嗎？', textWithBlanks: 'B：我們各賣各的，所以也___。', blanks: [{ index: 0, acceptedAnswers: ['各打各的廣告'] }], targetPattern: 'L7-G2' }
      ]
    },
    {
      id: 'L7-G3', lessonId: 'L7', order: 3, pattern: '就算…，也…',
      functionVi: '就算 S1…，也 S2… diễn tả: dù điều kiện S1 có xảy ra (hoặc đúng), S2 vẫn sẽ đúng/xảy ra.',
      functionEn: 'The pattern indicates that even if a condition (S1) is met, (S2) would still be true.',
      examples: [
        { traditional: '我爸爸常說：就算我做不動了，也不要靠孩子。', simplified: '我爸爸常说：就算我做不动了，也不要靠孩子。', english: "My dad often says, 'Even if I can't move anymore, I don't want to depend on my kids.'", vietnamese: 'Bố mình thường nói: "Dù có không làm nổi nữa, cũng không muốn dựa vào con cái."' },
        { traditional: '就算你的能力比老闆強，你也應該聽老闆的意見。', simplified: '就算你的能力比老板强，你也应该听老板的意见。', english: "Even if you're more capable than the boss, you should still listen to his suggestions.", vietnamese: 'Dù năng lực cậu giỏi hơn sếp, cậu cũng nên nghe ý kiến của sếp.' },
        { traditional: '就算男人有養家的責任，家庭經濟也不能完全讓男人負擔啊。', simplified: '就算男人有养家的责任，家庭经济也不能完全让男人负担啊。', english: 'Even if men have the responsibility of taking care of their families, the household finances cannot be the sole responsibility of the man.', vietnamese: 'Dù đàn ông có trách nhiệm nuôi gia đình, kinh tế gia đình cũng không thể hoàn toàn để đàn ông gánh vác.' },
        { traditional: '他的婚禮，我就算再忙，也要參加。', simplified: '他的婚礼，我就算再忙，也要参加。', english: 'No matter how busy I am, I will be at his wedding.', vietnamese: 'Đám cưới của anh ấy, dù mình có bận đến mấy cũng phải tham dự.' },
        { traditional: '就算你覺得孤單，也不能隨便打擾別人。', simplified: '就算你觉得孤单，也不能随便打扰别人。', english: "Even if you feel lonely, you can't go around bothering others.", vietnamese: 'Dù cậu thấy cô đơn, cũng không được tùy tiện làm phiền người khác.' }
      ],
      usageNotesVi: 'Đây là mẫu câu khẩu ngữ rất thông dụng. Chủ ngữ có thể đứng trước hoặc sau 就算, ví dụ câu 1 ở trên chủ ngữ đứng trước 就算, câu 4 chủ ngữ đứng sau 就算.',
      exercises: [
        { id: 'L7-G3-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：聽說妳的男朋友以前結過婚，妳還要跟他結婚嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['就算他以前結過婚，我也要跟他結婚，我愛的是現在的他。'] }], targetPattern: 'L7-G3' },
        { id: 'L7-G3-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你喜歡狗，聽說領養手續很簡單，你想領養一隻嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['就算手續簡單，我也不會隨便領養，養狗是一輩子的責任。'] }], targetPattern: 'L7-G3' },
        { id: 'L7-G3-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：美美說在網路上交朋友，也能找到幸福。你要不要試試？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['就算在網路上交朋友，也不一定能找到幸福，還是要小心一點。'] }], targetPattern: 'L7-G3' },
        { id: 'L7-G3-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：大明的爸爸幫他安排了一份不錯的工作。我羨慕死了。', textWithBlanks: 'B：我喜歡自己找工作，___。', blanks: [{ index: 0, acceptedAnswers: ['就算沒有人幫忙安排，我也要自己找工作。'] }], targetPattern: 'L7-G3' },
        { id: 'L7-G3-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：現代社會進步得很快，原住民文化恐怕會消失了。', textWithBlanks: 'B：不會吧，___。', blanks: [{ index: 0, acceptedAnswers: ['就算社會進步得很快，原住民文化也不會消失，因為有很多人在努力保護它。'] }], targetPattern: 'L7-G3' }
      ]
    },
    {
      id: 'L7-G4', lessonId: 'L7', order: 4, pattern: '因為 NP，S…',
      functionVi: '"因為 NP，S…" nêu một cụm danh từ (NP) làm lý do, cách giải thích hoặc động cơ cho mệnh đề sau. 因為 trong mẫu này là giới từ, không phải liên từ.',
      functionEn: 'This pattern presents an NP (a reason, an explanation or a motivation), for the subsequent clause. 因為 in this pattern is a preposition, not a conjunction, and is thus used with an NP.',
      examples: [
        { traditional: '因為氣溫的變化，今年的芒果熟得比較早。', simplified: '因为气温的变化，今年的芒果熟得比较早。', english: 'Due to changes in the temperature, mangoes are ripening relatively early this year.', vietnamese: 'Vì sự thay đổi nhiệt độ, xoài năm nay chín sớm hơn.' },
        { traditional: '因為工作的關係，我需要懂越南語的翻譯人員。', simplified: '因为工作的关系，我需要懂越南语的翻译人员。', english: 'For the sake of my job, I need a translator in Vietnamese.', vietnamese: 'Vì lý do công việc, mình cần một phiên dịch viên tiếng Việt.' },
        { traditional: '因為成家晚的關係，他的孩子年紀還很小。', simplified: '因为成家晚的关系，他的孩子年纪还很小。', english: "Because he didn't get married until later in life, his kids are still very young.", vietnamese: 'Vì lập gia đình muộn, con cái anh ấy vẫn còn nhỏ.' },
        { traditional: '因為週年慶的關係，百貨公司裡擠滿了人。', simplified: '因为周年庆的关系，百货公司里挤满了人。', english: 'The department stores are packed with people because the anniversary sale is on.', vietnamese: 'Vì dịp kỷ niệm thành lập, trong trung tâm thương mại chật kín người.' },
        { traditional: '因為連續劇的影響，街上賣韓國炸雞的店越來越多。', simplified: '因为连续剧的影响，街上卖韩国炸鸡的店越来越多。', english: "Because of the influence of the TV series, an increasing number of street shops are selling Korean-style fried chicken.", vietnamese: 'Vì ảnh hưởng của phim truyền hình, các tiệm bán gà rán kiểu Hàn trên phố ngày càng nhiều.' }
      ],
      usageNotesVi: '因為 ở đây là giới từ, không phải liên từ, nên theo sau là một cụm danh từ (NP). Vế sau vẫn có thể có liên từ riêng, ví dụ: 因為氣溫的變化，因此（或所以）今年的芒果熟得比較早。',
      exercises: [
        { id: 'L7-G4-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：他的錢怎麼這麼快就花光了？（喜歡享受的關係）', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['因為喜歡享受的關係，他的錢很快就花光了。'] }], targetPattern: 'L7-G4' },
        { id: 'L7-G4-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你爺爺為什麼答應搬到台北來跟你們一起住？（奶奶過世的關係）', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['因為奶奶過世的關係，爺爺才答應搬到台北來跟我們一起住。'] }], targetPattern: 'L7-G4' },
        { id: 'L7-G4-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：為什麼迷網路遊戲的人越來越多？（社會環境的影響）', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['因為社會環境的影響，迷網路遊戲的人越來越多。'] }], targetPattern: 'L7-G4' },
        { id: 'L7-G4-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：現代人為什麼越來越晚結婚？（時代的變化）', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['因為時代的變化，現代人越來越晚結婚。'] }], targetPattern: 'L7-G4' },
        { id: 'L7-G4-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：為什麼最近很多人感冒？（季節的變化）', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['因為季節的變化，最近很多人感冒。'] }], targetPattern: 'L7-G4' }
      ]
    },
    {
      id: 'L7-G5', lessonId: 'L7', order: 5, pattern: '一來…，二來…',
      functionVi: '一來…，二來… nêu hai lý do hoặc hai cách giải thích cho một khẳng định đã đưa ra trước đó.',
      functionEn: 'This pattern offers two reasons or explanations for a statement already presented.',
      examples: [
        { traditional: '我不信任他，一來我們認識不久，二來聽說他會騙人。', simplified: '我不信任他，一来我们认识不久，二来听说他会骗人。', english: "I don't trust him. First, we have not known each other for very long. Second, I've heard that he cheats.", vietnamese: 'Mình không tin anh ta, một là bọn mình quen biết chưa lâu, hai là nghe nói anh ta hay lừa người.' },
        { traditional: '我不跟你們到綠島去玩，一來我怕坐船，二來我不會游泳，去了沒意思。', simplified: '我不跟你们到绿岛去玩，一来我怕坐船，二来我不会游泳，去了没意思。', english: "I'm not going to go with you to Green Island. On the one hand, I'm afraid of boat rides. On the other, I can't swim. It'll be boring if I go.", vietnamese: 'Mình không đi Lục Đảo chơi cùng các cậu đâu, một là mình sợ đi tàu, hai là mình không biết bơi, đi cũng chẳng có gì thú vị.' },
        { traditional: '我最近吃素，一來天氣太熱，吃不下油膩的東西，二來吃青菜對健康比較好。', simplified: '我最近吃素，一来天气太热，吃不下油腻的东西，二来吃青菜对健康比较好。', english: "I've been eating vegetarian food a lot lately. First of all, it's been too hot out; I can't handle oily food. Second, eating vegetables is better for health.", vietnamese: 'Gần đây mình ăn chay, một là trời quá nóng, ăn không nổi đồ dầu mỡ, hai là ăn rau tốt cho sức khỏe hơn.' },
        { traditional: '我們今年的收成不錯，一來天氣好，沒有颱風，二來我種的是新品種。', simplified: '我们今年的收成不错，一来天气好，没有台风，二来我种的是新品种。', english: 'Our harvest this year was pretty good. On the one hand, the weather was good--no typhoons. On the other, I planted a new strain of crops.', vietnamese: 'Vụ mùa năm nay nhà mình khá tốt, một là thời tiết tốt, không có bão, hai là mình trồng giống mới.' },
        { traditional: '養寵物，一來讓我們不孤單，二來給我們很多快樂。所以現在養寵物的人越來越多。', simplified: '养宠物，一来让我们不孤单，二来给我们很多快乐。所以现在养宠物的人越来越多。', english: 'Keeping pets, on the one hand, takes away loneliness, and on the other, brings us a lot of joy, so an increasing number of people are keeping pets.', vietnamese: 'Nuôi thú cưng, một là giúp chúng ta bớt cô đơn, hai là mang lại cho chúng ta nhiều niềm vui. Vì vậy bây giờ người nuôi thú cưng ngày càng nhiều.' }
      ],
      usageNotesVi: 'Cách dùng của mẫu này giống 一方面…，一方面…(Bài 6), nhưng 一來…，二來… có thể dùng để nêu nhiều lý do hơn, ví dụ: 一來…，二來…，三來…. Ngoài ra, 一來…，二來… mang tính khẩu ngữ hơn 一方面…，一方面….',
      exercises: [
        { id: 'L7-G5-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：為什麼到鄉下住一晚變成了現在熱門的休閒活動？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['一來可以接近大自然，放鬆心情，二來也能體驗不一樣的生活方式，所以越來越多人喜歡到鄉下住一晚。'] }], targetPattern: 'L7-G5' },
        { id: 'L7-G5-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你認為鄉下有便利商店好不好？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['我覺得不好，一來便利商店會讓鄉下變得跟城市一樣，二來也會影響傳統小店的生意。'] }], targetPattern: 'L7-G5' },
        { id: 'L7-G5-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：現代人為什麼晚結婚？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['一來現代人經濟壓力大，二來大家比較重視自己的事業和興趣，所以越來越晚結婚。'] }], targetPattern: 'L7-G5' },
        { id: 'L7-G5-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你認為結婚以前應該先同居嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['我覺得應該先同居，一來可以了解彼此的生活習慣，二來也能確定兩個人真的適合在一起。'] }], targetPattern: 'L7-G5' },
        { id: 'L7-G5-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你買東西喜歡刷卡嗎？為什麼？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['我喜歡刷卡，一來不用帶很多現金，比較方便，二來刷卡還能累積紅利點數。'] }], targetPattern: 'L7-G5' }
      ]
    },
    {
      id: 'L7-G6', lessonId: 'L7', order: 6, pattern: 'V 來 V 去',
      functionVi: 'V 來 V 去 dùng với động từ hành động, diễn tả việc lặp đi lặp lại nhiều lần, thường là qua lại không dứt khoát.',
      functionEn: 'This pattern is used with action verbs and indicates repetitive execution, oftentimes in vain.',
      examples: [
        { traditional: '孩子總是喜歡打來打去，你別擔心。', simplified: '孩子总是喜欢打来打去，你别担心。', english: "Kids are always hitting each other. It's nothing to worry about.", vietnamese: 'Trẻ con lúc nào cũng thích đánh nhau qua lại, cậu đừng lo.' },
        { traditional: '他很講究吃，他說吃來吃去，還是台南的牛肉湯最好喝。', simplified: '他很讲究吃，他说吃来吃去，还是台南的牛肉汤最好喝。', english: "He's very particular about what he eats. He says he's eaten around and he still feels that the beef soup in Tainan is the best.", vietnamese: 'Anh ấy rất kén ăn, anh nói ăn thử khắp nơi rồi, vẫn thấy canh bò Đài Nam ngon nhất.' },
        { traditional: '他們想來想去，最後決定帶狗去旅行，不送牠去狗旅館住。', simplified: '他们想来想去，最后决定带狗去旅行，不送它去狗旅馆住。', english: 'After thinking about it for a while, they decided to bring their dog along with them on their trip and not put him in a dog hotel.', vietnamese: 'Họ suy nghĩ đi suy nghĩ lại, cuối cùng quyết định mang chó đi du lịch cùng, không gửi nó ở khách sạn thú cưng.' },
        { traditional: '他想換班，可是換來換去都不適合，最後只好回到原來的班。', simplified: '他想换班，可是换来换去都不适合，最后只好回到原来的班。', english: 'He wanted to change classes, but he changed several times and none of them were a good fit. In the end, he had no choice but to return to his original class.', vietnamese: 'Anh ấy muốn đổi lớp, nhưng đổi tới đổi lui đều không hợp, cuối cùng đành quay lại lớp cũ.' },
        { traditional: '小孩子逛市場喜歡摸來摸去，讓老闆很不高興。', simplified: '小孩子逛市场喜欢摸来摸去，让老板很不高兴。', english: "Kids like to touch things when they're wandering about markets, making the vendors really unhappy.", vietnamese: 'Trẻ con đi chợ thích sờ hết thứ này đến thứ khác, khiến chủ quán rất khó chịu.' }
      ],
      usageNotesVi: '1. Nếu có tân ngữ, phải đưa lên đầu câu làm chủ đề, ví dụ: 電腦，我不想帶來帶去，累死了。／他寫的文章，看來看去都跟吃有關。2. Cấu trúc V來V去 thường đi kèm nhận xét của người nói ở phía sau, ví dụ: 這幾個辦法，他想來想去，都覺得不好。',
      exercises: [
        { id: 'L7-G6-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你畢業以後打算念研究所，還是找工作？決定了沒有？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['我想來想去，還是決定先找工作。'] }], targetPattern: 'L7-G6' },
        { id: 'L7-G6-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：鞋這麼舊了，你怎麼還留著？丟掉吧。', textWithBlanks: 'B：不行，___。', blanks: [{ index: 0, acceptedAnswers: ['這雙鞋我穿來穿去還是最舒服，捨不得丟。'] }], targetPattern: 'L7-G6' },
        { id: 'L7-G6-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：上次你請客，今天應該我請你了。', textWithBlanks: 'B：我們___，還是各付各的吧。', blanks: [{ index: 0, acceptedAnswers: ['討論來討論去'] }], targetPattern: 'L7-G6' },
        { id: 'L7-G6-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：好多人給他介紹女朋友，他選了誰？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['他選來選去，還是選了第一個認識的那個女生。'] }], targetPattern: 'L7-G6' },
        { id: 'L7-G6-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：你最近為什麼不上網玩遊戲了？', textWithBlanks: 'B：沒什麼新遊戲，___。', blanks: [{ index: 0, acceptedAnswers: ['玩來玩去都是舊的那幾個，膩了。'] }], targetPattern: 'L7-G6' }
      ]
    },
    {
      id: 'L7-G7', lessonId: 'L7', order: 7, pattern: '不再…了',
      functionVi: '不再…了 diễn tả việc từ bỏ một thói quen, hành vi hoặc niềm tin cũ. 不再 đặt trước động từ/tính từ, câu luôn kết thúc bằng 了 để nhấn mạnh sự thay đổi trạng thái.',
      functionEn: "The use of this structure indicates that the subject abandons an old routine, habit or belief.",
      examples: [
        { traditional: '他覺得自己長大了，可以獨立了，就不再接受父母的幫助了。', simplified: '他觉得自己长大了，可以独立了，就不再接受父母的帮助了。', english: "He feels that he has grown up and can be independent, so he doesn't accept his parents' help anymore.", vietnamese: 'Anh ấy cảm thấy mình đã lớn, có thể tự lập, nên không nhận sự giúp đỡ của cha mẹ nữa.' },
        { traditional: '我已經跟我男朋友分手了，我們不再見面了。', simplified: '我已经跟我男朋友分手了，我们不再见面了。', english: 'I have broken up with my boyfriend. We no longer see each other.', vietnamese: 'Mình đã chia tay với bạn trai rồi, bọn mình không gặp nhau nữa.' },
        { traditional: '那家店的東西品質不是很好，而且價錢很貴，我不再去了。', simplified: '那家店的东西品质不是很好，而且价钱很贵，我不再去了。', english: 'The quality of the products in that store isn\'t all that good and the prices are expensive. I no longer go there.', vietnamese: 'Chất lượng đồ ở tiệm đó không tốt lắm, giá lại đắt, mình không đến đó nữa.' },
        { traditional: '漫畫不再吸引我了。現在我喜歡看談歷史的書。', simplified: '漫画不再吸引我了。现在我喜欢看谈历史的书。', english: 'Comics no longer have the draw on me than they used to. I now like to read books on history.', vietnamese: 'Truyện tranh không còn hấp dẫn mình nữa. Bây giờ mình thích đọc sách về lịch sử.' },
        { traditional: '他現在越來越喜歡狗了，覺得養狗很快樂，不再是負擔了。', simplified: '他现在越来越喜欢狗了，觉得养狗很快乐，不再是负担了。', english: 'He likes dogs more and more. He feels that raising dogs is a joy and no longer a burden.', vietnamese: 'Anh ấy bây giờ ngày càng thích chó, thấy nuôi chó rất vui, không còn là gánh nặng nữa.' }
      ],
      usageNotesVi: '不再…了 thường dùng để nhấn mạnh sự thay đổi so với trước đây: chủ thể đã từng V, nhưng từ nay (hoặc từ một mốc nào đó) không còn V nữa. Có thể kết hợp với 從…以後 hoặc 自從…以來 để nêu rõ mốc thời gian thay đổi.',
      exercises: [
        { id: 'L7-G7-EX1', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：他在公司裡還受老闆重視嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['他已經不再受老闆重視了，因為最近常常遲到。'] }], targetPattern: 'L7-G7' },
        { id: 'L7-G7-EX2', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：在你的國家幾歲的孩子可以獨立不靠父母？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['在我的國家，孩子大概十八歲以後就不再靠父母了。'] }], targetPattern: 'L7-G7' },
        { id: 'L7-G7-EX3', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：以前教養孩子只是媽媽的責任，現在還一樣嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['不一樣了，現在教養孩子不再只是媽媽的責任，爸爸也要一起負擔。'] }], targetPattern: 'L7-G7' },
        { id: 'L7-G7-EX4', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：美美大學時代是學校的風雲人物，念研究所的時候還是嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['不是了，念研究所以後，她不再是風雲人物了，大家都忙著做研究。'] }], targetPattern: 'L7-G7' },
        { id: 'L7-G7-EX5', lessonId: 'L7', section: 'textbook-practice', type: 'fill-blank', prompt: 'A：這家公司的產品出問題以後，大家還信任他們嗎？', textWithBlanks: 'B：___。', blanks: [{ index: 0, acceptedAnswers: ['出問題以後，大家不再信任他們了，很多人都不買他們的產品了。'] }], targetPattern: 'L7-G7' }
      ]
    }
  ],
  workbookExercises: [
    {
      id: 'L7-WB-pairs-1', lessonId: 'L7', section: 'pairs', type: 'matching',
      prompt: 'Ghép động từ với danh từ thường đi cùng (collocation).',
      pairs: [
        { left: '組成', right: '樂團 (thành lập ban nhạc)' },
        { left: '建立', right: '關係 (xây dựng mối quan hệ)' },
        { left: '享受', right: '美食 (hưởng thụ ẩm thực)' },
        { left: '減輕', right: '負擔 (giảm bớt gánh nặng)' },
        { left: '生', right: '孩子 (sinh con)' },
        { left: '改', right: '作業 (chấm bài)' }
      ]
    },

    {
      id: 'L7-WB-fw-1', lessonId: 'L7', section: 'fill-write', type: 'fill-blank',
      textWithBlanks: '王爺爺七十多歲了。他太太最近因為生病___(guòshì)了。兒子、女兒都有自己的___(jiātíng)，沒辦法回老家去照顧他。他們一直要王爺爺搬來台北一起住，可是王爺爺不喜歡住在台北。王爺爺的朋友認為他應該再找個___(bàn)。有人陪他，孩子比較放心。王爺爺___(rěn bú zhù)告訴他們：不要替我___(ānpái)生活，我誰也不___(kào)。大家不用擔心，我會過得很好的。',
      blanks: [
        { index: 0, acceptedAnswers: ['過世'] },
        { index: 1, acceptedAnswers: ['家庭'] },
        { index: 2, acceptedAnswers: ['伴'] },
        { index: 3, acceptedAnswers: ['忍不住'] },
        { index: 4, acceptedAnswers: ['安排'] },
        { index: 5, acceptedAnswers: ['靠'] }
      ]
    },

    {
      id: 'L7-WB-fb-1', lessonId: 'L7', section: 'fill-bank', type: 'fill-blank',
      prompt: 'Điền từ thích hợp vào đoạn văn (có từ thừa: 道德、孤單、接受).',
      wordBank: ['道德', '接受', '領養', '當成', '真正', '孤單', '親', '教養'],
      textWithBlanks: '阿智是個快樂的孩子。有一天阿智發現自己是李家1.___的孩子。他很難過——生他的父母為什麼不要他？後來他想爸媽對他真好，不但讓他念私立小學，而且只要他有興趣的事，都送他去學，也常帶他拜訪親戚、參觀博物館，把他2.___成一個大家都喜歡的孩子。爸媽把他3.___自己生的孩子，而且關係也比一般父子、母子還4.___。爸媽才是5.___愛他的人。想清楚以後，就不再難過了。',
      blanks: [
        { index: 1, acceptedAnswers: ['領養'] },
        { index: 2, acceptedAnswers: ['教養'] },
        { index: 3, acceptedAnswers: ['當成'] },
        { index: 4, acceptedAnswers: ['親'] },
        { index: 5, acceptedAnswers: ['真正'] }
      ]
    },

    {
      id: 'L7-WB-read-a1', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '王太太：我一直想去美國留學，可是孩子還小，沒辦法帶他一起去。我真捨不得把他留在台灣跟奶奶一起住。還是單身好啊！沒有負擔。\n林美月：就算單身，也有很多問題。你就快決定吧。',
      question: '林美月的意思是：',
      options: [{ id: 'a', text: '王太太算是單身，所以有很多問題。' }, { id: 'b', text: '單身比較好，什麼問題都沒有。' }, { id: 'c', text: '單身不一定比較好。' }],
      correctOptionId: 'c',
      explanationVi: '"就算單身，也有很多問題" 是用來反駁"單身沒有負擔、比較好"的說法，暗示單身不一定比較好。'
    },
    {
      id: 'L7-WB-read-a2', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '小張：我媽幾乎每天問我什麼時候成家，可是我很享受單身生活，不想這麼早有負擔。\n小美：我也一樣。而且我交過幾個男朋友，選來選去找不到一個理想的。',
      question: '小美的意思是：',
      options: [{ id: 'a', text: '她想早一點結婚。' }, { id: 'b', text: '她找不到理想的男朋友，寧可享受單身生活。' }, { id: 'c', text: '她去了很多地方，都找不到男朋友。' }],
      correctOptionId: 'b',
      explanationVi: '"選來選去找不到一個理想的" 加上前面小張說的"享受單身生活"，可知小美也是找不到理想對象，寧可維持單身。'
    },
    {
      id: 'L7-WB-read-a3', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗麗：小陳在學校不但成績好，棒球也打得好，是學校裡的風雲人物。可是，怎麼沒什麼朋友？總是孤孤單單的一個人。\n小張：可能是因為個性的關係，不會建立跟人的關係。',
      question: '根據麗麗跟小張的對話，下面哪一個對？',
      options: [{ id: 'a', text: '小陳總是孤孤單單的，是因為他是學校裡的風雲人物。' }, { id: 'b', text: '小陳不會建立跟人的關係，所以沒有朋友。' }, { id: 'c', text: '小陳的個性讓他成績好，棒球也打得好。' }],
      correctOptionId: 'b',
      explanationVi: '小張說"可能是因為個性的關係，不會建立跟人的關係"，直接指出小陳沒朋友的原因。'
    },

    {
      id: 'L7-WB-read-b1', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '麗雅的家庭是個完整的家庭。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'false',
      explanationVi: '"麗雅從小在單親家庭長大"，是單親家庭，不是（傳統定義的）完整家庭。'
    },
    {
      id: 'L7-WB-read-b2', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '爸爸、媽媽意見不合，讓她的個性變得很奇怪。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'false',
      explanationVi: '文章說她"沒有受到爸爸、媽媽意見不合的影響"，而且個性"快樂、活潑"，不是奇怪。'
    },
    {
      id: 'L7-WB-read-b3', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '麗雅活潑快樂是受到父親的影響。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'false',
      explanationVi: '文章說"麗雅的爸爸從來沒關心過她"，她活潑快樂跟她從小接受很多人的幫助有關，不是父親的影響。'
    },
    {
      id: 'L7-WB-read-b4', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '她媽媽賺錢不容易。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'true',
      explanationVi: '"只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作"，可知賺錢很不容易。'
    },
    {
      id: 'L7-WB-read-b5', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '麗雅的老師利用社會資源幫助她。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'true',
      explanationVi: '"麗雅的老師知道了，上網找了一些資源來幫助她們".'
    },
    {
      id: 'L7-WB-read-b6', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '麗雅從小在單親家庭長大，可是沒有受到爸爸、媽媽意見不合的影響；她快樂、活潑，喜歡幫助別人。她有這樣的個性，可能跟她從小接受過很多人的幫助有關係。她媽媽只有高中畢業，找不到好工作，為了賺錢養她，一個人要做兩、三份工作。有一次媽媽生病了躺在床上起不來，不能工作，也沒有收入。還好麗雅的老師知道了，上網找了一些資源來幫助她們。這件事讓她知道社會很溫馨。雖然麗雅的爸爸從來沒關心過她，可是有這麼多人愛她，她不再抱怨了。以後她有能力，也要幫助別人。',
      question: '大家熱心幫忙，讓麗雅更生父親的氣。',
      options: [{ id: 'true', text: 'Đúng (○)' }, { id: 'false', text: 'Sai (✕)' }],
      correctOptionId: 'false',
      explanationVi: '文章說"有這麼多人愛她，她不再抱怨了"，是不再抱怨，不是更生氣。'
    },

    {
      id: 'L7-WB-read-c1', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '【交友廣告】姓名：張德華　生日：1984年　星座：金牛座　血型：B　職業：百萬年薪超級推銷員　希望對方條件：身高160~170、體重48~60、長髮、大眼睛、喜愛小動物。有以上條件的18-25歲未婚小姐請跟我聯絡。電話：0918-753-321',
      question: '這是什麼樣的廣告？什麼樣的人會對這個廣告有興趣？',
      options: [{ id: 'a', text: '徵婚（交友）廣告，年輕未婚、喜歡小動物的女性會有興趣。' }, { id: 'b', text: '徵才（找工作）廣告，想找推銷員工作的人會有興趣。' }, { id: 'c', text: '寵物店廣告，想養狗的人會有興趣。' }],
      correctOptionId: 'a',
      explanationVi: '內容列出對方條件（年齡、身高、體重、外貌、喜好）並請未婚小姐聯絡，是交友徵婚廣告。'
    },
    {
      id: 'L7-WB-read-c2', lessonId: 'L7', section: 'reading', type: 'multiple-choice',
      prompt: '張德華希望對方條件：身高160~170、體重48~60、18-25歲、未婚。\nA：21歲，身高172，體重55。\nB：33歲，身高160，體重65。\nC：22歲，身高165，體重50。',
      question: '誰比較適合張先生開出的條件？',
      options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'C' }],
      correctOptionId: 'c',
      explanationVi: 'A身高172超過170的範圍；B的33歲超過25歲，體重65也超過60；只有C（22歲、身高165、體重50）完全符合張先生開出的條件。'
    },

    { id: 'L7-WB-dc-1', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G5', turns: [{ speaker: 'A', text: '既然到了墾丁，就去玩玩水上活動吧。怎麼一個人坐在海邊？', isBlank: false }, { speaker: 'B', text: '（一來…，二來…）', isBlank: true }], sampleAnswer: '一來我不太會游泳，二來我比較喜歡安靜地看海，所以就自己坐在這裡。' },
    { id: 'L7-WB-dc-2', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G2', turns: [{ speaker: 'A', text: '這裡的牛肉湯跟鹹粥都好大一碗，我們每種點一碗，兩個人一起吃好不好？', isBlank: false }, { speaker: 'B', text: '我不習慣這樣，（各V各的）', isBlank: true }], sampleAnswer: '我不習慣這樣，我們還是各點各的吧。' },
    { id: 'L7-WB-dc-3', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G3', turns: [{ speaker: 'A', text: '聽說這個網站連最新的智慧型手機都打八折，要不要買一支？', isBlank: false }, { speaker: 'B', text: '不可能吧。不過（就算…也…）', isBlank: true }], sampleAnswer: '不可能吧。不過就算是真的打八折，我也不會買，因為我現在的手機還很新。' },
    { id: 'L7-WB-dc-4', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G6', turns: [{ speaker: 'A', text: '那個小孩子怎麼跌倒了？他不是跟大家玩得很高興嗎？', isBlank: false }, { speaker: 'B', text: '（V來V去）', isBlank: true }], sampleAnswer: '他跑來跑去，一不小心就跌倒了。' },
    { id: 'L7-WB-dc-5', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G1', turns: [{ speaker: 'A', text: '聽說小美把每個月打工賺的錢都花光了，有時候還跟同學借錢。', isBlank: false }, { speaker: 'B', text: '（亂V）', isBlank: true }], sampleAnswer: '她一定是亂花錢，才會每個月都花光還要借錢。' },
    { id: 'L7-WB-dc-6', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G4', turns: [{ speaker: 'A', text: '你怎麼突然決定搬出去自己住？', isBlank: false }, { speaker: 'B', text: '（因為 NP，S…）', isBlank: true }], sampleAnswer: '因為工作的關係，我需要住得離公司近一點，才決定搬出去的。' },
    { id: 'L7-WB-dc-7', lessonId: 'L7', section: 'dialogue', type: 'dialogue-completion', requiredPattern: 'L7-G7', turns: [{ speaker: 'A', text: '你還會常常去那家寵物店買東西嗎？', isBlank: false }, { speaker: 'B', text: '（不再…了）', isBlank: true }], sampleAnswer: '不會了，自從上次服務態度不好以後，我就不再去那家店了。' },

    {
      id: 'L7-WB-comp-1', lessonId: 'L7', section: 'composition', type: 'composition',
      topicVi: '你認為哪一種家庭的組成方式最理想？單身？同居？還是結婚？（要不要生孩子？可以跟先生或是太太的父母住在一起嗎？）為什麼？',
      requiredWords: ['L7-012', 'L7-020', 'L7-022', 'L7-037', 'L7-048', 'L7-051', 'L7-054', 'L7-059', 'L7-062', 'L7-064', 'L7-066', 'L7-071'],
      requiredPatterns: ['L7-G1', 'L7-G2', 'L7-G3', 'L7-G4', 'L7-G5', 'L7-G6', 'L7-G7'],
      minLength: 200, maxLength: 250
    }
  ]
}
