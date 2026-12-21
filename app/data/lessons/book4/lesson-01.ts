import type { Lesson, DialogueLine } from '../../../../types/lesson'
import type { VocabItem, WordClass } from '../../../../types/vocab'
import type { FillBlankExercise } from '../../../../types/exercise'

const L = 'B4-L1'

function line(speaker: string, traditional: string, simplified: string, pinyin: string, vietnamese: string): DialogueLine {
  return { speaker, traditional, simplified, pinyin, vietnamese }
}

function word(
  n: number,
  group: 'vocab1' | 'vocab2',
  order: number,
  traditional: string,
  simplified: string,
  pinyin: string,
  wordClass: WordClass[],
  meaningVi: string,
  meaningEn: string,
  ...examples: { traditional: string; simplified: string; vietnamese: string }[]
): VocabItem {
  return {
    id: `${L}-${String(n).padStart(3, '0')}`,
    lessonId: L,
    order,
    group,
    traditional,
    simplified,
    pinyin,
    wordClass,
    meaningVi,
    meaningEn,
    examples
  }
}

/** Bài luyện điền chỗ trống đi kèm điểm ngữ pháp (練習). Đáp án chỉ là đáp án mẫu, câu trả lời mở. */
function ex(
  gid: string,
  i: number,
  prompt: string,
  textWithBlanks: string,
  answers: string[]
): FillBlankExercise {
  return {
    id: `${gid}-EX${i}`,
    lessonId: L,
    section: 'textbook-practice',
    type: 'fill-blank',
    prompt,
    textWithBlanks,
    blanks: [{ index: 0, acceptedAnswers: answers }],
    targetPattern: gid
  }
}

export const lessonB4L1: Lesson = {
  id: L,
  book: 'B4',
  number: 1,
  titleTraditional: '十七歲還是二十五歲？',
  titleSimplified: '十七岁还是二十五岁？',
  titlePinyin: 'Shíqī suì háishì èrshíwǔ suì?',
  titleVi: 'Mười bảy tuổi hay hai mươi lăm tuổi?',
  status: 'available',

  dialogues: [
    [
      line('阿建', '小玲，第一次看到妳。妳是學生還是上班族？', '小玲，第一次看到你。你是学生还是上班族？', 'Xiǎolíng, dì yī cì kàndào nǐ. Nǐ shì xuésheng háishi shàngbānzú?', 'Tiểu Linh, lần đầu gặp bạn. Bạn là học sinh hay dân văn phòng?'),
      line('小玲', '我是上班族，剛下班回到家。', '我是上班族，刚下班回到家。', 'Wǒ shì shàngbānzú, gāng xiàbān huídào jiā.', 'Mình là dân văn phòng, vừa tan làm về đến nhà.'),
      line('阿建', '剛到家？這麼晚？真辛苦！', '刚到家？这么晚？真辛苦！', 'Gāng dào jiā? Zhème wǎn? Zhēn xīnkǔ!', 'Mới về đến nhà? Muộn thế sao? Vất vả quá!'),
      line('小玲', '不晚啊，現在才八點半而已。平常我都九點多才下班，有時候甚至工作到十點多。而且我自己一個人住，與其回到冷清的家，不如留在辦公室，還有同事陪我吃飯。', '不晚啊，现在才八点半而已。平常我都九点多才下班，有时候甚至工作到十点多。而且我自己一个人住，与其回到冷清的家，不如留在办公室，还有同事陪我吃饭。', 'Bù wǎn a, xiànzài cái bā diǎn bàn éryǐ. Píngcháng wǒ dōu jiǔ diǎn duō cái xiàbān, yǒu shíhòu shènzhì gōngzuò dào shí diǎn duō. Érqiě wǒ zìjǐ yí ge rén zhù, yǔqí huídào lěngqīng de jiā, bùrú liú zài bàngōngshì, hái yǒu tóngshì péi wǒ chīfàn.', 'Đâu có muộn, bây giờ mới tám rưỡi thôi mà. Bình thường mình hơn chín giờ mới tan làm, có khi thậm chí làm đến hơn mười giờ. Hơn nữa mình sống một mình, thay vì về căn nhà vắng vẻ, thà ở lại văn phòng còn có đồng nghiệp ăn cơm cùng.'),
      line('阿建', '妳幾歲？單身嗎？沒跟家人住在一起嗎？', '你几岁？单身吗？没跟家人住在一起吗？', 'Nǐ jǐ suì? Dānshēn ma? Méi gēn jiārén zhù zài yìqǐ ma?', 'Bạn bao nhiêu tuổi? Độc thân à? Không sống cùng gia đình sao?'),
      line('小玲', '二十五歲，單身。家在台南，大學畢業後來台北工作，自己在外面租房子。你呢？', '二十五岁，单身。家在台南，大学毕业后来台北工作，自己在外面租房子。你呢？', 'Èrshíwǔ suì, dānshēn. Jiā zài Táinán, dàxué bìyè hòu lái Táiběi gōngzuò, zìjǐ zài wàimiàn zū fángzi. Nǐ ne?', 'Hai mươi lăm tuổi, độc thân. Nhà mình ở Đài Nam, sau khi tốt nghiệp đại học mình lên Đài Bắc làm việc, tự thuê nhà ở ngoài. Còn bạn?'),
      line('阿建', '我也單身，三十二歲。', '我也单身，三十二岁。', 'Wǒ yě dānshēn, sānshí’èr suì.', 'Mình cũng độc thân, ba mươi hai tuổi.'),
      line('小玲', '在哪裡高就？', '在哪里高就？', 'Zài nǎlǐ gāojiù?', 'Bạn đang làm việc ở đâu vậy?'),
      line('阿建', '我在建設公司上班，是業務經理。部門裡有二十幾個人。', '我在建设公司上班，是业务经理。部门里有二十几个人。', 'Wǒ zài jiànshè gōngsī shàngbān, shì yèwù jīnglǐ. Bùmén lǐ yǒu èrshí jǐ ge rén.', 'Mình làm ở công ty xây dựng, là giám đốc kinh doanh. Trong phòng có hơn hai mươi người.'),
      line('小玲', '你才三十二歲就已經是業務經理了，真厲害！你的工作能力一定很強。', '你才三十二岁就已经是业务经理了，真厉害！你的工作能力一定很强。', 'Nǐ cái sānshí’èr suì jiù yǐjīng shì yèwù jīnglǐ le, zhēn lìhài! Nǐ de gōngzuò nénglì yídìng hěn qiáng.', 'Bạn mới ba mươi hai tuổi đã là giám đốc kinh doanh rồi, giỏi thật! Năng lực làm việc của bạn chắc chắn rất mạnh.'),
      line('阿建', '還可以。妳在哪裡工作呢？', '还可以。你在哪里工作呢？', 'Hái kěyǐ. Nǐ zài nǎlǐ gōngzuò ne?', 'Cũng tạm. Còn bạn làm việc ở đâu?'),
      line('小玲', '我在一家室內設計公司工作，畢業才兩年，經驗還不夠，所以工作常常做不完，得常加班。', '我在一家室内设计公司工作，毕业才两年，经验还不够，所以工作常常做不完，得常加班。', 'Wǒ zài yì jiā shìnèi shèjì gōngsī gōngzuò, bìyè cái liǎng nián, jīngyàn hái bú gòu, suǒyǐ gōngzuò chángcháng zuòbùwán, děi cháng jiābān.', 'Mình làm ở một công ty thiết kế nội thất, mới tốt nghiệp hai năm, kinh nghiệm còn chưa đủ nên công việc thường làm không xuể, phải tăng ca thường xuyên.'),
      line('阿建', '妳的興趣是什麼？有空的時候做些什麼？', '你的兴趣是什么？有空的时候做些什么？', 'Nǐ de xìngqù shì shénme? Yǒu kòng de shíhòu zuò xiē shénme?', 'Sở thích của bạn là gì? Lúc rảnh bạn làm gì?'),
      line('小玲', '看書、看電影、吃美食。', '看书、看电影、吃美食。', 'Kàn shū, kàn diànyǐng, chī měishí.', 'Đọc sách, xem phim, ăn đồ ngon.'),
      line('阿建', '妳愛看哪類電影？', '你爱看哪类电影？', 'Nǐ ài kàn nǎ lèi diànyǐng?', 'Bạn thích xem thể loại phim nào?'),
      line('小玲', '我最愛看恐怖片。', '我最爱看恐怖片。', 'Wǒ zuì ài kàn kǒngbùpiàn.', 'Mình thích xem phim kinh dị nhất.'),
      line('阿建', '恐怖片！妳敢看恐怖片！我以為女生都只喜歡看浪漫的愛情片。好多女生都因為覺得恐怖片太可怕而被嚇哭了。', '恐怖片！你敢看恐怖片！我以为女生都只喜欢看浪漫的爱情片。好多女生都因为觉得恐怖片太可怕而被吓哭了。', 'Kǒngbùpiàn! Nǐ gǎn kàn kǒngbùpiàn! Wǒ yǐwéi nǚshēng dōu zhǐ xǐhuān kàn làngmàn de àiqíngpiàn. Hǎo duō nǚshēng dōu yīnwèi juéde kǒngbùpiàn tài kěpà ér bèi xià kū le.', 'Phim kinh dị! Bạn dám xem phim kinh dị! Mình cứ tưởng con gái chỉ thích xem phim tình cảm lãng mạn. Rất nhiều bạn nữ thấy phim kinh dị đáng sợ quá nên bị dọa phát khóc.'),
      line('小玲', '並不是所有的女生都喜歡看愛情片，我就不喜歡，愛情片無聊死了！剛開始看恐怖片的時候，我也怕得不得了，但是看著看著就上癮了。現在覺得很刺激呢！', '并不是所有的女生都喜欢看爱情片，我就不喜欢，爱情片无聊死了！刚开始看恐怖片的时候，我也怕得不得了，但是看着看着就上瘾了。现在觉得很刺激呢！', 'Bìng bú shì suǒyǒu de nǚshēng dōu xǐhuān kàn àiqíngpiàn, wǒ jiù bù xǐhuān, àiqíngpiàn wúliáo sǐ le! Gāng kāishǐ kàn kǒngbùpiàn de shíhòu, wǒ yě pà de bùdéliǎo, dànshì kànzhe kànzhe jiù shàngyǐn le. Xiànzài juéde hěn cìjī ne!', 'Không phải con gái nào cũng thích xem phim tình cảm, mình thì không thích, phim tình cảm chán chết đi được! Lúc mới bắt đầu xem phim kinh dị mình cũng sợ chết khiếp, nhưng xem mãi rồi nghiện. Bây giờ thấy rất kích thích đấy!'),
      line('阿建', '別說女生，就是男生也有很多不敢看恐怖片的。', '别说女生，就是男生也有很多不敢看恐怖片的。', 'Bié shuō nǚshēng, jiùshì nánshēng yě yǒu hěn duō bù gǎn kàn kǒngbùpiàn de.', 'Đừng nói con gái, ngay cả con trai cũng có nhiều người không dám xem phim kinh dị.'),
      line('小玲', '不敢看恐怖片的男生簡直不是男生！膽子比我還小！', '不敢看恐怖片的男生简直不是男生！胆子比我还小！', 'Bù gǎn kàn kǒngbùpiàn de nánshēng jiǎnzhí bú shì nánshēng! Dǎnzi bǐ wǒ hái xiǎo!', 'Con trai không dám xem phim kinh dị đúng là không ra con trai! Gan còn nhỏ hơn cả mình!'),
      line('阿建', '好啦！好啦！別這麼激動，下次我們一起去找部恐怖片看吧！', '好啦！好啦！别这么激动，下次我们一起去找部恐怖片看吧！', 'Hǎo la! Hǎo la! Bié zhème jīdòng, xiàcì wǒmen yìqǐ qù zhǎo bù kǒngbùpiàn kàn ba!', 'Được rồi! Được rồi! Đừng kích động thế, lần sau chúng mình cùng đi tìm một bộ phim kinh dị để xem nhé!'),
      line('小玲', '好啊！可是有的恐怖片是限制級的，我不能去電影院看。', '好啊！可是有的恐怖片是限制级的，我不能去电影院看。', 'Hǎo a! Kěshì yǒu de kǒngbùpiàn shì xiànzhìjí de, wǒ bù néng qù diànyǐngyuàn kàn.', 'Được chứ! Nhưng có những phim kinh dị bị giới hạn độ tuổi, mình không thể đến rạp xem.'),
      line('阿建', '為什麼？妳不是二十五歲嗎？', '为什么？你不是二十五岁吗？', 'Wèishénme? Nǐ bú shì èrshíwǔ suì ma?', 'Sao vậy? Chẳng phải bạn hai mươi lăm tuổi sao?'),
      line('小玲', '呃……', '呃……', 'È……', 'Ờ…… (ngượng ngùng)')
    ]
  ],

  shortReading: {
    traditional:
      '冷清的家，溫暖的網路\n\n十七歲的小玲是家裡的獨生女，目前在一所明星高中就讀。爸爸從事新聞媒體方面的工作，早出晚歸；媽媽的工作不至於那麼忙，但也常需要加班。因此，小玲放學後回到冷清的家，晚餐都是自己解決。雖然這樣，小玲並不寂寞，因為有許多網友陪伴她。每天小玲一打開電腦，進入聊天室，就有許多網友在線上聊著今天發生的大小事。有人聊著感情的問題，有人抱怨老闆太小氣……。網友們看見小玲上線了，都會熱情地跟她打招呼。在她心情不好時，大家往往會給她加油打氣、安慰她。在小玲心裡，這個聊天室裡住著很多沒見過面的兄弟姐妹。雖然她在學校裡也有好朋友，但在網路上好像更能放心大膽地聊。\n\n另外，玩線上遊戲也是小玲紓解壓力的方法，讀書讀累了，就玩一下，不但可以轉換心情，有的跟歷史有關的遊戲還可以讓小玲對歷史更了解呢。\n\n對小玲來說，網路的虛擬關係比現實生活中的關係簡單多了。在網路世界裡，所有的事情都可以得到安慰和支持，不會有心理負擔，即使做錯了，也不會有人責備；在現實生活中，家人的期待、學校裡的競爭都讓她喘不過氣來。躲進網路世界裡，比較自在。\n\n雖然小玲常常跟網友聊天，但是小玲只是聊著玩的。她知道網路交友有時候很危險，所以色情、暴力網站她都不會點進去；她也知道懂得保護自己，才不會掉進這種網路陷阱裡。',
    simplified:
      '冷清的家，温暖的网路\n\n十七岁的小玲是家里的独生女，目前在一所明星高中就读。爸爸从事新闻媒体方面的工作，早出晚归；妈妈的工作不至于那么忙，但也常需要加班。因此，小玲放学后回到冷清的家，晚餐都是自己解决。虽然这样，小玲并不寂寞，因为有许多网友陪伴她。每天小玲一打开电脑，进入聊天室，就有许多网友在线上聊着今天发生的大小事。有人聊着感情的问题，有人抱怨老板太小气……。网友们看见小玲上线了，都会热情地跟她打招呼。在她心情不好时，大家往往会给她加油打气、安慰她。在小玲心里，这个聊天室里住着很多没见过面的兄弟姐妹。虽然她在学校里也有好朋友，但在网路上好像更能放心大胆地聊。\n\n另外，玩线上游戏也是小玲纾解压力的方法，读书读累了，就玩一下，不但可以转换心情，有的跟历史有关的游戏还可以让小玲对历史更了解呢。\n\n对小玲来说，网路的虚拟关系比现实生活中的关系简单多了。在网路世界里，所有的事情都可以得到安慰和支持，不会有心理负担，即使做错了，也不会有人责备；在现实生活中，家人的期待、学校里的竞争都让她喘不过气来。躲进网路世界里，比较自在。\n\n虽然小玲常常跟网友聊天，但是小玲只是聊着玩的。她知道网路交友有时候很危险，所以色情、暴力网站她都不会点进去；她也知道懂得保护自己，才不会掉进这种网路陷阱里。',
    vietnamese:
      'Ngôi nhà vắng vẻ, mạng internet ấm áp\n\nTiểu Linh mười bảy tuổi là con một trong nhà, hiện đang học tại một trường cấp ba danh tiếng. Bố làm công việc trong lĩnh vực truyền thông báo chí, đi sớm về khuya; công việc của mẹ không đến mức bận như vậy, nhưng cũng thường phải tăng ca. Vì thế, sau giờ học Tiểu Linh về căn nhà vắng vẻ, bữa tối đều tự lo. Tuy vậy, Tiểu Linh không hề cô đơn, vì có rất nhiều bạn trên mạng bầu bạn với cô. Mỗi ngày, Tiểu Linh vừa mở máy tính, vào phòng chat là đã có nhiều bạn mạng trực tuyến trò chuyện về đủ chuyện lớn nhỏ xảy ra trong ngày. Có người nói về chuyện tình cảm, có người than phiền ông chủ keo kiệt…… Các bạn mạng thấy Tiểu Linh online đều nhiệt tình chào cô. Những lúc tâm trạng cô không tốt, mọi người thường cổ vũ, an ủi cô. Trong lòng Tiểu Linh, phòng chat này có rất nhiều anh chị em chưa từng gặp mặt. Tuy ở trường cô cũng có bạn tốt, nhưng trên mạng dường như cô có thể yên tâm, mạnh dạn trò chuyện hơn.\n\nNgoài ra, chơi game online cũng là cách Tiểu Linh giải tỏa áp lực: học mệt thì chơi một lúc, không những đổi được tâm trạng, có những trò chơi liên quan đến lịch sử còn giúp Tiểu Linh hiểu lịch sử hơn nữa.\n\nVới Tiểu Linh, mối quan hệ ảo trên mạng đơn giản hơn nhiều so với các mối quan hệ ngoài đời thực. Trong thế giới mạng, mọi chuyện đều nhận được sự an ủi và ủng hộ, không có gánh nặng tâm lý, dù làm sai cũng không ai trách mắng; còn ngoài đời, sự kỳ vọng của gia đình, sự cạnh tranh ở trường khiến cô không thở nổi. Trốn vào thế giới mạng, cô thấy thoải mái hơn.\n\nDù Tiểu Linh thường trò chuyện với bạn mạng, nhưng cô chỉ chat cho vui. Cô biết kết bạn qua mạng đôi khi rất nguy hiểm nên các trang web khiêu dâm, bạo lực cô không bao giờ bấm vào; cô cũng biết phải biết cách bảo vệ bản thân thì mới không rơi vào những cạm bẫy mạng như thế.'
  },

  phrases: [
    { group: 'vocab1', phraseTraditional: '建設公司', phraseSimplified: '建设公司', pinyin: 'jiànshè gōngsī', meaningVi: 'công ty xây dựng' },
    { group: 'vocab1', phraseTraditional: '業務經理', phraseSimplified: '业务经理', pinyin: 'yèwù jīnglǐ', meaningVi: 'giám đốc kinh doanh' },
    { group: 'vocab1', phraseTraditional: '室內設計', phraseSimplified: '室内设计', pinyin: 'shìnèi shèjì', meaningVi: 'thiết kế nội thất' },
    { group: 'vocab2', phraseTraditional: '明星高中', phraseSimplified: '明星高中', pinyin: 'míngxīng gāozhōng', meaningVi: 'trường cấp ba danh tiếng' },
    { group: 'vocab2', phraseTraditional: '早出晚歸', phraseSimplified: '早出晚归', pinyin: 'zǎo chū wǎn guī', meaningVi: 'đi sớm về khuya' },
    { group: 'vocab2', phraseTraditional: '打開', phraseSimplified: '打开', pinyin: 'dǎkāi', meaningVi: 'bật (máy), mở' },
    { group: 'vocab2', phraseTraditional: '喘不過氣', phraseSimplified: '喘不过气', pinyin: 'chuǎnbúguò qì', meaningVi: 'không thở nổi (bị áp lực nặng nề)' },
    { group: 'vocab2', phraseTraditional: '躲進', phraseSimplified: '躲进', pinyin: 'duǒjìn', meaningVi: 'trốn vào' },
    { group: 'vocab2', phraseTraditional: '掉進', phraseSimplified: '掉进', pinyin: 'diàojìn', meaningVi: 'rơi vào' }
  ],

  vocab: [
    // 生詞一（編號 3–23；1–2 是人名 小玲、阿建，不列入）
    word(1, 'vocab1', 1, '聊天室', '聊天室', 'liáotiānshì', ['N'], 'phòng chat', 'chatroom (室 -shì, room)', { traditional: '每天小玲一打開電腦，進入聊天室，就有許多網友在線上聊著今天發生的大小事。', simplified: '每天小玲一打开电脑，进入聊天室，就有许多网友在线上聊着今天发生的大小事。', vietnamese: 'Mỗi ngày Tiểu Linh vừa mở máy tính, vào phòng chat là đã có nhiều bạn mạng trực tuyến trò chuyện về chuyện lớn nhỏ trong ngày.' }, { traditional: '我晚上常常在聊天室裡跟朋友聊天。', simplified: '我晚上常常在聊天室里跟朋友聊天。', vietnamese: 'Buổi tối mình thường trò chuyện với bạn trong phòng chat.' }),
    word(2, 'vocab1', 2, '上班族', '上班族', 'shàngbānzú', ['N'], 'dân văn phòng, người đi làm', '(office) workers (族 -zú, group)', { traditional: '妳是學生還是上班族？', simplified: '你是学生还是上班族？', vietnamese: 'Bạn là học sinh hay dân văn phòng?' }, { traditional: '上班族平常很忙，週末才有時間休息。', simplified: '上班族平常很忙，周末才有时间休息。', vietnamese: 'Dân văn phòng ngày thường rất bận, cuối tuần mới có thời gian nghỉ ngơi.' }),
    word(3, 'vocab1', 3, '與其', '与其', 'yǔqí', ['Conj'], 'thay vì, thà… còn hơn', 'rather than…', { traditional: '與其回到冷清的家，不如留在辦公室。', simplified: '与其回到冷清的家，不如留在办公室。', vietnamese: 'Thay vì về căn nhà vắng vẻ, thà ở lại văn phòng.' }, { traditional: '與其在家看電視，不如出去運動。', simplified: '与其在家看电视，不如出去运动。', vietnamese: 'Thay vì ở nhà xem tivi, thà ra ngoài vận động.' }),
    word(4, 'vocab1', 4, '冷清', '冷清', 'lěngqīng', ['Vs'], 'vắng vẻ, hiu quạnh', 'deserted, empty', { traditional: '小玲放學後回到冷清的家，晚餐都是自己解決。', simplified: '小玲放学后回到冷清的家，晚餐都是自己解决。', vietnamese: 'Sau giờ học Tiểu Linh về căn nhà vắng vẻ, bữa tối đều tự lo.' }, { traditional: '過年的時候，街上很冷清。', simplified: '过年的时候，街上很冷清。', vietnamese: 'Dịp Tết, đường phố rất vắng vẻ.' }),
    word(5, 'vocab1', 5, '高就', '高就', 'gāojiù', ['Vi'], 'làm việc ở (cách hỏi lịch sự)', 'to work (honorific)', { traditional: '在哪裡高就？', simplified: '在哪里高就？', vietnamese: 'Bạn đang làm việc ở đâu vậy?' }, { traditional: '請問您在哪裡高就？', simplified: '请问您在哪里高就？', vietnamese: 'Xin hỏi ngài đang công tác ở đâu ạ?' }),
    word(6, 'vocab1', 6, '部門', '部门', 'bùmén', ['N'], 'bộ phận, phòng ban', 'department', { traditional: '部門裡有二十幾個人。', simplified: '部门里有二十几个人。', vietnamese: 'Trong phòng có hơn hai mươi người.' }, { traditional: '我們公司有業務部門和設計部門。', simplified: '我们公司有业务部门和设计部门。', vietnamese: 'Công ty chúng tôi có phòng kinh doanh và phòng thiết kế.' }),
    word(7, 'vocab1', 7, '厲害', '厉害', 'lìhài', ['Vs'], 'giỏi, ghê gớm', 'impressive, good, awesome', { traditional: '你才三十二歲就已經是業務經理了，真厲害！', simplified: '你才三十二岁就已经是业务经理了，真厉害！', vietnamese: 'Bạn mới ba mươi hai tuổi đã là giám đốc kinh doanh rồi, giỏi thật!' }, { traditional: '他會說五種語言，真厲害！', simplified: '他会说五种语言，真厉害！', vietnamese: 'Anh ấy nói được năm thứ tiếng, giỏi thật!' }),
    word(8, 'vocab1', 8, '加班', '加班', 'jiābān', ['V-sep'], 'tăng ca, làm thêm giờ', 'to work overtime', { traditional: '工作常常做不完，得常加班。', simplified: '工作常常做不完，得常加班。', vietnamese: 'Công việc thường làm không xuể, phải tăng ca thường xuyên.' }, { traditional: '這個星期我每天都要加班。', simplified: '这个星期我每天都要加班。', vietnamese: 'Tuần này ngày nào mình cũng phải tăng ca.' }),
    word(9, 'vocab1', 9, '類', '类', 'lèi', ['M'], 'loại, thể loại', 'kind, type', { traditional: '妳愛看哪類電影？', simplified: '你爱看哪类电影？', vietnamese: 'Bạn thích xem thể loại phim nào?' }, { traditional: '你喜歡哪一類的音樂？', simplified: '你喜欢哪一类的音乐？', vietnamese: 'Bạn thích thể loại âm nhạc nào?' }),
    word(10, 'vocab1', 10, '恐怖片', '恐怖片', 'kǒngbùpiàn', ['N'], 'phim kinh dị', 'horror movie (恐怖 kǒngbù, scary; 片 -piàn, film)', { traditional: '我最愛看恐怖片。', simplified: '我最爱看恐怖片。', vietnamese: 'Mình thích xem phim kinh dị nhất.' }, { traditional: '看完恐怖片以後，我晚上不敢一個人睡。', simplified: '看完恐怖片以后，我晚上不敢一个人睡。', vietnamese: 'Xem xong phim kinh dị, tối mình không dám ngủ một mình.' }),
    word(11, 'vocab1', 11, '愛情片', '爱情片', 'àiqíngpiàn', ['N'], 'phim tình cảm, phim lãng mạn', 'love story or romance movie (愛情 àiqíng, love)', { traditional: '並不是所有的女生都喜歡看愛情片。', simplified: '并不是所有的女生都喜欢看爱情片。', vietnamese: 'Không phải con gái nào cũng thích xem phim tình cảm.' }, { traditional: '這部愛情片的故事很感人。', simplified: '这部爱情片的故事很感人。', vietnamese: 'Câu chuyện của bộ phim tình cảm này rất cảm động.' }),
    word(12, 'vocab1', 12, '嚇', '吓', 'xià', ['Vp'], 'sợ, bị dọa', 'to be scared', { traditional: '好多女生都因為覺得恐怖片太可怕而被嚇哭了。', simplified: '好多女生都因为觉得恐怖片太可怕而被吓哭了。', vietnamese: 'Rất nhiều bạn nữ thấy phim kinh dị đáng sợ quá nên bị dọa phát khóc.' }, { traditional: '突然有人拍我的肩膀，我嚇了一跳。', simplified: '突然有人拍我的肩膀，我吓了一跳。', vietnamese: 'Đột nhiên có người vỗ vai, mình giật nảy mình.' }),
    word(13, 'vocab1', 13, '哭', '哭', 'kū', ['V'], 'khóc', 'to cry', { traditional: '她看電影的時候哭了。', simplified: '她看电影的时候哭了。', vietnamese: 'Cô ấy đã khóc khi xem phim.' }, { traditional: '小孩子一跌倒就哭了起來。', simplified: '小孩子一跌倒就哭了起来。', vietnamese: 'Đứa bé vừa ngã đã khóc òa lên.' }),
    word(14, 'vocab1', 14, '上癮', '上瘾', 'shàngyǐn', ['Vp'], 'nghiện, ghiền', 'to get hooked on, addicted', { traditional: '看著看著就上癮了。', simplified: '看着看着就上瘾了。', vietnamese: 'Xem mãi rồi nghiện.' }, { traditional: '他對玩線上遊戲上了癮。', simplified: '他对玩线上游戏上了瘾。', vietnamese: 'Anh ấy nghiện chơi game online.' }),
    word(15, 'vocab1', 15, '刺激', '刺激', 'cìjī', ['Vs'], 'kích thích, gay cấn', 'stimulating', { traditional: '現在覺得很刺激呢！', simplified: '现在觉得很刺激呢！', vietnamese: 'Bây giờ thấy rất kích thích đấy!' }, { traditional: '坐雲霄飛車真刺激！', simplified: '坐云霄飞车真刺激！', vietnamese: 'Đi tàu lượn siêu tốc thật kích thích!' }),
    word(16, 'vocab1', 16, '簡直', '简直', 'jiǎnzhí', ['Adv'], 'quả thực, đúng là (nói quá)', 'simply, really', { traditional: '不敢看恐怖片的男生簡直不是男生！', simplified: '不敢看恐怖片的男生简直不是男生！', vietnamese: 'Con trai không dám xem phim kinh dị đúng là không ra con trai!' }, { traditional: '這裡的東西簡直太便宜了！', simplified: '这里的东西简直太便宜了！', vietnamese: 'Đồ ở đây đúng là rẻ quá thể!' }),
    word(17, 'vocab1', 17, '膽子', '胆子', 'dǎnzi', ['N'], 'gan, lá gan, sự can đảm', 'guts, courage', { traditional: '膽子比我還小！', simplified: '胆子比我还小！', vietnamese: 'Gan còn nhỏ hơn cả mình!' }, { traditional: '他膽子很大，一個人去爬山。', simplified: '他胆子很大，一个人去爬山。', vietnamese: 'Anh ấy rất gan dạ, một mình đi leo núi.' }),
    word(18, 'vocab1', 18, '部', '部', 'bù', ['M'], 'bộ (lượng từ cho phim)', 'measure word for movies', { traditional: '下次我們一起去找部恐怖片看吧！', simplified: '下次我们一起去找部恐怖片看吧！', vietnamese: 'Lần sau chúng mình cùng đi tìm một bộ phim kinh dị để xem nhé!' }, { traditional: '昨天我看了一部很有意思的電影。', simplified: '昨天我看了一部很有意思的电影。', vietnamese: 'Hôm qua mình xem một bộ phim rất thú vị.' }),
    word(19, 'vocab1', 19, '限制級', '限制级', 'xiànzhìjí', ['N'], 'phim giới hạn độ tuổi (cấm trẻ em)', 'restricted (viewing for movies) (限制 xiànzhì, restricted; 級 -jí, level)', { traditional: '有的恐怖片是限制級的，我不能去電影院看。', simplified: '有的恐怖片是限制级的，我不能去电影院看。', vietnamese: 'Có những phim kinh dị bị giới hạn độ tuổi, mình không thể đến rạp xem.' }, { traditional: '限制級的電影十八歲以下不能看。', simplified: '限制级的电影十八岁以下不能看。', vietnamese: 'Phim giới hạn độ tuổi thì dưới mười tám tuổi không được xem.' }),
    word(20, 'vocab1', 20, '電影院', '电影院', 'diànyǐngyuàn', ['N'], 'rạp chiếu phim', 'cinema, movie theater', { traditional: '週末的電影院裡人很多。', simplified: '周末的电影院里人很多。', vietnamese: 'Cuối tuần rạp chiếu phim rất đông người.' }, { traditional: '我們約在電影院門口見面吧。', simplified: '我们约在电影院门口见面吧。', vietnamese: 'Chúng ta hẹn gặp nhau trước cửa rạp chiếu phim nhé.' }),
    word(21, 'vocab1', 21, '呃', '呃', 'è', ['Ptc'], 'ờ… (tiếng thốt ra khi ngượng)', 'uh, interjection indicating embarrassment', { traditional: '呃……我忘了他叫什麼名字。', simplified: '呃……我忘了他叫什么名字。', vietnamese: 'Ờ…… mình quên mất anh ấy tên gì.' }, { traditional: '呃，這個問題我得想一想。', simplified: '呃，这个问题我得想一想。', vietnamese: 'Ờ, câu hỏi này để mình suy nghĩ đã.' }),

    // 生詞二
    word(22, 'vocab2', 1, '溫暖', '温暖', 'wēnnuǎn', ['Vs'], 'ấm áp', 'warm', { traditional: '冬天喝一杯熱茶，心裡覺得很溫暖。', simplified: '冬天喝一杯热茶，心里觉得很温暖。', vietnamese: 'Mùa đông uống một tách trà nóng, trong lòng thấy rất ấm áp.' }, { traditional: '南部的天氣比北部溫暖。', simplified: '南部的天气比北部温暖。', vietnamese: 'Thời tiết miền Nam ấm áp hơn miền Bắc.' }),
    word(23, 'vocab2', 2, '目前', '目前', 'mùqián', ['Adv'], 'hiện nay, hiện tại', 'currently', { traditional: '十七歲的小玲目前在一所明星高中就讀。', simplified: '十七岁的小玲目前在一所明星高中就读。', vietnamese: 'Tiểu Linh mười bảy tuổi hiện đang học tại một trường cấp ba danh tiếng.' }, { traditional: '目前我還沒有決定要不要去。', simplified: '目前我还没有决定要不要去。', vietnamese: 'Hiện tại mình vẫn chưa quyết định có đi hay không.' }),
    word(24, 'vocab2', 3, '所', '所', 'suǒ', ['M'], 'lượng từ cho trường học', 'measure word for schools', { traditional: '我弟弟就讀的那所大學在台南。', simplified: '我弟弟就读的那所大学在台南。', vietnamese: 'Trường đại học mà em trai mình đang theo học nằm ở Đài Nam.' }, { traditional: '這所學校有一百年的歷史。', simplified: '这所学校有一百年的历史。', vietnamese: 'Ngôi trường này có lịch sử một trăm năm.' }),
    word(25, 'vocab2', 4, '就讀', '就读', 'jiùdú', ['Vi'], 'theo học, đang học (ở trường)', 'to be enrolled as a student', { traditional: '他目前就讀台灣大學。', simplified: '他目前就读台湾大学。', vietnamese: 'Hiện anh ấy đang theo học Đại học Đài Loan.' }, { traditional: '我妹妹在一所國中就讀。', simplified: '我妹妹在一所国中就读。', vietnamese: 'Em gái mình đang học ở một trường trung học cơ sở.' }),
    word(26, 'vocab2', 5, '不至於', '不至于', 'búzhìyú', ['Adv'], 'không đến mức, không đến nỗi', 'not so, not to that degree, not so much that', { traditional: '媽媽的工作不至於那麼忙，但也常需要加班。', simplified: '妈妈的工作不至于那么忙，但也常需要加班。', vietnamese: 'Công việc của mẹ không đến mức bận như vậy, nhưng cũng thường phải tăng ca.' }, { traditional: '他雖然很累，但還不至於生病。', simplified: '他虽然很累，但还不至于生病。', vietnamese: 'Anh ấy tuy rất mệt nhưng chưa đến mức bị bệnh.' }),
    word(27, 'vocab2', 6, '但', '但', 'dàn', ['Conj'], 'nhưng, tuy nhiên (trang trọng)', 'but, however (formal)', { traditional: '這件衣服很漂亮，但是太貴了。', simplified: '这件衣服很漂亮，但是太贵了。', vietnamese: 'Cái áo này rất đẹp nhưng đắt quá.' }, { traditional: '他很想去，但沒有時間。', simplified: '他很想去，但没有时间。', vietnamese: 'Anh ấy rất muốn đi nhưng không có thời gian.' }),
    word(28, 'vocab2', 7, '放學', '放学', 'fàngxué', ['Vp'], 'tan học', 'after school, when school lets out', { traditional: '放學後我常跟同學一起打球。', simplified: '放学后我常跟同学一起打球。', vietnamese: 'Sau giờ tan học mình thường chơi bóng cùng bạn.' }, { traditional: '孩子們放學回家了。', simplified: '孩子们放学回家了。', vietnamese: 'Bọn trẻ tan học về nhà rồi.' }),
    word(29, 'vocab2', 8, '後', '后', 'hòu', ['N'], 'sau, sau khi (trang trọng)', 'afterwards (formal)', { traditional: '吃飯後，我們一起去散步。', simplified: '吃饭后，我们一起去散步。', vietnamese: 'Sau khi ăn cơm, chúng ta cùng đi dạo.' }, { traditional: '畢業後，他想出國念書。', simplified: '毕业后，他想出国念书。', vietnamese: 'Sau khi tốt nghiệp, anh ấy muốn ra nước ngoài học.' }),
    word(30, 'vocab2', 9, '解決', '解决', 'jiějué', ['V'], 'giải quyết, lo liệu', 'to take care', { traditional: '這個問題很難解決。', simplified: '这个问题很难解决。', vietnamese: 'Vấn đề này rất khó giải quyết.' }, { traditional: '我常常在外面解決午餐。', simplified: '我常常在外面解决午餐。', vietnamese: 'Mình thường ăn trưa ở ngoài.' }),
    word(31, 'vocab2', 10, '寂寞', '寂寞', 'jímò', ['Vs'], 'cô đơn, quạnh quẽ', 'lonely', { traditional: '雖然這樣，小玲並不寂寞。', simplified: '虽然这样，小玲并不寂寞。', vietnamese: 'Tuy vậy, Tiểu Linh không hề cô đơn.' }, { traditional: '一個人住在國外，有時候會覺得寂寞。', simplified: '一个人住在国外，有时候会觉得寂寞。', vietnamese: 'Sống một mình ở nước ngoài, đôi khi cảm thấy cô đơn.' }),
    word(32, 'vocab2', 11, '網友', '网友', 'wǎngyǒu', ['N'], 'bạn mạng', 'online friends', { traditional: '我有一個住在日本的網友。', simplified: '我有一个住在日本的网友。', vietnamese: 'Mình có một người bạn mạng sống ở Nhật.' }, { traditional: '在網路上認識的網友不一定可以相信。', simplified: '在网路上认识的网友不一定可以相信。', vietnamese: 'Bạn mạng quen trên mạng chưa chắc đã đáng tin.' }),
    word(33, 'vocab2', 12, '陪伴', '陪伴', 'péibàn', ['V'], 'ở bên, bầu bạn', 'to keep somebody company', { traditional: '因為有許多網友陪伴她。', simplified: '因为有许多网友陪伴她。', vietnamese: 'Vì có rất nhiều bạn mạng bầu bạn với cô.' }, { traditional: '這隻小狗陪伴了他十年。', simplified: '这只小狗陪伴了他十年。', vietnamese: 'Chú chó nhỏ này đã bầu bạn với anh ấy mười năm.' }),
    word(34, 'vocab2', 13, '電腦', '电脑', 'diànnǎo', ['N'], 'máy tính', 'computer', { traditional: '我的電腦壞了，得拿去修。', simplified: '我的电脑坏了，得拿去修。', vietnamese: 'Máy tính của mình hỏng rồi, phải mang đi sửa.' }, { traditional: '他每天用電腦工作八個小時。', simplified: '他每天用电脑工作八个小时。', vietnamese: 'Ngày nào anh ấy cũng dùng máy tính làm việc tám tiếng.' }),
    word(35, 'vocab2', 14, '進入', '进入', 'jìnrù', ['V'], 'đi vào, bước vào', 'to enter', { traditional: '請大家依序進入教室。', simplified: '请大家依序进入教室。', vietnamese: 'Mời mọi người lần lượt vào lớp học.' }, { traditional: '孩子進入青春期以後，變得不太愛說話。', simplified: '孩子进入青春期以后，变得不太爱说话。', vietnamese: 'Sau khi bước vào tuổi dậy thì, đứa trẻ trở nên ít nói.' }),
    word(36, 'vocab2', 15, '線上', '线上', 'xiànshàng', ['N'], 'trực tuyến, online', 'online', { traditional: '我們今天在線上開會。', simplified: '我们今天在线上开会。', vietnamese: 'Hôm nay chúng ta họp trực tuyến.' }, { traditional: '現在很多人喜歡線上購物。', simplified: '现在很多人喜欢线上购物。', vietnamese: 'Bây giờ nhiều người thích mua sắm trực tuyến.' }),
    word(37, 'vocab2', 16, '感情', '感情', 'gǎnqíng', ['N'], 'tình cảm', 'emotions, feelings, love', { traditional: '有人聊著感情的問題。', simplified: '有人聊着感情的问题。', vietnamese: 'Có người nói về chuyện tình cảm.' }, { traditional: '他們兩個人的感情很好。', simplified: '他们两个人的感情很好。', vietnamese: 'Tình cảm của hai người họ rất tốt.' }),
    word(38, 'vocab2', 17, '小氣', '小气', 'xiǎoqì', ['Vs'], 'keo kiệt, bủn xỉn', 'to be stingy', { traditional: '他很小氣，從來不請客。', simplified: '他很小气，从来不请客。', vietnamese: 'Anh ta rất keo kiệt, chưa bao giờ mời ai.' }, { traditional: '別這麼小氣，借我一下嘛！', simplified: '别这么小气，借我一下嘛！', vietnamese: 'Đừng bủn xỉn thế, cho mình mượn một chút đi mà!' }),
    word(39, 'vocab2', 18, '時', '时', 'shí', ['N'], 'khi, lúc (trang trọng)', 'when (formal)', { traditional: '在她心情不好時，大家往往會給她加油打氣、安慰她。', simplified: '在她心情不好时，大家往往会给她加油打气、安慰她。', vietnamese: 'Những lúc tâm trạng cô không tốt, mọi người thường cổ vũ, an ủi cô.' }, { traditional: '下雨時，路上很容易塞車。', simplified: '下雨时，路上很容易塞车。', vietnamese: 'Khi trời mưa, đường rất dễ kẹt xe.' }),
    word(40, 'vocab2', 19, '往往', '往往', 'wǎngwǎng', ['Adv'], 'thường, hay (theo thói quen/quy luật)', 'oftentimes, generally', { traditional: '大家往往會給她加油打氣、安慰她。', simplified: '大家往往会给她加油打气、安慰她。', vietnamese: 'Mọi người thường cổ vũ, an ủi cô.' }, { traditional: '週末的時候，這家餐廳往往要排隊。', simplified: '周末的时候，这家餐厅往往要排队。', vietnamese: 'Cuối tuần, nhà hàng này thường phải xếp hàng.' }),
    word(41, 'vocab2', 20, '打氣', '打气', 'dǎqì', ['Vi'], 'cổ vũ, tiếp thêm tinh thần', 'to cheer on/up', { traditional: '比賽前，大家一起給選手打氣。', simplified: '比赛前，大家一起给选手打气。', vietnamese: 'Trước trận đấu, mọi người cùng cổ vũ cho các tuyển thủ.' }, { traditional: '謝謝你替我打氣，我會加油的。', simplified: '谢谢你替我打气，我会加油的。', vietnamese: 'Cảm ơn bạn đã cổ vũ mình, mình sẽ cố gắng.' }),
    word(42, 'vocab2', 21, '安慰', '安慰', 'ānwèi', ['V'], 'an ủi', 'to comfort', { traditional: '朋友的話安慰了我。', simplified: '朋友的话安慰了我。', vietnamese: 'Lời của bạn bè đã an ủi mình.' }, { traditional: '他很難過，你去安慰他一下吧。', simplified: '他很难过，你去安慰他一下吧。', vietnamese: 'Anh ấy rất buồn, bạn đến an ủi anh ấy một chút đi.' }),
    word(43, 'vocab2', 22, '心裡', '心里', 'xīnlǐ', ['N'], 'trong lòng, trong tâm trí', "in (one's) mind", { traditional: '在小玲心裡，這個聊天室裡住著很多沒見過面的兄弟姐妹。', simplified: '在小玲心里，这个聊天室里住着很多没见过面的兄弟姐妹。', vietnamese: 'Trong lòng Tiểu Linh, phòng chat này có rất nhiều anh chị em chưa từng gặp mặt.' }, { traditional: '我心裡有很多話想對你說。', simplified: '我心里有很多话想对你说。', vietnamese: 'Trong lòng mình có nhiều điều muốn nói với bạn.' }),
    word(44, 'vocab2', 23, '大膽', '大胆', 'dàdǎn', ['Vs'], 'to gan, mạnh dạn', 'to be bold, courageous', { traditional: '在網路上好像更能放心大膽地聊。', simplified: '在网路上好像更能放心大胆地聊。', vietnamese: 'Trên mạng dường như cô có thể yên tâm, mạnh dạn trò chuyện hơn.' }, { traditional: '她大膽地說出了自己的想法。', simplified: '她大胆地说出了自己的想法。', vietnamese: 'Cô ấy mạnh dạn nói ra suy nghĩ của mình.' }),
    word(45, 'vocab2', 24, '紓解', '纾解', 'shūjiě', ['V'], 'giải tỏa, làm dịu', 'to relieve', { traditional: '玩線上遊戲也是小玲紓解壓力的方法。', simplified: '玩线上游戏也是小玲纾解压力的方法。', vietnamese: 'Chơi game online cũng là cách Tiểu Linh giải tỏa áp lực.' }, { traditional: '運動可以紓解壓力。', simplified: '运动可以纾解压力。', vietnamese: 'Vận động có thể giải tỏa áp lực.' }),
    word(46, 'vocab2', 25, '轉換', '转换', 'zhuǎnhuàn', ['V'], 'chuyển đổi, thay đổi', 'to change, transform', { traditional: '不但可以轉換心情，還可以讓小玲對歷史更了解。', simplified: '不但可以转换心情，还可以让小玲对历史更了解。', vietnamese: 'Không những đổi được tâm trạng, còn giúp Tiểu Linh hiểu lịch sử hơn.' }, { traditional: '週末去山上走走，可以轉換一下心情。', simplified: '周末去山上走走，可以转换一下心情。', vietnamese: 'Cuối tuần lên núi đi dạo có thể giúp đổi tâm trạng.' }),
    word(47, 'vocab2', 26, '虛擬', '虚拟', 'xūnǐ', ['Vs-attr'], 'ảo, giả lập', 'virtual', { traditional: '網路的虛擬關係比現實生活中的關係簡單多了。', simplified: '网路的虚拟关系比现实生活中的关系简单多了。', vietnamese: 'Mối quan hệ ảo trên mạng đơn giản hơn nhiều so với các mối quan hệ ngoài đời thực.' }, { traditional: '他喜歡在虛擬世界裡玩遊戲。', simplified: '他喜欢在虚拟世界里玩游戏。', vietnamese: 'Anh ấy thích chơi game trong thế giới ảo.' }),
    word(48, 'vocab2', 27, '現實', '现实', 'xiànshí', ['Vs'], 'hiện thực, thực tế', 'actual, real', { traditional: '網路的虛擬關係比現實生活中的關係簡單多了。', simplified: '网路的虚拟关系比现实生活中的关系简单多了。', vietnamese: 'Mối quan hệ ảo trên mạng đơn giản hơn nhiều so với các mối quan hệ ngoài đời thực.' }, { traditional: '夢想跟現實常常有一段距離。', simplified: '梦想跟现实常常有一段距离。', vietnamese: 'Ước mơ và hiện thực thường có một khoảng cách.' }),
    word(49, 'vocab2', 28, '心理', '心理', 'xīnlǐ', ['N'], 'tâm lý', 'psychological, mental', { traditional: '不會有心理負擔。', simplified: '不会有心理负担。', vietnamese: 'Không có gánh nặng tâm lý.' }, { traditional: '運動對心理健康也有幫助。', simplified: '运动对心理健康也有帮助。', vietnamese: 'Vận động cũng có ích cho sức khỏe tâm lý.' }),
    word(50, 'vocab2', 29, '即使', '即使', 'jíshǐ', ['Conj'], 'cho dù, dù là', 'even if, even though', { traditional: '即使做錯了，也不會有人責備。', simplified: '即使做错了，也不会有人责备。', vietnamese: 'Dù làm sai cũng không ai trách mắng.' }, { traditional: '即使下雨，我們也要去。', simplified: '即使下雨，我们也要去。', vietnamese: 'Dù trời mưa, chúng ta cũng phải đi.' }),
    word(51, 'vocab2', 30, '責備', '责备', 'zébèi', ['V'], 'trách mắng, quở trách', "to reproach, get on somebody's case", { traditional: '即使做錯了，也不會有人責備。', simplified: '即使做错了，也不会有人责备。', vietnamese: 'Dù làm sai cũng không ai trách mắng.' }, { traditional: '老師沒有責備他，只是提醒他下次要小心。', simplified: '老师没有责备他，只是提醒他下次要小心。', vietnamese: 'Thầy giáo không trách mắng cậu, chỉ nhắc cậu lần sau phải cẩn thận.' }),
    word(52, 'vocab2', 31, '期待', '期待', 'qídài', ['N'], 'sự kỳ vọng, mong đợi', 'expectations', { traditional: '在現實生活中，家人的期待、學校裡的競爭都讓她喘不過氣來。', simplified: '在现实生活中，家人的期待、学校里的竞争都让她喘不过气来。', vietnamese: 'Ngoài đời, sự kỳ vọng của gia đình, sự cạnh tranh ở trường khiến cô không thở nổi.' }, { traditional: '父母對孩子有很高的期待。', simplified: '父母对孩子有很高的期待。', vietnamese: 'Bố mẹ đặt kỳ vọng rất cao vào con cái.' }),
    word(53, 'vocab2', 32, '喘氣', '喘气', 'chuǎnqì', ['V-sep'], 'thở dốc, thở gấp', 'to gasp, pant', { traditional: '跑完一千公尺，他累得直喘氣。', simplified: '跑完一千公尺，他累得直喘气。', vietnamese: 'Chạy xong một nghìn mét, anh ấy mệt đến thở dốc.' }, { traditional: '爬樓梯爬到五樓，我得停下來喘喘氣。', simplified: '爬楼梯爬到五楼，我得停下来喘喘气。', vietnamese: 'Leo cầu thang đến tầng năm, mình phải dừng lại thở một chút.' }),
    word(54, 'vocab2', 33, '自在', '自在', 'zìzài', ['Vs'], 'thoải mái, tự tại', 'to be at ease, relaxed', { traditional: '躲進網路世界裡，比較自在。', simplified: '躲进网路世界里，比较自在。', vietnamese: 'Trốn vào thế giới mạng, cô thấy thoải mái hơn.' }, { traditional: '在家穿著睡衣看電視，感覺很自在。', simplified: '在家穿着睡衣看电视，感觉很自在。', vietnamese: 'Ở nhà mặc đồ ngủ xem tivi, cảm thấy rất thoải mái.' }),
    word(55, 'vocab2', 34, '交友', '交友', 'jiāoyǒu', ['Vi'], 'kết bạn', 'to make friends (with)', { traditional: '她知道網路交友有時候很危險。', simplified: '她知道网路交友有时候很危险。', vietnamese: 'Cô biết kết bạn qua mạng đôi khi rất nguy hiểm.' }, { traditional: '他喜歡參加社團，交友很廣。', simplified: '他喜欢参加社团，交友很广。', vietnamese: 'Anh ấy thích tham gia câu lạc bộ, kết bạn rất rộng.' }),
    word(56, 'vocab2', 35, '暴力', '暴力', 'bàolì', ['N'], 'bạo lực', 'violence', { traditional: '色情、暴力網站她都不會點進去。', simplified: '色情、暴力网站她都不会点进去。', vietnamese: 'Các trang web khiêu dâm, bạo lực cô không bao giờ bấm vào.' }, { traditional: '孩子不應該看太多暴力的電影。', simplified: '孩子不应该看太多暴力的电影。', vietnamese: 'Trẻ em không nên xem quá nhiều phim bạo lực.' }),
    word(57, 'vocab2', 36, '點', '点', 'diǎn', ['V'], 'bấm, nhấp (chuột)', 'to click (on)', { traditional: '色情、暴力網站她都不會點進去。', simplified: '色情、暴力网站她都不会点进去。', vietnamese: 'Các trang web khiêu dâm, bạo lực cô không bao giờ bấm vào.' }, { traditional: '請點一下這個連結。', simplified: '请点一下这个连结。', vietnamese: 'Xin bấm vào đường link này một chút.' }),
    word(58, 'vocab2', 37, '懂得', '懂得', 'dǒngde', ['Vst'], 'biết (cách), hiểu được', 'to know how to', { traditional: '她也知道懂得保護自己，才不會掉進這種網路陷阱裡。', simplified: '她也知道懂得保护自己，才不会掉进这种网路陷阱里。', vietnamese: 'Cô cũng biết phải biết cách bảo vệ bản thân thì mới không rơi vào những cạm bẫy mạng như thế.' }, { traditional: '他很懂得照顧別人。', simplified: '他很懂得照顾别人。', vietnamese: 'Anh ấy rất biết cách chăm sóc người khác.' }),
    word(59, 'vocab2', 38, '陷阱', '陷阱', 'xiànjǐng', ['N'], 'cạm bẫy', 'trap, snare', { traditional: '才不會掉進這種網路陷阱裡。', simplified: '才不会掉进这种网路陷阱里。', vietnamese: 'Thì mới không rơi vào những cạm bẫy mạng như thế.' }, { traditional: '這個廣告可能是個陷阱，不要隨便相信。', simplified: '这个广告可能是个陷阱，不要随便相信。', vietnamese: 'Quảng cáo này có thể là một cái bẫy, đừng dễ dàng tin.' })
  ],

  grammar: [
    {
      id: 'B4-L1-G1', lessonId: L, order: 1, pattern: '與其 A…不如 B…',
      functionVi: '"與其" nêu ra hành động A không nên chọn; "不如" cho thấy nên chọn B hơn, vì B tốt hơn A. Nghĩa là "thay vì A, thà B còn hơn". Đây là mẫu câu trang trọng.',
      functionEn: '與其 states an action recommended against (A). The preference is given to B, after 不如 B would be superior to A. This is a formal pattern.',
      examples: [
        { traditional: '恐怖片那麼恐怖，與其看恐怖片不如看愛情片。', simplified: '恐怖片那么恐怖，与其看恐怖片不如看爱情片。', english: 'Horror movies are really scary; why not watch a romance movie instead.', vietnamese: 'Phim kinh dị đáng sợ như vậy, thay vì xem phim kinh dị thà xem phim tình cảm còn hơn.' },
        { traditional: '逛街那麼無聊，與其上街買東西，不如上網買。', simplified: '逛街那么无聊，与其上街买东西，不如上网买。', english: 'Window-shopping is rather boring. Shopping online is better than going out to buy stuff.', vietnamese: 'Đi dạo phố chán thế, thay vì ra phố mua đồ, thà mua trên mạng còn hơn.' },
        { traditional: '百貨公司的東西那麼貴，與其去那裡買，不如去夜市買。', simplified: '百货公司的东西那么贵，与其去那里买，不如去夜市买。', english: "It's expensive shopping in department stores. A good alternative is going to the night market.", vietnamese: 'Đồ ở trung tâm thương mại đắt thế, thay vì đến đó mua, thà đi chợ đêm mua còn hơn.' },
        { traditional: '有人認為養孩子太貴太麻煩，與其養孩子，不如養隻寵物。', simplified: '有人认为养孩子太贵太麻烦，与其养孩子，不如养只宠物。', english: 'Some people say that raising kids is really expensive, a hassle too, and that opting for a pet is better.', vietnamese: 'Có người cho rằng nuôi con quá đắt, quá phiền phức, thay vì nuôi con, thà nuôi một con thú cưng.' },
        { traditional: '球賽現場人那麼多，與其去現場看，不如在家上網看。', simplified: '球赛现场人那么多，与其去现场看，不如在家上网看。', english: "Going out to watch the game means dealing with crowds, and it's better to watch it online than live.", vietnamese: 'Trận bóng đông người thế, thay vì đến tận sân xem, thà ở nhà xem qua mạng còn hơn.' }
      ],
      usageNotesVi: 'A là việc người nói không khuyến khích, B là lựa chọn được cho là tốt hơn. Phần "不如 B" thường nêu một giải pháp cụ thể (xem ví dụ trong lời thoại: 與其回到冷清的家，不如留在辦公室).',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G1', 1, '漫畫書不便宜，與其買，不如＿＿。（đáp án mẫu）', '漫畫書不便宜，與其買，不如___。', ['去圖書館借', '借來看', '租來看']),
        ex('B4-L1-G1', 2, '不少父母因為擔心孩子以後生活會有問題，所以很早就幫他們存錢。其實與其給孩子錢，不如＿＿。', '其實與其給孩子錢，不如___。', ['教孩子怎麼賺錢', '讓孩子學會一技之長', '教他們怎麼理財']),
        ex('B4-L1-G1', 3, '下班以後，她不馬上回家，因為她覺得與其回到冷清的家，不如＿＿。', '不如___。', ['留在辦公室跟同事一起吃飯', '留在辦公室']),
        ex('B4-L1-G1', 4, '紅色比較適合你，與其買白的，不如＿＿。', '與其買白的，不如___。', ['買紅的']),
        ex('B4-L1-G1', 5, '天氣那麼熱，＿＿。（用 與其…不如…）', '___。', ['與其在外面逛街，不如待在家裡吹冷氣', '與其出去玩，不如在家吹冷氣'])
      ]
    },
    {
      id: 'B4-L1-G2', lessonId: L, order: 2, pattern: '就（trái lại, ngoại lệ）',
      functionVi: 'Phó từ "就" dùng để người nói nêu một ngoại lệ so với quy tắc/nhận định chung đang được nói đến. "就" này đọc nhấn mạnh (trọng âm). Thường đi kèm các câu như "並不是所有的…都…" hoặc "不一定".',
      functionEn: 'With the adverb 就, the speaker presents an exception to a rule being talked about. This 就 is pronounced with a high stress.',
      examples: [
        { traditional: 'A：女生都不敢看恐怖片。\nB：並不是所有的女生都不敢看恐怖片，我就很喜歡看。', simplified: 'A：女生都不敢看恐怖片。\nB：并不是所有的女生都不敢看恐怖片，我就很喜欢看。', english: "A: Girls don't like horror flicks. \nB: Not all girls. I for one love them!", vietnamese: 'A: Con gái đều không dám xem phim kinh dị. \nB: Đâu phải con gái nào cũng không dám xem, mình thì rất thích xem.' },
        { traditional: 'A：你的工作那麼忙，大概每天都要加班吧？\nB：也不一定，今天就沒加班。', simplified: 'A：你的工作那么忙，大概每天都要加班吧？\nB：也不一定，今天就没加班。', english: 'A: With such a busy work schedule you must have to put in a lot of overtime. \nB: It depends. Today I didn\'t.', vietnamese: 'A: Công việc bạn bận thế chắc ngày nào cũng phải tăng ca? \nB: Cũng không hẳn, hôm nay thì không tăng ca.' },
        { traditional: 'A：小林家是不是每個人都瘦瘦的？\nB：不是，大兒子就胖胖的。', simplified: 'A：小林家是不是每个人都瘦瘦的？\nB：不是，大儿子就胖胖的。', english: "A: Is everyone in Xiao Lin's family so skinny? \nB: No, their oldest boy certainly isn't.", vietnamese: 'A: Nhà Tiểu Lâm có phải ai cũng gầy không? \nB: Không, cậu con trai lớn thì mập mạp.' },
        { traditional: 'A：看漫畫書對功課一點幫助都沒有。\nB：誰說的！我看的漫畫書就可以讓我了解歷史。', simplified: 'A：看漫画书对功课一点帮助都没有。\nB：谁说的！我看的漫画书就可以让我了解历史。', english: 'A: Reading comics is of no help whatsoever to schoolwork. \nB: Are you kidding? The comics I read help me understand history!', vietnamese: 'A: Đọc truyện tranh chẳng giúp ích gì cho bài vở. \nB: Ai bảo thế! Truyện tranh mình đọc lại giúp mình hiểu lịch sử.' },
        { traditional: 'A：所有的限制級電影都是色情片。\nB：不一定吧。我們上星期看的那部就不是。', simplified: 'A：所有的限制级电影都是色情片。\nB：不一定吧。我们上星期看的那部就不是。', english: "A: All restricted movies have pornographic content. \nB: Not necessarily. That movie we watched last week wasn't.", vietnamese: 'A: Tất cả phim giới hạn độ tuổi đều là phim khiêu dâm. \nB: Chưa chắc. Bộ chúng ta xem tuần trước thì không phải.' }
      ],
      usageNotesVi: 'Đây là cách dùng thứ 7 (Exception) trong bảng tổng hợp các cách dùng của "就" ở mục kế tiếp. Dùng khi phản bác một khái quát "ai cũng / đều…" bằng chính trường hợp của mình hoặc một ví dụ cụ thể.',
      relatedPatterns: ['B4-L1-G3'],
      exercises: [
        ex('B4-L1-G2', 1, '用「就」回答：A：喜歡玩線上遊戲的人，都不愛運動。\nB：', '___。', ['不一定，我就很愛運動', '也不是，我就喜歡打球']),
        ex('B4-L1-G2', 2, '用「就」回答：A：誰不羨慕成績好、又長得好看的人。\nB：', '___。', ['我就不羨慕', '我就不羨慕他們']),
        ex('B4-L1-G2', 3, '用「就」回答：A：吃素的人大概都很瘦。\nB：', '___。', ['不一定，我朋友就很胖', '不一定，我就很胖']),
        ex('B4-L1-G2', 4, '用「就」回答：A：現在沒有人不用智慧型手機了吧？\nB：', '___。', ['我外婆就不用', '我爺爺就不用']),
        ex('B4-L1-G2', 5, '用「就」回答：A：我覺得我們學校的老師都很嚴。\nB：', '___。', ['不一定，王老師就很隨和', '也不是，有的老師就很隨和'])
      ]
    },
    {
      id: 'B4-L1-G3', lessonId: L, order: 3, pattern: '就 — tổng hợp các cách dùng',
      functionVi: 'Tổng hợp 7 cách dùng của phó từ "就": (1) hệ quả/điều kiện "thì"; (2) sớm/nhanh hơn dự kiến; (3) nối tiếp hành động ("xong… thì…"); (4) sắp xảy ra; (5) nhấn mạnh trọng tâm ("chính là"); (6) chỉ, mỗi (số lượng ít); (7) ngoại lệ (đọc nhấn mạnh).',
      functionEn: 'A summary of the various usages of 就: consequential, sooner than expected, sequential, imminent, focus marker, merely/only, exception.',
      examples: [
        { traditional: '要是那時候我有空，就跟你們一起去。', simplified: '要是那时候我有空，就跟你们一起去。', english: "If I'm free, I'll go with you.", vietnamese: '(1 Hệ quả) Nếu lúc đó mình rảnh thì sẽ đi cùng các bạn.' },
        { traditional: '這裡很方便，附近有超市和捷運站，走路五分鐘就到了。', simplified: '这里很方便，附近有超市和捷运站，走路五分钟就到了。', english: "It's conveniently located. Nearby, there are a supermarket and an MRT station. Walk five minutes and you're there.", vietnamese: '(2 Sớm hơn dự kiến) Ở đây rất tiện, gần đó có siêu thị và ga tàu điện, đi bộ năm phút là đến.' },
        { traditional: '明天我一下課，就去你們學校找你。', simplified: '明天我一下课，就去你们学校找你。', english: "I'll head over to your school after my class lets out tomorrow.", vietnamese: '(3 Nối tiếp) Ngày mai tan lớp là mình đến trường bạn tìm bạn.' },
        { traditional: '我們就要畢業了。', simplified: '我们就要毕业了。', english: "We're graduating so soon.", vietnamese: '(4 Sắp xảy ra) Chúng ta sắp tốt nghiệp rồi.' },
        { traditional: '美玲，他就是新娘的哥哥。', simplified: '美玲，他就是新娘的哥哥。', english: 'Meiling, this is the bride\'s older brother.', vietnamese: '(5 Nhấn mạnh) Mỹ Linh, anh ấy chính là anh trai của cô dâu.' },
        { traditional: '昨天去逛街，我就買了一件外套而已。', simplified: '昨天去逛街，我就买了一件外套而已。', english: 'I went shopping yesterday, and all I bought was a coat.', vietnamese: '(6 Chỉ, mỗi) Hôm qua đi dạo phố, mình chỉ mua có một cái áo khoác thôi.' },
        { traditional: '並不是所有的女生都喜歡愛情片，我就不喜歡。', simplified: '并不是所有的女生都喜欢爱情片，我就不喜欢。', english: 'Not all girls like romance movies; take me for example.', vietnamese: '(7 Ngoại lệ) Không phải con gái nào cũng thích phim tình cảm, mình thì không thích.' }
      ],
      usageNotesVi: 'Các ví dụ trên mỗi câu minh họa một cách dùng, theo thứ tự 1→7 (1 Consequential, 2 Sooner than expected, 3 Sequential, 4 Imminent, 5 Focus marker – đọc nhấn mạnh, 6 Merely/only, 7 Exception – đọc nhấn mạnh). Câu trong sách: 玩線上遊戲也是小玲紓解壓力的方法，讀書讀累了，就玩一下 (cách 1).',
      relatedPatterns: ['B4-L1-G2'],
      exercises: [
        ex('B4-L1-G3', 1, '「就」是哪一種用法？（1 Consequential / 2 Sooner than expected / 3 Sequential / 4 Imminent / 5 Focus / 6 Merely / 7 Exception）膽子不夠大，就不要看恐怖片。', '___', ['1', 'Consequential']),
        ex('B4-L1-G3', 2, '誰說念明星學校一定能考上好大學？我朋友就沒考上。（填 1–7）', '___', ['7', 'Exception']),
        ex('B4-L1-G3', 3, '我下個星期就要搬家了。（填 1–7）', '___', ['4', 'Imminent']),
        ex('B4-L1-G3', 4, '明天請你回到家就打電話給我。（填 1–7）', '___', ['3', 'Sequential']),
        ex('B4-L1-G3', 5, '你才幾歲就要結婚？你瘋了嗎？（填 1–7）', '___', ['2', 'Sooner than expected']),
        ex('B4-L1-G3', 6, '我早餐就吃一個麵包，很快就餓了。（填兩個「就」的用法：1–7）', '___', ['6、2', '6,2', '6 2', '6和2', '6'])
      ]
    },
    {
      id: 'B4-L1-G4', lessonId: L, order: 4, pattern: '別說 A，就是 B 也…',
      functionVi: 'Người nói nêu trước một trường hợp nhẹ hơn (A), rồi nêu trường hợp nặng hơn, khó tin hơn (B). Nghĩa là "đừng nói A, ngay cả B cũng…". Thường B là trường hợp cực đoan, ý nói A đương nhiên càng đúng.',
      functionEn: 'With this structure the speaker first presents a less serious case (A), and then (s)he states a much more serious instance, which (s)he finds unbelievable.',
      examples: [
        { traditional: '他很愛乾淨，別說客廳，就是床底下也打掃得乾乾淨淨的。', simplified: '他很爱干净，别说客厅，就是床底下也打扫得干干净净的。', english: 'He is a clean freak. He keeps it spick and span under his bed, never mind the living room.', vietnamese: 'Anh ấy rất thích sạch sẽ, đừng nói phòng khách, ngay cả gầm giường cũng quét dọn sạch bong.' },
        { traditional: '美美那麼愛五月天，別說在台灣，就是在日本舉辦演唱會，她也一定會去看。', simplified: '美美那么爱五月天，别说在台湾，就是在日本举办演唱会，她也一定会去看。', english: 'MeiMei loves Mayday so much she would go to their concert even if it were in Japan, never mind Taiwan.', vietnamese: 'Mỹ Mỹ yêu Mayday đến thế, đừng nói ở Đài Loan, ngay cả tổ chức concert ở Nhật cô ấy cũng nhất định đi xem.' },
        { traditional: '他肚子不舒服，別說油膩的菜，醫生說就是白飯也不能吃。', simplified: '他肚子不舒服，别说油腻的菜，医生说就是白饭也不能吃。', english: 'He is having stomach pains. The doctor told him to stay away from plain rice, never mind greasy food.', vietnamese: 'Anh ấy đau bụng, đừng nói món dầu mỡ, bác sĩ bảo ngay cả cơm trắng cũng không được ăn.' },
        { traditional: '我們設計部門工作太多，忙得要命，別說平常，就是週末也有很多同事來加班。', simplified: '我们设计部门工作太多，忙得要命，别说平常，就是周末也有很多同事来加班。', english: 'Workload in our design department is very heavy and everyone is swamped. Many colleagues have to come in on the weekend, never mind weekdays.', vietnamese: 'Bộ phận thiết kế của chúng tôi quá nhiều việc, bận chết đi được, đừng nói ngày thường, ngay cuối tuần cũng có nhiều đồng nghiệp đến tăng ca.' },
        { traditional: 'A：我知道你哥很小氣，聽說他都不請你吃東西。\nB：別說請我吃東西，就是把衣服借給我穿也不願意。', simplified: 'A：我知道你哥很小气，听说他都不请你吃东西。\nB：别说请我吃东西，就是把衣服借给我穿也不愿意。', english: "A: I know your brother is really stingy. I hear he never treats. \nB: Never mind paying for a meal, he doesn't even let me borrow his clothes.", vietnamese: 'A: Mình biết anh cậu rất keo kiệt, nghe nói anh ấy chẳng bao giờ mời cậu ăn. \nB: Đừng nói mời mình ăn, ngay cả cho mình mượn áo mặc anh ấy cũng không chịu.' }
      ],
      usageNotesVi: 'Cấu trúc: 別說 A，就是 B 也/都…. Trong lời thoại: 別說女生，就是男生也有很多不敢看恐怖片的。B phải là trường hợp "nặng hơn" A theo logic của câu.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G4', 1, '我對運動一點興趣都沒有，別說打球，就是＿＿。', '就是___。', ['看比賽也不想看', '看球賽也沒興趣']),
        ex('B4-L1-G4', 2, '我已經沒錢了，別說牛肉麵，＿＿。', '別說牛肉麵，___。', ['就是一碗白飯也買不起', '就是一個麵包也買不起']),
        ex('B4-L1-G4', 3, 'A：這個問題好難喔，小孩子都不懂。\nB：別說小孩子，就是＿＿。', '就是___。', ['大人也不一定懂', '大人也不懂']),
        ex('B4-L1-G4', 4, 'A：小李是不是非常重視身體健康？聽說他炸的東西都不吃。\nB：', '___。', ['別說炸的東西，就是甜的東西他也不吃', '別說炸的，就是烤的他也不吃']),
        ex('B4-L1-G4', 5, 'A：美美膽子真的那麼小嗎？連自己一個人去旅行都不敢。\nB：', '___。', ['別說一個人去旅行，就是一個人在家她也不敢', '別說旅行，就是一個人出門她也不敢'])
      ]
    },
    {
      id: 'B4-L1-G5', lessonId: L, order: 5, pattern: '簡直',
      functionVi: 'Phó từ "簡直" dùng để nêu một sự so sánh/giả định không có thật, mang tính cường điệu, phóng đại: "quả thực như…, đúng là…, cứ như là…".',
      functionEn: 'With this adverb, the speaker draws an untrue and hypothetical parallel, a hyperbole, a way of exaggeration.',
      examples: [
        { traditional: '昨天看的那個房子髒得要命，簡直不能住。我決定不租。', simplified: '昨天看的那个房子脏得要命，简直不能住。我决定不租。', english: 'The house we looked at yesterday was so terribly filthy and is simply unlivable. I have decided not to rent it.', vietnamese: 'Căn nhà xem hôm qua bẩn kinh khủng, quả thực không thể ở được. Mình quyết định không thuê.' },
        { traditional: '他很愛狗，簡直把狗當自己的孩子。', simplified: '他很爱狗，简直把狗当自己的孩子。', english: 'He loves his dogs. It\'s as if they are his children.', vietnamese: 'Anh ấy rất yêu chó, đúng là coi chó như con mình.' },
        { traditional: '在這麼大的地方，沒有車簡直就像沒有腳。', simplified: '在这么大的地方，没有车简直就像没有脚。', english: 'In a place this vast, not having a car is like not having legs.', vietnamese: 'Ở nơi rộng thế này, không có xe thì đúng là như không có chân.' },
        { traditional: '大明為了考試，最近每天熬夜看書，簡直快累死了。', simplified: '大明为了考试，最近每天熬夜看书，简直快累死了。', english: "Daming has been burning the midnight oil every day preparing for exams, and he's completely exhausted.", vietnamese: 'Đại Minh vì kỳ thi mà dạo này ngày nào cũng thức đêm học, quả thực sắp mệt chết rồi.' },
        { traditional: '他又帥，個性又好，簡直就是我理想的男朋友！', simplified: '他又帅，个性又好，简直就是我理想的男朋友！', english: "He's handsome and a gentleman. The man of my dreams!", vietnamese: 'Anh ấy vừa đẹp trai, tính cách lại tốt, đúng là bạn trai lý tưởng của mình!' }
      ],
      usageNotesVi: 'Dùng để cường điệu, thường đi với "像/就像/就是" hoặc bổ ngữ mức độ như "…死了", "…不能…". Ví dụ trong lời thoại: 不敢看恐怖片的男生簡直不是男生！',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G5', 1, '他動作那麼慢，簡直像＿＿。', '簡直像___。', ['烏龜一樣', '蝸牛一樣']),
        ex('B4-L1-G5', 2, '你家這麼大，而且這麼漂亮，簡直像＿＿。', '簡直像___。', ['皇宮一樣', '飯店一樣', '宮殿一樣']),
        ex('B4-L1-G5', 3, '這個鳳梨這麼酸，我簡直＿＿。', '我簡直___。', ['吃不下去', '酸得牙都要掉了']),
        ex('B4-L1-G5', 4, '今天風雨這麼大，＿＿。', '___。', ['簡直沒辦法出門', '簡直不能出門']),
        ex('B4-L1-G5', 5, '我吃得太飽了，＿＿。', '___。', ['簡直走不動了', '簡直一步也走不動'])
      ]
    },
    {
      id: 'B4-L1-G6', lessonId: L, order: 6, pattern: '不至於',
      functionVi: 'Phó từ "不至於" phủ định tình huống xấu nhất có thể xảy ra trong hoàn cảnh đó: "không đến nỗi / không đến mức…". Cũng có thể đứng một mình để đáp lại lời người khác ("不至於吧！").',
      functionEn: 'The adverb 不至於 negates the worst possible scenario under the given circumstances not to the extent of…. The word can even stand alone in response to someone else\'s statement.',
      examples: [
        { traditional: '路上車子雖然很多，但還不至於塞車。', simplified: '路上车子虽然很多，但还不至于塞车。', english: "There are lots of cars on the road, but it's not congested yet.", vietnamese: 'Trên đường tuy nhiều xe nhưng vẫn chưa đến mức kẹt xe.' },
        { traditional: '他條件那麼好，不至於找不到工作吧？', simplified: '他条件那么好，不至于找不到工作吧？', english: "He's certainly qualified. It's not so bad that he won't be able to find a job, right?", vietnamese: 'Điều kiện anh ấy tốt thế, chắc không đến nỗi không tìm được việc chứ?' },
        { traditional: '他個性是不太好，可是不至於害別人。', simplified: '他个性是不太好，可是不至于害别人。', english: "He's a little volatile, but not so much so that he'd hurt anyone.", vietnamese: 'Tính anh ấy đúng là không tốt lắm, nhưng không đến mức hại người khác.' },
        { traditional: '雖然我不太喜歡做飯，但還不至於每天都在外面吃。', simplified: '虽然我不太喜欢做饭，但还不至于每天都在外面吃。', english: "I don't particularly like cooking, but it's not to the point that I eat out every day.", vietnamese: 'Tuy mình không thích nấu ăn lắm, nhưng chưa đến mức ngày nào cũng ăn ngoài.' },
        { traditional: '我們兩個的意見是有一點不同，但我還不至於生他的氣。', simplified: '我们两个的意见是有一点不同，但我还不至于生他的气。', english: 'We may have conflicting viewpoints, but not to the point that I am upset at him over it.', vietnamese: 'Ý kiến hai chúng mình đúng là có hơi khác nhau, nhưng mình chưa đến mức giận anh ấy.' },
        { traditional: 'A：小華膽子很小，他是不是晚上不敢一個人在家？\nB：不至於吧！', simplified: 'A：小华胆子很小，他是不是晚上不敢一个人在家？\nB：不至于吧！', english: "A: Xiao-hua is a bit gutless. Do you think he's scared to be home alone at night? \nB: He's not that scared!", vietnamese: 'A: Tiểu Hoa gan nhỏ lắm, có phải buổi tối không dám ở nhà một mình không? \nB: Chắc không đến nỗi đâu!' }
      ],
      usageNotesVi: 'Thường có "但/可是/還" ở trước: 雖然…，但還不至於…. Sau 不至於 là một kết quả cực đoan bị bác bỏ. Trong bài đọc: 媽媽的工作不至於那麼忙，但也常需要加班。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G6', 1, '我是沒什麼錢，可是不至於＿＿。', '不至於___。', ['連飯都吃不起', '連一碗麵都買不起']),
        ex('B4-L1-G6', 2, '我很愛我的狗，但不至於＿＿。', '但不至於___。', ['把牠當成自己的孩子', '讓牠睡在我的床上']),
        ex('B4-L1-G6', 3, '她雖然最近身體沒有以前好了，但還不至於＿＿。', '但還不至於___。', ['住院', '不能上班']),
        ex('B4-L1-G6', 4, '雖然我迷那個樂團，但也不至於＿＿。', '但也不至於___。', ['每一場演唱會都去', '連工作都不要']),
        ex('B4-L1-G6', 5, '＿＿，不過還不至於放棄我的理想。', '___，不過還不至於放棄我的理想。', ['雖然我最近遇到很多困難', '雖然現在的工作很辛苦'])
      ]
    },
    {
      id: 'B4-L1-G7', lessonId: L, order: 7, pattern: '往往',
      functionVi: 'Phó từ "往往" chỉ sự việc xảy ra thường xuyên, mang tính thói quen / quy luật trong một điều kiện nào đó: "thường, hay".',
      functionEn: 'The adverb 往往 refers to the common and routine occurrence of something.',
      examples: [
        { traditional: '我緊張的時候，往往會說不出話來。', simplified: '我紧张的时候，往往会说不出话来。', english: 'Whenever I get nervous, I tend to have trouble speaking.', vietnamese: 'Khi mình căng thẳng, thường không nói nên lời.' },
        { traditional: '跟能力比自己好的人一起工作往往會有壓力。', simplified: '跟能力比自己好的人一起工作往往会有压力。', english: "It's usually stressful working with people who are more capable than you.", vietnamese: 'Làm việc cùng người có năng lực hơn mình thường sẽ có áp lực.' },
        { traditional: '對別人說出「對不起」往往是最難的。', simplified: '对别人说出「对不起」往往是最难的。', english: 'Saying sorry tends to be the hardest part.', vietnamese: 'Nói "xin lỗi" với người khác thường là điều khó nhất.' },
        { traditional: '每年的新年，我父母往往會帶我們回老家跟平常不常見面的親戚拜年。', simplified: '每年的新年，我父母往往会带我们回老家跟平常不常见面的亲戚拜年。', english: 'Whenever the New Year comes around, my parents usually take me back to our hometown to celebrate with relatives.', vietnamese: 'Mỗi dịp năm mới, bố mẹ mình thường đưa chúng mình về quê chúc Tết họ hàng ít khi gặp.' },
        { traditional: '有一句話說，快樂的時候如果不小心一點，往往就會有倒楣的事發生。', simplified: '有一句话说，快乐的时候如果不小心一点，往往就会有倒霉的事发生。', english: "As the saying goes, if you're not careful, extreme joy can beget sorrow.", vietnamese: 'Có câu nói: lúc vui mà không cẩn thận một chút thì thường sẽ có chuyện xui xảy ra.' }
      ],
      usageNotesVi: '往往 vs. 常常:\n1) Nhiều khi dùng thay nhau được: 我跟朋友聊天，往往／常常聊到很晚。\n2) 常常 nhấn mạnh tần suất cao và dùng được cho quá khứ, hiện tại, tương lai; 往往 không dùng cho sự việc chưa xảy ra: 我到了美國以後會常常（*往往）給你打電話。\n3) 常常 chỉ tần suất cao, còn 往往 chỉ thói quen / quy luật.\n4) 往往 phụ thuộc ngữ cảnh, phải có điều kiện đi kèm: 小玲常常去看恐怖片 ✓; *小玲往往去看恐怖片 ✗; 小玲不開心的時候，往往去看恐怖片 ✓.\n5) Phủ định: 常常 có thể phủ định ở trước (不常/不是常常…) hoặc sau (常常不); 往往 chỉ phủ định ở trước, không nói *不往往.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G7', 1, '我看恐怖片以後往往會＿＿。', '往往會___。', ['睡不著', '做惡夢']),
        ex('B4-L1-G7', 2, '年紀大了往往有＿＿的情形。', '往往有___的情形。', ['忘東忘西', '記不住事情']),
        ex('B4-L1-G7', 3, '父母早出晚歸往往會讓孩子＿＿。', '往往會讓孩子___。', ['覺得寂寞', '覺得很孤單']),
        ex('B4-L1-G7', 4, '＿＿的人往往最需要陪伴。', '___的人往往最需要陪伴。', ['一個人住', '年紀大']),
        ex('B4-L1-G7', 5, '大城市往往有＿＿的問題。', '大城市往往有___的問題。', ['交通擁擠', '空氣污染'])
      ]
    },
    {
      id: 'B4-L1-G8', lessonId: L, order: 8, pattern: 'V 著玩',
      functionVi: 'Mẫu "V 著玩" diễn tả làm việc gì đó một cách tùy hứng, cho vui, không có mục đích nghiêm túc: "làm chơi, làm cho vui".',
      functionEn: 'This pattern presents a casual undertaking of something, not for any serious purposes.',
      examples: [
        { traditional: '有的事說著玩就好，不要太認真。', simplified: '有的事说着玩就好，不要太认真。', english: 'Some things are best spoken of in jest, not to be taken seriously.', vietnamese: 'Có chuyện nói đùa cho vui thôi, đừng quá nghiêm túc.' },
        { traditional: '我上線聊天只是聊著玩的，不會約網友出來玩的。', simplified: '我上线聊天只是聊着玩的，不会约网友出来玩的。', english: 'I chat online just for fun, but I never make arrangements to meet.', vietnamese: 'Mình lên mạng chat chỉ là chat cho vui, sẽ không hẹn bạn mạng ra ngoài chơi đâu.' },
        { traditional: '叔叔說他這次出來選舉是認真的，不是選著玩的。', simplified: '叔叔说他这次出来选举是认真的，不是选着玩的。', english: 'My uncle is not kidding around. He said this time he is really running for office.', vietnamese: 'Chú nói lần này ra tranh cử là nghiêm túc, không phải ra tranh cử cho vui.' },
        { traditional: 'A：你家裡有很多台灣歷史的書，你對台灣歷史有興趣嗎？\nB：也不是特別有興趣，就看著玩。', simplified: 'A：你家里有很多台湾历史的书，你对台湾历史有兴趣吗？\nB：也不是特别有兴趣，就看着玩。', english: "A: There are many books on Taiwan history in your house. Does Taiwan's history interest you? \nB: Not particularly. I'm just reading for the fun of it.", vietnamese: 'A: Nhà bạn có nhiều sách lịch sử Đài Loan, bạn có hứng thú với lịch sử Đài Loan à? \nB: Cũng không đặc biệt hứng thú, chỉ đọc chơi thôi.' },
        { traditional: 'A：妳書法寫得那麼好，簡直可以去比賽了。\nB：我只是寫著玩的，沒辦法參加比賽啦。', simplified: 'A：你书法写得那么好，简直可以去比赛了。\nB：我只是写着玩的，没办法参加比赛啦。', english: "A: Your calligraphy is amazing. You should enter a contest. \nB: I just do it for fun. I'm not competition material.", vietnamese: 'A: Bạn viết thư pháp đẹp thế, quả thực có thể đi thi rồi. \nB: Mình chỉ viết chơi thôi, không thể tham gia thi đâu.' }
      ],
      usageNotesVi: 'Thường dùng dạng "V 著玩(的)", hay đi với "只是/就", và đối lập với "認真/特別有興趣". Trong bài đọc: 小玲只是聊著玩的。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L1-G8', 1, 'A：你學太極拳學得好認真，每天都去上課，你想當太極拳老師嗎？\nB：沒有啦！', '沒有啦！___。', ['我只是學著玩的', '我學著玩的']),
        ex('B4-L1-G8', 2, 'A：你怎麼每天都去逛百貨公司，有那麼多東西要買嗎？\nB：', '___。', ['我只是逛著玩的', '沒有，逛著玩的']),
        ex('B4-L1-G8', 3, 'A：你最近一直在做蛋糕，是不是想開蛋糕店？\nB：', '___。', ['沒有啦，我只是做著玩的', '不是，我是做著玩的']),
        ex('B4-L1-G8', 4, 'A：你家種了這麼多辣椒，你家人都很喜歡吃辣的嗎？\nB：', '___。', ['也不是，我只是種著玩的', '不是，我種著玩的']),
        ex('B4-L1-G8', 5, 'A：王先生年紀那麼大了還參加日文能力的考試，他想移民到日本去嗎？\nB：', '___。', ['不是，他只是考著玩的', '沒有，他是考著玩的'])
      ]
    }
  ],

  workbookExercises: [
    // 作業本 I 聽力測驗 (listening) nằm ở listening/book4-lesson-01.ts
    {
      id: 'B4-L1-WB-pairs-1', lessonId: L, section: 'pairs', type: 'matching',
      prompt: '連一連：找出意思相近的詞。',
      pairs: [
        { left: '就讀', right: '念' },
        { left: '目前', right: '現在' },
        { left: '簡直', right: '就像' },
        { left: '寂寞', right: '孤單' },
        { left: '轉換', right: '改變' },
        { left: '從事', right: '做' },
        { left: '往往', right: '常常' },
        { left: '責備', right: '罵' }
      ]
    },

    {
      id: 'B4-L1-WB-dc-1', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「與其…不如…」完成對話。',
      turns: [
        { speaker: 'A', text: '很多人用上網玩遊戲來紓解壓力，你認為怎麼樣？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G1',
      sampleAnswer: '與其玩線上遊戲，不如出去運動或找朋友聊聊天。'
    },
    {
      id: 'B4-L1-WB-dc-2', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「不至於」完成對話。',
      turns: [
        { speaker: 'A', text: '我完全不敢看恐怖片，因為看了以後我會睡不著。你呢？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G6',
      sampleAnswer: '我雖然會怕，但還不至於睡不著。'
    },
    {
      id: 'B4-L1-WB-dc-3', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「簡直」完成對話。',
      turns: [
        { speaker: 'A', text: '小文非常照顧姐姐的兩個孩子，不但照顧他們的生活大小事，還教他們做功課。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G5',
      sampleAnswer: '是啊，她簡直就像孩子們的媽媽。'
    },
    {
      id: 'B4-L1-WB-dc-4', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「別說…就是…也…」完成對話。',
      turns: [
        { speaker: 'A', text: '你那麼喜歡她，為什麼不約她出去玩呢？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G4',
      sampleAnswer: '別說約她出去玩，就是跟她說話我也不敢。'
    },
    {
      id: 'B4-L1-WB-dc-5', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「就」（例外）完成對話。',
      turns: [
        { speaker: 'A', text: '喜歡看愛情片的人，想法都比較浪漫。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G2',
      sampleAnswer: '不一定吧，我就很喜歡看愛情片，可是我的想法一點也不浪漫。'
    },
    {
      id: 'B4-L1-WB-dc-6', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「往往」完成對話。',
      turns: [
        { speaker: 'A', text: '為什麼很多人容易掉進網路陷阱呢？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L1-G7',
      sampleAnswer: '因為人們在網路上往往比較放心，覺得不會有危險，所以容易相信陌生人。'
    },

    // 作業本 IV 閱讀理解 — câu hỏi mở, tự viết
    {
      id: 'B4-L1-WB-read-1', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'A1',
      prompt: '閱讀理解 A. 篇章閱讀理解 · 問題 1',
      topicVi: 'Đoạn văn: Dùng máy tính hoặc điện thoại để chat trên mạng là việc hầu hết người trẻ làm mỗi ngày. Vì phải gõ chữ, để tiết kiệm thời gian, một số cách nói dùng cách đơn giản nhất để diễn đạt, nên những cách nói ngắn gọn này trở thành "ngôn ngữ mạng" (流行語). Một số dùng chú âm (vd: 「ㄏㄤ」hāng = "rất hot"); một số dựa vào phát âm hoặc nghĩa của tiếng Anh/Nhật (vd: 「BJ4」= "不解釋", 「紅豆泥」= "真的嗎？"); một số dùng con số (vd: 「520」= "我愛你"); một số ghép những chữ vốn không liên quan thành nghĩa đặc biệt (vd: 「啾咪」= "tặng bạn một nụ hôn"). Ngày nay các cách nói này không chỉ giới trẻ dùng trên mạng, mà cả tin tức TV, báo chí cũng dùng rất nhiều.\n\nCâu hỏi 1: 為什麼網路上會出現這些流行語？（Vì sao trên mạng lại xuất hiện những cách nói này?）',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 10,
      maxLength: 80
    },
    {
      id: 'B4-L1-WB-read-2', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'A2',
      prompt: '閱讀理解 A. 篇章閱讀理解 · 問題 2',
      topicVi: 'Câu hỏi 2: 請舉幾個在你的國家常常用的網路流行語，並說明一下是什麼意思。（Hãy nêu vài cách nói thịnh hành trên mạng ở nước bạn và giải thích nghĩa.）',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 10,
      maxLength: 100
    },
    {
      id: 'B4-L1-WB-read-3', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'B',
      prompt: '閱讀理解 B. 材料閱讀理解 — 把網路流行語翻成一般的中文',
      topicVi: 'Dựa vào bảng ngôn ngữ mạng trong sách (厂尤 hāng = 很熱門; 厂Y丶 hà = 很喜歡; ㄎㄎ/科科 = tiếng cười; ㄣ = 嗯、對; HIGH = 很興奮; BJ4 = 不解釋; UCCU = 你看看你; GF/BF = 女/男朋友; …der… = …的…; 真假？ = 真的嗎？; 卡哇伊 = …可愛…; 蝦米 = 什麼？; 就醬 = 就這樣; 怎了？ = 怎麼了？; 5201314 / 1314 = 我愛你一生一世; 恐龍 = 反應很慢的人; 美眉 = 漂亮的年輕小姐), hãy viết lại cuộc trò chuyện sau bằng tiếng Trung thông thường:\n\n大明：我跟你說，我很厂Y丶你們班那個叫阿玉的美眉，我覺得她很卡哇伊。我要愛她 1314。\n阿建：真假？（ㄎㄎ）你是說那個高高 der，反應有一點恐龍的阿玉？\n大明：ㄣ。怎了？\n阿建：說真的，我覺得她的個性有點怪怪 der，每次老師問她為什麼沒來上課，她都 BJ4。而且她好像有 BF 了。\n大明：蝦米！那我要找別的 GF 了。\n阿建：UCCU，變得那麼快，還說要愛她 1314。',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 60,
      maxLength: 300
    },

    // 作業本 V 寫作
    {
      id: 'B4-L1-WB-comp-1', lessonId: L, section: 'composition', type: 'composition',
      prompt: '寫作 — 題目：你認為大家說的網路陷阱是什麼？',
      topicVi: 'Đề: 你認為大家說的網路陷阱是什麼？ (Theo bạn, "cạm bẫy trên mạng" mà mọi người nói là gì?) Hãy viết một bài văn, dùng các từ vựng và mẫu câu gợi ý bên dưới.',
      requiredWords: ['B4-L1-001', 'B4-L1-014', 'B4-L1-031', 'B4-L1-032', 'B4-L1-033', 'B4-L1-035', 'B4-L1-036', 'B4-L1-045', 'B4-L1-047', 'B4-L1-048', 'B4-L1-058'],
      requiredPatterns: ['B4-L1-G1', 'B4-L1-G2', 'B4-L1-G4', 'B4-L1-G5', 'B4-L1-G6', 'B4-L1-G7', 'B4-L1-G8'],
      minLength: 200,
      maxLength: 300
    }
  ]
}
