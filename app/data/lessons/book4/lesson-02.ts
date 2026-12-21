import type { Lesson, DialogueLine } from '../../../../types/lesson'
import type { VocabItem, WordClass } from '../../../../types/vocab'
import type { FillBlankExercise } from '../../../../types/exercise'

const L = 'B4-L2'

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
  answers: string[] | string[][]
): FillBlankExercise {
  const groups = (Array.isArray(answers[0]) ? answers : [answers]) as string[][]
  return {
    id: `${gid}-EX${i}`,
    lessonId: L,
    section: 'textbook-practice',
    type: 'fill-blank',
    prompt,
    textWithBlanks,
    blanks: groups.map((acceptedAnswers, index) => ({ index, acceptedAnswers })),
    targetPattern: gid
  }
}

export const lessonB4L2: Lesson = {
  id: L,
  book: 'B4',
  number: 2,
  titleTraditional: '眼睛、耳朵的饗宴',
  titleSimplified: '眼睛、耳朵的飨宴',
  titlePinyin: 'Yǎnjīng, ěrduǒ de xiǎngyàn',
  titleVi: 'Bữa tiệc cho mắt và tai',
  status: 'available',

  dialogues: [
    [
      line('李雲真', '快一點，打扮好了沒有？遲到的話，音樂廳就不讓我們進去，表演恐怕就看不成了。', '快一点，打扮好了没有？迟到的话，音乐厅就不让我们进去，表演恐怕就看不成了。', 'Kuài yì diǎn, dǎban hǎo le méiyǒu? Chídào de huà, yīnyuètīng jiù bú ràng wǒmen jìnqù, biǎoyǎn kǒngpà jiù kànbùchéng le.', 'Nhanh lên một chút, trang điểm xong chưa? Nếu đến trễ, phòng hòa nhạc sẽ không cho chúng ta vào, e là không xem được buổi biểu diễn mất.'),
      line('白如玉', '好了，好了，馬上好。妳不認為我們應該穿得正式一點嗎？萬一別人都穿得很正式怎麼辦？', '好了，好了，马上好。你不认为我们应该穿得正式一点吗？万一别人都穿得很正式怎么办？', 'Hǎo le, hǎo le, mǎshàng hǎo. Nǐ bú rènwéi wǒmen yīnggāi chuān de zhèngshì yìdiǎn ma? Wànyī biéren dōu chuān de hěn zhèngshì zěnme bàn?', 'Xong rồi, xong rồi, xong ngay đây. Bạn không nghĩ chúng ta nên mặc trang trọng hơn một chút sao? Lỡ người khác ai cũng mặc rất trang trọng thì làm sao?'),
      line('李雲真', '我想只要穿得整齊就可以了。我第一次去看表演的時候，以為要穿非常正式的服裝，沒想到平常的穿著就可以了。', '我想只要穿得整齐就可以了。我第一次去看表演的时候，以为要穿非常正式的服装，没想到平常的穿着就可以了。', 'Wǒ xiǎng zhǐyào chuān de zhěngqí jiù kěyǐ le. Wǒ dì yī cì qù kàn biǎoyǎn de shíhòu, yǐwéi yào chuān fēicháng zhèngshì de fúzhuāng, méi xiǎngdào píngcháng de chuānzhuó jiù kěyǐ le.', 'Mình nghĩ chỉ cần ăn mặc chỉnh tề là được. Lần đầu mình đi xem biểu diễn, cứ tưởng phải mặc trang phục rất trang trọng, không ngờ mặc bình thường cũng được.'),
      line('白如玉', '這是我第一次去，可不能丟臉。', '这是我第一次去，可不能丢脸。', 'Zhè shì wǒ dì yī cì qù, kě bù néng diūliǎn.', 'Đây là lần đầu mình đi, nhất định không được mất mặt.'),
      line('李雲真', '聽我朋友說，有一次他穿了短褲和涼鞋，就被擋在門外了。我同意妳的看法，去看表演時，穿著整齊對演出者也算是一種尊重。', '听我朋友说，有一次他穿了短裤和凉鞋，就被挡在门外了。我同意你的看法，去看表演时，穿着整齐对演出者也算是一种尊重。', 'Tīng wǒ péngyǒu shuō, yǒu yí cì tā chuān le duǎnkù hé liángxié, jiù bèi dǎng zài ménwài le. Wǒ tóngyì nǐ de kànfǎ, qù kàn biǎoyǎn shí, chuānzhuó zhěngqí duì yǎnchūzhě yě suàn shì yì zhǒng zūnzhòng.', 'Nghe bạn mình kể, có lần anh ấy mặc quần short và đi dép sandal nên bị chặn ở ngoài cửa. Mình đồng ý với quan điểm của bạn, khi đi xem biểu diễn, ăn mặc chỉnh tề cũng coi như là một sự tôn trọng đối với người biểu diễn.'),
      line('白如玉', '每個國家的文化都不太一樣，在我的國家，欣賞藝術表演也算是一種社交活動。', '每个国家的文化都不太一样，在我的国家，欣赏艺术表演也算是一种社交活动。', 'Měi ge guójiā de wénhuà dōu bú tài yíyàng, zài wǒ de guójiā, xīnshǎng yìshù biǎoyǎn yě suàn shì yì zhǒng shèjiāo huódòng.', 'Văn hóa mỗi nước không giống nhau lắm, ở nước mình, thưởng thức biểu diễn nghệ thuật cũng được xem là một hoạt động giao lưu xã hội.'),
      line('李雲真', '怎麼說呢？', '怎么说呢？', 'Zěnme shuō ne?', 'Sao lại nói vậy?'),
      line('白如玉', '我們邊走邊說吧，免得遲到就得等中場休息時間才能進去了。準時也是一種禮貌。', '我们边走边说吧，免得迟到就得等中场休息时间才能进去了。准时也是一种礼貌。', 'Wǒmen biān zǒu biān shuō ba, miǎnde chídào jiù děi děng zhōngchǎng xiūxi shíjiān cái néng jìnqù le. Zhǔnshí yě shì yì zhǒng lǐmào.', 'Chúng ta vừa đi vừa nói nhé, kẻo đến trễ lại phải đợi đến giờ nghỉ giữa buổi mới vào được. Đúng giờ cũng là một phép lịch sự.'),
      line('', '（在路上）', '（在路上）', '', '(Trên đường đi)'),
      line('李雲真', '對了，妳剛說的社交活動是什麼意思？', '对了，你刚说的社交活动是什么意思？', 'Duì le, nǐ gāng shuō de shèjiāo huódòng shì shénme yìsi?', 'À này, hoạt động giao lưu xã hội mà bạn vừa nói nghĩa là gì?'),
      line('白如玉', '因為我們沒有夜市，KTV也很少，一般人下班後，晚上能去的地方不多，欣賞藝術活動可以跟朋友或同事聯絡感情。', '因为我们没有夜市，KTV也很少，一般人下班后，晚上能去的地方不多，欣赏艺术活动可以跟朋友或同事联络感情。', 'Yīnwèi wǒmen méiyǒu yèshì, KTV yě hěn shǎo, yìbān rén xiàbān hòu, wǎnshàng néng qù de dìfang bù duō, xīnshǎng yìshù huódòng kěyǐ gēn péngyǒu huò tóngshì liánluò gǎnqíng.', 'Vì ở nước mình không có chợ đêm, KTV cũng ít, người bình thường sau giờ làm buổi tối không có nhiều nơi để đi, thưởng thức hoạt động nghệ thuật có thể cùng bạn bè hoặc đồng nghiệp gắn kết tình cảm.'),
      line('李雲真', '說到聯絡感情，後天我和建國要去看電影，一起去吧？', '说到联络感情，后天我和建国要去看电影，一起去吧？', 'Shuōdào liánluò gǎnqíng, hòutiān wǒ hé Jiànguó yào qù kàn diànyǐng, yìqǐ qù ba?', 'Nhắc đến gắn kết tình cảm, ngày kia mình với Kiến Quốc đi xem phim, cùng đi nhé?'),
      line('白如玉', '妳說的是英文系的林建國嗎？', '你说的是英文系的林建国吗？', 'Nǐ shuō de shì Yīngwén xì de Lín Jiànguó ma?', 'Bạn nói là Lâm Kiến Quốc khoa tiếng Anh à?'),
      line('李雲真', '就是他，你們很熟嗎？', '就是他，你们很熟吗？', 'Jiù shì tā, nǐmen hěn shóu ma?', 'Chính là anh ấy, hai bạn quen thân lắm à?'),
      line('白如玉', '唉！別提了，上次我們好幾個人一起去看電影，他又擤鼻涕，又不停地咳嗽，還忘了關手機。', '唉！别提了，上次我们好几个人一起去看电影，他又擤鼻涕，又不停地咳嗽，还忘了关手机。', 'Āi! Bié tí le, shàngcì wǒmen hǎo jǐ ge rén yìqǐ qù kàn diànyǐng, tā yòu xǐng bítì, yòu bù tíng de késou, hái wàng le guān shǒujī.', 'Haizz! Đừng nhắc nữa, lần trước mấy đứa bọn mình cùng đi xem phim, anh ta vừa hỉ mũi, vừa ho không ngừng, lại còn quên tắt điện thoại.'),
      line('李雲真', '哇！怎麼那麼沒有水準，感冒的話就應該在家休息，看電影時手機應該關機。', '哇！怎么那么没有水准，感冒的话就应该在家休息，看电影时手机应该关机。', 'Wa! Zěnme nàme méiyǒu shuǐzhǔn, gǎnmào de huà jiù yīnggāi zài jiā xiūxi, kàn diànyǐng shí shǒujī yīnggāi guānjī.', 'Trời! Sao lại kém ý thức thế, bị cảm thì nên ở nhà nghỉ ngơi, lúc xem phim điện thoại phải tắt máy.'),
      line('白如玉', '到了！到了！還好還有15分鐘才開始。我先去買一本表演手冊。', '到了！到了！还好还有15分钟才开始。我先去买一本表演手册。', 'Dào le! Dào le! Háihǎo hái yǒu shíwǔ fēnzhōng cái kāishǐ. Wǒ xiān qù mǎi yì běn biǎoyǎn shǒucè.', 'Tới rồi! Tới rồi! May là còn 15 phút nữa mới bắt đầu. Mình đi mua một cuốn chương trình biểu diễn trước.'),
      line('李雲真', '我去一下洗手間，等一下裡面見。', '我去一下洗手间，等一下里面见。', 'Wǒ qù yíxià xǐshǒujiān, děng yíxià lǐmiàn jiàn.', 'Mình đi nhà vệ sinh một chút, lát nữa gặp trong đó nhé.'),
      line('', '（進場後）', '（进场后）', '', '(Sau khi vào khán phòng)'),
      line('白如玉', '妳的手機關了嗎？', '你的手机关了吗？', 'Nǐ de shǒujī guān le ma?', 'Điện thoại của bạn tắt chưa?'),
      line('李雲真', '謝謝妳提醒我，要不然等一下手機響了就糟了。', '谢谢你提醒我，要不然等一下手机响了就糟了。', 'Xièxie nǐ tíxǐng wǒ, yàobùrán děng yíxià shǒujī xiǎng le jiù zāo le.', 'Cảm ơn bạn đã nhắc mình, nếu không lát nữa điện thoại reo lên thì hỏng bét.'),
      line('白如玉', '噓，表演開始了。', '嘘，表演开始了。', 'Xū, biǎoyǎn kāishǐ le.', 'Suỵt, buổi biểu diễn bắt đầu rồi.')
    ]
  ],

  shortReading: {
    traditional:
      '享受藝術的生活\n\n今天是白如玉來台灣以後，第一次到「國家戲劇院」看表演，她覺得非常興奮。她跟李雲真約好了，晚上要一起欣賞一場現代舞的表演。在美國時，白如玉曾經看過一次現代舞的表演。她覺得現代舞很難懂，但是很有意思。另外，李雲真還特別強調，今天晚上表演的團體—「雲門舞集」在台灣幾乎無人不知、無人不曉，千萬別錯過了這個難得的好機會。\n\n「國家音樂廳」在「國家戲劇院」對面，在那裡可以欣賞到各種音樂。白如玉小時候學過鋼琴和小提琴，特別喜歡古典音樂，她打算下次要請李雲真一起來聽音樂。白如玉的父親是畫家，她受到父親的影響也非常喜歡畫畫。除了音樂、舞蹈和繪畫以外，她對文學、建築和電影等藝術都非常有興趣。記得剛來台灣時，她常去參觀寺廟，她認為寺廟最能表現出傳統建築之美。她還聽她的同學高橋健太提過，台南有不少古蹟，其中最值得欣賞的就是台南的寺廟了。百聞不如一見，下次一定要去看看。\n\n由於白如玉的中文進步了不少，除了參觀寺廟以外，她還常去看中文電影。上個週末她看了一部台灣電影，劇情非常特別。她想，導演所要表達的意思是現代人孤單寂寞的感覺吧。男、女主角都是台灣目前最紅的明星，他們的演技不但好，男主角還得了今年金馬影展的最佳男主角獎。\n\n白如玉有時逛街經過台北101大樓附近的商業廣場，或週末去淡水老街附近，都看到不少街頭藝術的演出。在我們的生活中仔細留意的話，處處都是藝術，捷運站或公園裡也有不少裝置藝術可以欣賞。如果說食物能填飽我們的肚子，滿足我們的口腹之慾的話，那麼藝術就是眼睛和耳朵最豐盛的饗宴了。',
    simplified:
      '享受艺术的生活\n\n今天是白如玉来台湾以后，第一次到「国家戏剧院」看表演，她觉得非常兴奋。她跟李云真约好了，晚上要一起欣赏一场现代舞的表演。在美国时，白如玉曾经看过一次现代舞的表演。她觉得现代舞很难懂，但是很有意思。另外，李云真还特别强调，今天晚上表演的团体—「云门舞集」在台湾几乎无人不知、无人不晓，千万别错过了这个难得的好机会。\n\n「国家音乐厅」在「国家戏剧院」对面，在那里可以欣赏到各种音乐。白如玉小时候学过钢琴和小提琴，特别喜欢古典音乐，她打算下次要请李云真一起来听音乐。白如玉的父亲是画家，她受到父亲的影响也非常喜欢画画。除了音乐、舞蹈和绘画以外，她对文学、建筑和电影等艺术都非常有兴趣。记得刚来台湾时，她常去参观寺庙，她认为寺庙最能表现出传统建筑之美。她还听她的同学高桥健太提过，台南有不少古迹，其中最值得欣赏的就是台南的寺庙了。百闻不如一见，下次一定要去看看。\n\n由于白如玉的中文进步了不少，除了参观寺庙以外，她还常去看中文电影。上个周末她看了一部台湾电影，剧情非常特别。她想，导演所要表达的意思是现代人孤单寂寞的感觉吧。男、女主角都是台湾目前最红的明星，他们的演技不但好，男主角还得了今年金马影展的最佳男主角奖。\n\n白如玉有时逛街经过台北101大楼附近的商业广场，或周末去淡水老街附近，都看到不少街头艺术的演出。在我们的生活中仔细留意的话，处处都是艺术，捷运站或公园里也有不少装置艺术可以欣赏。如果说食物能填饱我们的肚子，满足我们的口腹之欲的话，那么艺术就是眼睛和耳朵最丰盛的飨宴了。',
    vietnamese:
      'Tận hưởng cuộc sống nghệ thuật\n\nHôm nay là lần đầu tiên Bạch Như Ngọc đến "Nhà hát Quốc gia" xem biểu diễn kể từ khi đến Đài Loan, cô cảm thấy rất phấn khích. Cô đã hẹn với Lý Vân Chân, tối nay cùng nhau thưởng thức một buổi biểu diễn múa đương đại. Hồi ở Mỹ, Như Ngọc từng xem một buổi múa đương đại. Cô thấy múa đương đại rất khó hiểu nhưng rất thú vị. Ngoài ra, Vân Chân còn đặc biệt nhấn mạnh rằng nhóm biểu diễn tối nay — "Vân Môn Vũ Tập" — ở Đài Loan hầu như ai cũng biết, ai cũng hay, nhất định đừng bỏ lỡ cơ hội tốt hiếm có này.\n\n"Phòng hòa nhạc Quốc gia" nằm đối diện "Nhà hát Quốc gia", ở đó có thể thưởng thức đủ loại âm nhạc. Hồi nhỏ Như Ngọc từng học piano và violin, đặc biệt thích nhạc cổ điển, cô định lần sau mời Vân Chân cùng đến nghe nhạc. Bố của Như Ngọc là họa sĩ, cô chịu ảnh hưởng của bố nên cũng rất thích vẽ tranh. Ngoài âm nhạc, múa và hội họa, cô còn rất hứng thú với văn học, kiến trúc và điện ảnh. Nhớ lúc mới đến Đài Loan, cô thường đi tham quan đền miếu, cô cho rằng đền miếu thể hiện được vẻ đẹp của kiến trúc truyền thống nhất. Cô còn nghe bạn học Takahashi Kenta kể, ở Đài Nam có không ít di tích cổ, trong đó đáng thưởng thức nhất chính là các ngôi đền ở Đài Nam. Trăm nghe không bằng một thấy, lần sau nhất định phải đến xem.\n\nDo tiếng Trung của Như Ngọc tiến bộ khá nhiều, ngoài tham quan đền miếu, cô còn thường đi xem phim Trung văn. Cuối tuần trước cô xem một bộ phim Đài Loan, cốt truyện rất đặc biệt. Cô nghĩ, điều mà đạo diễn muốn truyền tải có lẽ là cảm giác cô đơn quạnh quẽ của con người hiện đại. Nam nữ chính đều là những ngôi sao đang nổi nhất Đài Loan hiện nay, diễn xuất của họ không những giỏi, nam chính còn đoạt giải Nam chính xuất sắc nhất của Liên hoan phim Kim Mã năm nay.\n\nThỉnh thoảng Như Ngọc đi dạo phố, ngang qua quảng trường thương mại gần tòa nhà Đài Bắc 101, hoặc cuối tuần đến khu Phố cổ Đạm Thủy, đều thấy không ít buổi biểu diễn nghệ thuật đường phố. Nếu để ý kỹ trong cuộc sống, nơi nơi đều là nghệ thuật, trong ga tàu điện ngầm hay công viên cũng có không ít tác phẩm nghệ thuật sắp đặt để thưởng thức. Nếu nói thức ăn có thể làm no bụng, thỏa mãn thú vui ăn uống của chúng ta, thì nghệ thuật chính là bữa tiệc thịnh soạn nhất cho đôi mắt và đôi tai.'
  },

  phrases: [
    { group: 'vocab1', phraseTraditional: '看不成', phraseSimplified: '看不成', pinyin: 'kànbùchéng', meaningVi: 'không xem được (xem không thành)' },
    { group: 'vocab1', phraseTraditional: '聯絡感情', phraseSimplified: '联络感情', pinyin: 'liánluò gǎnqíng', meaningVi: 'gắn kết tình cảm, làm thân với nhau' },
    { group: 'vocab1', phraseTraditional: '擤鼻涕', phraseSimplified: '擤鼻涕', pinyin: 'xǐng bítì', meaningVi: 'hỉ mũi' },
    { group: 'vocab2', phraseTraditional: '國家戲劇院', phraseSimplified: '国家戏剧院', pinyin: 'Guójiā Xìjùyuàn', meaningVi: 'Nhà hát Quốc gia (tên riêng)' },
    { group: 'vocab2', phraseTraditional: '雲門舞集', phraseSimplified: '云门舞集', pinyin: 'Yúnmén Wǔjí', meaningVi: 'Vân Môn Vũ Tập (Cloud Gate Dance Theatre, tên riêng)' },
    { group: 'vocab2', phraseTraditional: '國家音樂廳', phraseSimplified: '国家音乐厅', pinyin: 'Guójiā Yīnyuètīng', meaningVi: 'Phòng hòa nhạc Quốc gia (tên riêng)' },
    { group: 'vocab2', phraseTraditional: '金馬影展', phraseSimplified: '金马影展', pinyin: 'Jīnmǎ Yǐngzhǎn', meaningVi: 'Liên hoan phim Kim Mã (tên riêng)' },
    { group: 'vocab2', phraseTraditional: '現代舞', phraseSimplified: '现代舞', pinyin: 'xiàndài wǔ', meaningVi: 'múa đương đại' },
    { group: 'vocab2', phraseTraditional: '無人不知、無人不曉', phraseSimplified: '无人不知、无人不晓', pinyin: 'wúrén bùzhī, wúrén bùxiǎo', meaningVi: 'ai ai cũng biết' },
    { group: 'vocab2', phraseTraditional: '百聞不如一見', phraseSimplified: '百闻不如一见', pinyin: 'bǎiwén bùrú yíjiàn', meaningVi: 'trăm nghe không bằng một thấy' },
    { group: 'vocab2', phraseTraditional: '老街', phraseSimplified: '老街', pinyin: 'lǎojiē', meaningVi: 'phố cổ' },
    { group: 'vocab2', phraseTraditional: '街頭藝術', phraseSimplified: '街头艺术', pinyin: 'jiētóu yìshù', meaningVi: 'nghệ thuật đường phố' },
    { group: 'vocab2', phraseTraditional: '裝置藝術', phraseSimplified: '装置艺术', pinyin: 'zhuāngzhì yìshù', meaningVi: 'nghệ thuật sắp đặt' },
    { group: 'vocab2', phraseTraditional: '填飽', phraseSimplified: '填饱', pinyin: 'tiánbǎo', meaningVi: 'làm no (bụng)' },
    { group: 'vocab2', phraseTraditional: '口腹之慾', phraseSimplified: '口腹之欲', pinyin: 'kǒufù zhīyù', meaningVi: 'thú vui ăn uống, cái thèm của khẩu vị' }
  ],

  vocab: [
    // 生詞一（編號 2–33；1 là tên người 李雲真，không liệt kê）
    word(1, 'vocab1', 1, '眼睛', '眼睛', 'yǎnjīng', ['N'], 'mắt', 'eye', { traditional: '她有一雙又大又亮的眼睛。', simplified: '她有一双又大又亮的眼睛。', vietnamese: 'Cô ấy có đôi mắt vừa to vừa sáng.' }, { traditional: '看電腦太久，眼睛會很累。', simplified: '看电脑太久，眼睛会很累。', vietnamese: 'Nhìn máy tính quá lâu thì mắt sẽ rất mỏi.' }),
    word(2, 'vocab1', 2, '耳朵', '耳朵', 'ěrduo', ['N'], 'tai', 'ear', { traditional: '他的耳朵很靈，一點小聲音都聽得到。', simplified: '他的耳朵很灵，一点小声音都听得到。', vietnamese: 'Tai anh ấy rất thính, âm thanh nhỏ nào cũng nghe được.' }, { traditional: '音樂開得太大聲，我的耳朵都痛了。', simplified: '音乐开得太大声，我的耳朵都痛了。', vietnamese: 'Nhạc mở quá to, tai mình đau cả lên.' }),
    word(3, 'vocab1', 3, '饗宴', '飨宴', 'xiǎngyàn', ['N'], 'bữa tiệc lớn, yến tiệc', 'feast', { traditional: '藝術就是眼睛和耳朵最豐盛的饗宴了。', simplified: '艺术就是眼睛和耳朵最丰盛的飨宴了。', vietnamese: 'Nghệ thuật chính là bữa tiệc thịnh soạn nhất cho đôi mắt và đôi tai.' }, { traditional: '這場演唱會是一場聽覺的饗宴。', simplified: '这场演唱会是一场听觉的飨宴。', vietnamese: 'Buổi hòa nhạc này là một bữa tiệc cho thính giác.' }),
    word(4, 'vocab1', 4, '打扮', '打扮', 'dǎban', ['V'], 'trang điểm, ăn diện', 'to put on makeup', { traditional: '快一點，打扮好了沒有？', simplified: '快一点，打扮好了没有？', vietnamese: 'Nhanh lên một chút, trang điểm xong chưa?' }, { traditional: '她每次出門都要打扮很久。', simplified: '她每次出门都要打扮很久。', vietnamese: 'Mỗi lần ra ngoài cô ấy đều phải trang điểm rất lâu.' }),
    word(5, 'vocab1', 5, '音樂廳', '音乐厅', 'yīnyuètīng', ['N'], 'phòng hòa nhạc', 'music hall, concert hall (廳 -tīng, hall)', { traditional: '遲到的話，音樂廳就不讓我們進去。', simplified: '迟到的话，音乐厅就不让我们进去。', vietnamese: 'Nếu đến trễ, phòng hòa nhạc sẽ không cho chúng ta vào.' }, { traditional: '這座音樂廳可以坐兩千個人。', simplified: '这座音乐厅可以坐两千个人。', vietnamese: 'Phòng hòa nhạc này có thể chứa hai nghìn người.' }),
    word(6, 'vocab1', 6, '表演', '表演', 'biǎoyǎn', ['N', 'V'], 'buổi biểu diễn; biểu diễn', 'performance; to perform', { traditional: '表演恐怕就看不成了。', simplified: '表演恐怕就看不成了。', vietnamese: 'E là không xem được buổi biểu diễn mất.' }, { traditional: '孩子們在晚會上表演唱歌和跳舞。', simplified: '孩子们在晚会上表演唱歌和跳舞。', vietnamese: 'Bọn trẻ biểu diễn hát và múa trong buổi dạ hội.' }),
    word(7, 'vocab1', 7, '整齊', '整齐', 'zhěngqí', ['Vs'], 'chỉnh tề, gọn gàng', 'neat', { traditional: '我想只要穿得整齊就可以了。', simplified: '我想只要穿得整齐就可以了。', vietnamese: 'Mình nghĩ chỉ cần ăn mặc chỉnh tề là được.' }, { traditional: '他的房間總是收拾得很整齊。', simplified: '他的房间总是收拾得很整齐。', vietnamese: 'Phòng của anh ấy lúc nào cũng dọn dẹp gọn gàng.' }),
    word(8, 'vocab1', 8, '穿著', '穿着', 'chuānzhuó', ['N'], 'cách ăn mặc, trang phục', 'attire', { traditional: '平常的穿著就可以了。', simplified: '平常的穿着就可以了。', vietnamese: 'Trang phục bình thường là được.' }, { traditional: '面試的時候，穿著要整齊大方。', simplified: '面试的时候，穿着要整齐大方。', vietnamese: 'Khi đi phỏng vấn, trang phục phải chỉnh tề, lịch sự.' }),
    word(9, 'vocab1', 9, '丟臉', '丢脸', 'diūliǎn', ['Vs', 'V-sep'], 'mất mặt, xấu hổ', 'to lose face, to be embarrassed', { traditional: '這是我第一次去，可不能丟臉。', simplified: '这是我第一次去，可不能丢脸。', vietnamese: 'Đây là lần đầu mình đi, nhất định không được mất mặt.' }, { traditional: '考試作弊被發現，真丟臉！', simplified: '考试作弊被发现，真丢脸！', vietnamese: 'Gian lận thi cử bị phát hiện, thật mất mặt!' }),
    word(10, 'vocab1', 10, '短褲', '短裤', 'duǎnkù', ['N'], 'quần short', 'shorts', { traditional: '有一次他穿了短褲和涼鞋，就被擋在門外了。', simplified: '有一次他穿了短裤和凉鞋，就被挡在门外了。', vietnamese: 'Có lần anh ấy mặc quần short và dép sandal nên bị chặn ở ngoài cửa.' }, { traditional: '夏天很熱，很多人都穿短褲。', simplified: '夏天很热，很多人都穿短裤。', vietnamese: 'Mùa hè nóng, nhiều người mặc quần short.' }),
    word(11, 'vocab1', 11, '涼鞋', '凉鞋', 'liángxié', ['N'], 'dép xăng-đan, dép quai hậu', 'sandals', { traditional: '夏天我喜歡穿涼鞋。', simplified: '夏天我喜欢穿凉鞋。', vietnamese: 'Mùa hè mình thích đi dép sandal.' }, { traditional: '這雙涼鞋走起來很舒服。', simplified: '这双凉鞋走起来很舒服。', vietnamese: 'Đôi dép sandal này đi rất thoải mái.' }),
    word(12, 'vocab1', 12, '擋', '挡', 'dǎng', ['V'], 'chặn, cản', 'to block', { traditional: '他被擋在門外了。', simplified: '他被挡在门外了。', vietnamese: 'Anh ấy bị chặn ở ngoài cửa.' }, { traditional: '前面的人太高了，擋住了我的視線。', simplified: '前面的人太高了，挡住了我的视线。', vietnamese: 'Người phía trước cao quá, che mất tầm nhìn của mình.' }),
    word(13, 'vocab1', 13, '演出者', '演出者', 'yǎnchūzhě', ['N'], 'người biểu diễn', 'performer (演出 yǎnchū, to perform; 者 -zhě, person)', { traditional: '穿著整齊對演出者也算是一種尊重。', simplified: '穿着整齐对演出者也算是一种尊重。', vietnamese: 'Ăn mặc chỉnh tề cũng coi như là một sự tôn trọng đối với người biểu diễn.' }, { traditional: '演出者在舞台上緊張得手心流汗。', simplified: '演出者在舞台上紧张得手心流汗。', vietnamese: 'Người biểu diễn căng thẳng đến đổ mồ hôi tay trên sân khấu.' }),
    word(14, 'vocab1', 14, '尊重', '尊重', 'zūnzhòng', ['Vst'], 'tôn trọng', 'to respect', { traditional: '穿著整齊對演出者也算是一種尊重。', simplified: '穿着整齐对演出者也算是一种尊重。', vietnamese: 'Ăn mặc chỉnh tề cũng coi như là một sự tôn trọng đối với người biểu diễn.' }, { traditional: '我們應該尊重每個人的不同想法。', simplified: '我们应该尊重每个人的不同想法。', vietnamese: 'Chúng ta nên tôn trọng suy nghĩ khác nhau của mỗi người.' }),
    word(15, 'vocab1', 15, '社交', '社交', 'shèjiāo', ['N'], 'giao lưu xã hội, giao tiếp', 'socialization', { traditional: '欣賞藝術表演也算是一種社交活動。', simplified: '欣赏艺术表演也算是一种社交活动。', vietnamese: 'Thưởng thức biểu diễn nghệ thuật cũng được xem là một hoạt động giao lưu xã hội.' }, { traditional: '他很喜歡社交，朋友很多。', simplified: '他很喜欢社交，朋友很多。', vietnamese: 'Anh ấy rất thích giao lưu, bạn bè rất nhiều.' }),
    word(16, 'vocab1', 16, '免得', '免得', 'miǎnde', ['Conj'], 'kẻo, để khỏi', 'lest, so as not to, to avoid', { traditional: '我們邊走邊說吧，免得遲到。', simplified: '我们边走边说吧，免得迟到。', vietnamese: 'Chúng ta vừa đi vừa nói nhé, kẻo đến trễ.' }, { traditional: '出門帶把傘吧，免得被雨淋濕。', simplified: '出门带把伞吧，免得被雨淋湿。', vietnamese: 'Ra ngoài mang theo cái ô đi, kẻo bị mưa ướt.' }),
    word(17, 'vocab1', 17, '中場', '中场', 'zhōngchǎng', ['N'], 'giờ nghỉ giữa buổi (giải lao)', 'intermission, halftime', { traditional: '免得遲到就得等中場休息時間才能進去了。', simplified: '免得迟到就得等中场休息时间才能进去了。', vietnamese: 'Kẻo đến trễ lại phải đợi đến giờ nghỉ giữa buổi mới vào được.' }, { traditional: '足球比賽中場休息的時候，大家去買飲料。', simplified: '足球比赛中场休息的时候，大家去买饮料。', vietnamese: 'Lúc giải lao giữa trận bóng đá, mọi người đi mua đồ uống.' }),
    word(18, 'vocab1', 18, '準時', '准时', 'zhǔnshí', ['Vs'], 'đúng giờ', 'to be punctual, on time', { traditional: '準時也是一種禮貌。', simplified: '准时也是一种礼貌。', vietnamese: 'Đúng giờ cũng là một phép lịch sự.' }, { traditional: '老師要求大家明天早上八點準時到。', simplified: '老师要求大家明天早上八点准时到。', vietnamese: 'Thầy giáo yêu cầu mọi người sáng mai tám giờ phải có mặt đúng giờ.' }),
    word(19, 'vocab1', 19, '禮貌', '礼貌', 'lǐmào', ['N'], 'lễ phép, phép lịch sự', 'courtesy', { traditional: '準時也是一種禮貌。', simplified: '准时也是一种礼貌。', vietnamese: 'Đúng giờ cũng là một phép lịch sự.' }, { traditional: '看到老師要有禮貌地打招呼。', simplified: '看到老师要有礼貌地打招呼。', vietnamese: 'Gặp thầy cô phải chào hỏi lễ phép.' }),
    word(20, 'vocab1', 20, '或', '或', 'huò', ['Conj'], 'hoặc (trang trọng)', 'or (formal)', { traditional: '可以跟朋友或同事聯絡感情。', simplified: '可以跟朋友或同事联络感情。', vietnamese: 'Có thể cùng bạn bè hoặc đồng nghiệp gắn kết tình cảm.' }, { traditional: '星期六或星期天我都有空。', simplified: '星期六或星期天我都有空。', vietnamese: 'Thứ Bảy hoặc Chủ nhật mình đều rảnh.' }),
    word(21, 'vocab1', 21, '熟', '熟', 'shóu', ['Vs'], 'quen thân, thân thuộc', 'to be familiar with, to be close to somebody', { traditional: '你們很熟嗎？', simplified: '你们很熟吗？', vietnamese: 'Hai bạn quen thân lắm à?' }, { traditional: '我跟他不太熟，沒說過幾句話。', simplified: '我跟他不太熟，没说过几句话。', vietnamese: 'Mình với anh ấy không thân lắm, chưa nói với nhau được mấy câu.' }),
    word(22, 'vocab1', 22, '提', '提', 'tí', ['V'], 'nhắc đến, đề cập', 'to bring up, mention', { traditional: '唉！別提了。', simplified: '唉！别提了。', vietnamese: 'Haizz! Đừng nhắc nữa.' }, { traditional: '他沒有提這件事，所以我不知道。', simplified: '他没有提这件事，所以我不知道。', vietnamese: 'Anh ấy không nhắc đến chuyện này nên mình không biết.' }),
    word(23, 'vocab1', 23, '咳嗽', '咳嗽', 'késòu', ['Vi'], 'ho', 'to cough', { traditional: '他又不停地咳嗽。', simplified: '他又不停地咳嗽。', vietnamese: 'Anh ta ho không ngừng.' }, { traditional: '我感冒了，一直咳嗽。', simplified: '我感冒了，一直咳嗽。', vietnamese: 'Mình bị cảm, cứ ho mãi.' }),
    word(24, 'vocab1', 24, '關', '关', 'guān', ['V'], 'đóng, tắt', 'to close, shut off', { traditional: '妳的手機關了嗎？', simplified: '你的手机关了吗？', vietnamese: 'Điện thoại của bạn tắt chưa?' }, { traditional: '離開房間的時候，請記得關燈。', simplified: '离开房间的时候，请记得关灯。', vietnamese: 'Khi rời phòng, nhớ tắt đèn.' }),
    word(25, 'vocab1', 25, '哇', '哇', 'wa', ['Ptc'], 'ôi, trời (thán từ)', 'yikes, oh no', { traditional: '哇，這裡的風景真美！', simplified: '哇，这里的风景真美！', vietnamese: 'Ôi, phong cảnh ở đây đẹp quá!' }, { traditional: '哇，你怎麼買了這麼多東西？', simplified: '哇，你怎么买了这么多东西？', vietnamese: 'Ối, sao bạn mua nhiều đồ thế?' }),
    word(26, 'vocab1', 26, '水準', '水准', 'shuǐzhǔn', ['N'], 'trình độ, đẳng cấp, ý thức', 'class, cultural standard', { traditional: '怎麼那麼沒有水準！', simplified: '怎么那么没有水准！', vietnamese: 'Sao lại kém ý thức thế!' }, { traditional: '這家餐廳的服務水準很高。', simplified: '这家餐厅的服务水准很高。', vietnamese: 'Trình độ phục vụ của nhà hàng này rất cao.' }),
    word(27, 'vocab1', 27, '手冊', '手册', 'shǒucè', ['N'], 'sổ tay, tập chương trình', 'programme, manual', { traditional: '我先去買一本表演手冊。', simplified: '我先去买一本表演手册。', vietnamese: 'Mình đi mua một cuốn chương trình biểu diễn trước.' }, { traditional: '新同事會拿到一本員工手冊。', simplified: '新同事会拿到一本员工手册。', vietnamese: 'Đồng nghiệp mới sẽ nhận được một cuốn sổ tay nhân viên.' }),
    word(28, 'vocab1', 28, '洗手間', '洗手间', 'xǐshǒujiān', ['N'], 'nhà vệ sinh', 'restroom (間 -jiān, part of 房間, room)', { traditional: '我去一下洗手間。', simplified: '我去一下洗手间。', vietnamese: 'Mình đi nhà vệ sinh một chút.' }, { traditional: '請問洗手間在哪裡？', simplified: '请问洗手间在哪里？', vietnamese: 'Xin hỏi nhà vệ sinh ở đâu ạ?' }),
    word(29, 'vocab1', 29, '提醒', '提醒', 'tíxǐng', ['V'], 'nhắc nhở', 'to remind', { traditional: '謝謝妳提醒我。', simplified: '谢谢你提醒我。', vietnamese: 'Cảm ơn bạn đã nhắc mình.' }, { traditional: '請提醒我明天要交報告。', simplified: '请提醒我明天要交报告。', vietnamese: 'Xin hãy nhắc mình mai phải nộp báo cáo.' }),
    word(30, 'vocab1', 30, '響', '响', 'xiǎng', ['Vp'], 'kêu, reo, vang', 'to sound', { traditional: '要不然等一下手機響了就糟了。', simplified: '要不然等一下手机响了就糟了。', vietnamese: 'Nếu không lát nữa điện thoại reo lên thì hỏng bét.' }, { traditional: '上課的時候，他的手機突然響了。', simplified: '上课的时候，他的手机突然响了。', vietnamese: 'Đang học, điện thoại của anh ấy bỗng reo lên.' }),
    word(31, 'vocab1', 31, '糟', '糟', 'zāo', ['Vs'], 'tệ, hỏng bét', 'awful', { traditional: '要不然等一下手機響了就糟了。', simplified: '要不然等一下手机响了就糟了。', vietnamese: 'Nếu không lát nữa điện thoại reo lên thì hỏng bét.' }, { traditional: '糟了，我忘了帶錢包！', simplified: '糟了，我忘了带钱包！', vietnamese: 'Hỏng rồi, mình quên mang ví!' }),
    word(32, 'vocab1', 32, '噓', '嘘', 'xū', ['Ptc'], 'suỵt (ra hiệu im lặng)', 'Shh, to hush', { traditional: '噓，表演開始了。', simplified: '嘘，表演开始了。', vietnamese: 'Suỵt, buổi biểu diễn bắt đầu rồi.' }, { traditional: '噓，小聲一點，寶寶睡著了。', simplified: '嘘，小声一点，宝宝睡着了。', vietnamese: 'Suỵt, nhỏ tiếng thôi, em bé ngủ rồi.' }),

    // 生詞二（編號 1–31；#26 或 trùng với 生詞一 #21）
    word(33, 'vocab2', 1, '場', '场', 'chǎng', ['M'], 'buổi, màn (lượng từ cho buổi biểu diễn)', 'measure word for performances', { traditional: '晚上要一起欣賞一場現代舞的表演。', simplified: '晚上要一起欣赏一场现代舞的表演。', vietnamese: 'Tối nay cùng nhau thưởng thức một buổi biểu diễn múa đương đại.' }, { traditional: '昨天我看了一場很精彩的球賽。', simplified: '昨天我看了一场很精彩的球赛。', vietnamese: 'Hôm qua mình xem một trận bóng rất hay.' }),
    word(34, 'vocab2', 2, '強調', '强调', 'qiángdiào', ['V'], 'nhấn mạnh', 'to stress', { traditional: '李雲真還特別強調，今天晚上表演的團體在台灣幾乎無人不知、無人不曉。', simplified: '李云真还特别强调，今天晚上表演的团体在台湾几乎无人不知、无人不晓。', vietnamese: 'Vân Chân còn đặc biệt nhấn mạnh nhóm biểu diễn tối nay ở Đài Loan hầu như ai cũng biết.' }, { traditional: '老師強調這次考試很重要。', simplified: '老师强调这次考试很重要。', vietnamese: 'Thầy giáo nhấn mạnh kỳ thi lần này rất quan trọng.' }),
    word(35, 'vocab2', 3, '團體', '团体', 'tuántǐ', ['N'], 'nhóm, đoàn thể', 'group', { traditional: '今天晚上表演的團體在台灣幾乎無人不知、無人不曉。', simplified: '今天晚上表演的团体在台湾几乎无人不知、无人不晓。', vietnamese: 'Nhóm biểu diễn tối nay ở Đài Loan hầu như ai cũng biết.' }, { traditional: '這個團體每年都會去幫助山區的孩子。', simplified: '这个团体每年都会去帮助山区的孩子。', vietnamese: 'Nhóm này hằng năm đều đi giúp đỡ trẻ em vùng núi.' }),
    word(36, 'vocab2', 4, '千萬', '千万', 'qiānwàn', ['Adv'], 'nhất định (phải/đừng)', 'by all means', { traditional: '千萬別錯過了這個難得的好機會。', simplified: '千万别错过了这个难得的好机会。', vietnamese: 'Nhất định đừng bỏ lỡ cơ hội tốt hiếm có này.' }, { traditional: '路上車子很多，千萬要小心。', simplified: '路上车子很多，千万要小心。', vietnamese: 'Trên đường xe nhiều, nhất định phải cẩn thận.' }),
    word(37, 'vocab2', 5, '鋼琴', '钢琴', 'gāngqín', ['N'], 'đàn piano', 'piano', { traditional: '白如玉小時候學過鋼琴和小提琴。', simplified: '白如玉小时候学过钢琴和小提琴。', vietnamese: 'Hồi nhỏ Như Ngọc từng học piano và violin.' }, { traditional: '她從五歲開始學彈鋼琴。', simplified: '她从五岁开始学弹钢琴。', vietnamese: 'Cô ấy bắt đầu học đàn piano từ năm tuổi.' }),
    word(38, 'vocab2', 6, '小提琴', '小提琴', 'xiǎotíqín', ['N'], 'đàn violin', 'violin', { traditional: '白如玉小時候學過鋼琴和小提琴。', simplified: '白如玉小时候学过钢琴和小提琴。', vietnamese: 'Hồi nhỏ Như Ngọc từng học piano và violin.' }, { traditional: '他拉小提琴拉得很好聽。', simplified: '他拉小提琴拉得很好听。', vietnamese: 'Anh ấy kéo violin rất hay.' }),
    word(39, 'vocab2', 7, '古典', '古典', 'gǔdiǎn', ['Vs'], 'cổ điển', 'classical', { traditional: '她特別喜歡古典音樂。', simplified: '她特别喜欢古典音乐。', vietnamese: 'Cô đặc biệt thích nhạc cổ điển.' }, { traditional: '我開車的時候喜歡聽古典音樂。', simplified: '我开车的时候喜欢听古典音乐。', vietnamese: 'Khi lái xe mình thích nghe nhạc cổ điển.' }),
    word(40, 'vocab2', 8, '畫家', '画家', 'huàjiā', ['N'], 'họa sĩ', 'painter', { traditional: '白如玉的父親是畫家。', simplified: '白如玉的父亲是画家。', vietnamese: 'Bố của Như Ngọc là họa sĩ.' }, { traditional: '這位畫家的作品在很多國家展覽過。', simplified: '这位画家的作品在很多国家展览过。', vietnamese: 'Tác phẩm của họa sĩ này đã được triển lãm ở nhiều nước.' }),
    word(41, 'vocab2', 9, '畫', '画', 'huà', ['V', 'N'], 'vẽ; bức tranh', 'to paint; painting', { traditional: '她受到父親的影響也非常喜歡畫畫。', simplified: '她受到父亲的影响也非常喜欢画画。', vietnamese: 'Cô chịu ảnh hưởng của bố nên cũng rất thích vẽ tranh.' }, { traditional: '牆上掛著一幅很漂亮的畫。', simplified: '墙上挂着一幅很漂亮的画。', vietnamese: 'Trên tường treo một bức tranh rất đẹp.' }),
    word(42, 'vocab2', 10, '舞蹈', '舞蹈', 'wǔdǎo', ['N'], 'múa, khiêu vũ', 'dance', { traditional: '除了音樂、舞蹈和繪畫以外，她對文學、建築和電影等藝術都非常有興趣。', simplified: '除了音乐、舞蹈和绘画以外，她对文学、建筑和电影等艺术都非常有兴趣。', vietnamese: 'Ngoài âm nhạc, múa và hội họa, cô còn rất hứng thú với văn học, kiến trúc và điện ảnh.' }, { traditional: '她從小學習舞蹈，現在是舞蹈老師。', simplified: '她从小学习舞蹈，现在是舞蹈老师。', vietnamese: 'Cô ấy học múa từ nhỏ, bây giờ là giáo viên dạy múa.' }),
    word(43, 'vocab2', 11, '文學', '文学', 'wénxué', ['N'], 'văn học', 'literature', { traditional: '我對中國古典文學很有興趣。', simplified: '我对中国古典文学很有兴趣。', vietnamese: 'Mình rất hứng thú với văn học cổ điển Trung Quốc.' }, { traditional: '他大學念的是英國文學。', simplified: '他大学念的是英国文学。', vietnamese: 'Đại học anh ấy học văn học Anh.' }),
    word(44, 'vocab2', 12, '繪畫', '绘画', 'huìhuà', ['N'], 'hội họa, việc vẽ tranh', '(act of) painting, drawing', { traditional: '繪畫可以讓人放鬆心情。', simplified: '绘画可以让人放松心情。', vietnamese: 'Vẽ tranh có thể giúp con người thư giãn.' }, { traditional: '這所學校有繪畫和音樂兩個班。', simplified: '这所学校有绘画和音乐两个班。', vietnamese: 'Trường này có hai lớp là hội họa và âm nhạc.' }),
    word(45, 'vocab2', 13, '等', '等', 'děng', ['Ptc'], 'v.v., vân vân', 'etc., and so forth', { traditional: '她對文學、建築和電影等藝術都非常有興趣。', simplified: '她对文学、建筑和电影等艺术都非常有兴趣。', vietnamese: 'Cô rất hứng thú với các loại hình nghệ thuật như văn học, kiến trúc và điện ảnh.' }, { traditional: '超市裡有水果、蔬菜、肉類等各種食物。', simplified: '超市里有水果、蔬菜、肉类等各种食物。', vietnamese: 'Trong siêu thị có trái cây, rau, thịt v.v. đủ loại thực phẩm.' }),
    word(46, 'vocab2', 14, '寺廟', '寺庙', 'sìmiào', ['N'], 'đền miếu, chùa chiền', 'temple', { traditional: '她認為寺廟最能表現出傳統建築之美。', simplified: '她认为寺庙最能表现出传统建筑之美。', vietnamese: 'Cô cho rằng đền miếu thể hiện được vẻ đẹp của kiến trúc truyền thống nhất.' }, { traditional: '台灣的寺廟在過年的時候特別熱鬧。', simplified: '台湾的寺庙在过年的时候特别热闹。', vietnamese: 'Đền miếu ở Đài Loan đặc biệt náo nhiệt vào dịp Tết.' }),
    word(47, 'vocab2', 15, '表現', '表现', 'biǎoxiàn', ['V', 'N'], 'thể hiện, biểu hiện', 'to manifest, express; manifestation, expression', { traditional: '寺廟最能表現出傳統建築之美。', simplified: '寺庙最能表现出传统建筑之美。', vietnamese: 'Đền miếu thể hiện được vẻ đẹp của kiến trúc truyền thống nhất.' }, { traditional: '這次考試他表現得很好。', simplified: '这次考试他表现得很好。', vietnamese: 'Kỳ thi lần này anh ấy thể hiện rất tốt.' }),
    word(48, 'vocab2', 16, '之', '之', 'zhī', ['Ptc'], 'của (văn ngôn, tương đương 的)', 'of (from classical Chinese, roughly equivalent to the modern Chinese 的)', { traditional: '寺廟最能表現出傳統建築之美。', simplified: '寺庙最能表现出传统建筑之美。', vietnamese: 'Đền miếu thể hiện được vẻ đẹp của kiến trúc truyền thống nhất.' }, { traditional: '台灣有「美食王國」之稱。', simplified: '台湾有「美食王国」之称。', vietnamese: 'Đài Loan có danh xưng "vương quốc ẩm thực".' }),
    word(49, 'vocab2', 17, '劇情', '剧情', 'jùqíng', ['N'], 'cốt truyện, nội dung phim', 'story, plot, storyline', { traditional: '那部台灣電影劇情非常特別。', simplified: '那部台湾电影剧情非常特别。', vietnamese: 'Bộ phim Đài Loan đó có cốt truyện rất đặc biệt.' }, { traditional: '這部電影的劇情很感人。', simplified: '这部电影的剧情很感人。', vietnamese: 'Cốt truyện của bộ phim này rất cảm động.' }),
    word(50, 'vocab2', 18, '導演', '导演', 'dǎoyǎn', ['N'], 'đạo diễn', 'director (movies)', { traditional: '導演所要表達的意思是現代人孤單寂寞的感覺吧。', simplified: '导演所要表达的意思是现代人孤单寂寞的感觉吧。', vietnamese: 'Điều đạo diễn muốn truyền tải có lẽ là cảm giác cô đơn của con người hiện đại.' }, { traditional: '那位導演拍過很多得獎的電影。', simplified: '那位导演拍过很多得奖的电影。', vietnamese: 'Vị đạo diễn đó đã quay nhiều bộ phim đoạt giải.' }),
    word(51, 'vocab2', 19, '所', '所', 'suǒ', ['Ptc'], 'trợ từ đánh dấu động từ (đứng trước động từ)', 'a verbal marker (marking what comes after as a verb)', { traditional: '導演所要表達的意思。', simplified: '导演所要表达的意思。', vietnamese: 'Điều mà đạo diễn muốn truyền tải.' }, { traditional: '這就是我昨天所說的那本書。', simplified: '这就是我昨天所说的那本书。', vietnamese: 'Đây chính là cuốn sách mà hôm qua mình nói đến.' }),
    word(52, 'vocab2', 20, '紅', '红', 'hóng', ['Vs'], 'nổi tiếng, đang hot (ca sĩ, diễn viên)', 'popular (of an actress or singer)', { traditional: '男、女主角都是台灣目前最紅的明星。', simplified: '男、女主角都是台湾目前最红的明星。', vietnamese: 'Nam nữ chính đều là những ngôi sao đang nổi nhất Đài Loan hiện nay.' }, { traditional: '這位歌手在年輕人之間很紅。', simplified: '这位歌手在年轻人之间很红。', vietnamese: 'Ca sĩ này rất nổi tiếng trong giới trẻ.' }),
    word(53, 'vocab2', 21, '明星', '明星', 'míngxīng', ['N'], 'ngôi sao', 'movie stars', { traditional: '男、女主角都是台灣目前最紅的明星。', simplified: '男、女主角都是台湾目前最红的明星。', vietnamese: 'Nam nữ chính đều là những ngôi sao đang nổi nhất Đài Loan hiện nay.' }, { traditional: '很多年輕人想當明星。', simplified: '很多年轻人想当明星。', vietnamese: 'Nhiều bạn trẻ muốn làm ngôi sao.' }),
    word(54, 'vocab2', 22, '演技', '演技', 'yǎnjì', ['N'], 'kỹ năng diễn xuất', 'acting skills', { traditional: '他們的演技不但好。', simplified: '他们的演技不但好。', vietnamese: 'Diễn xuất của họ không những giỏi.' }, { traditional: '她的演技很自然，觀眾都很喜歡。', simplified: '她的演技很自然，观众都很喜欢。', vietnamese: 'Diễn xuất của cô ấy rất tự nhiên, khán giả đều rất thích.' }),
    word(55, 'vocab2', 23, '得', '得', 'dé', ['V'], 'đạt được, giành được', 'to get, obtain, receive', { traditional: '男主角還得了今年金馬影展的最佳男主角獎。', simplified: '男主角还得了今年金马影展的最佳男主角奖。', vietnamese: 'Nam chính còn đoạt giải Nam chính xuất sắc nhất của Liên hoan phim Kim Mã năm nay.' }, { traditional: '他在比賽中得了第一名。', simplified: '他在比赛中得了第一名。', vietnamese: 'Anh ấy giành hạng nhất trong cuộc thi.' }),
    word(56, 'vocab2', 24, '獎', '奖', 'jiǎng', ['N'], 'giải thưởng', 'award', { traditional: '男主角還得了最佳男主角獎。', simplified: '男主角还得了最佳男主角奖。', vietnamese: 'Nam chính còn đoạt giải Nam chính xuất sắc nhất.' }, { traditional: '這部電影得了很多獎。', simplified: '这部电影得了很多奖。', vietnamese: 'Bộ phim này đã đoạt rất nhiều giải thưởng.' }),
    word(57, 'vocab2', 25, '廣場', '广场', 'guǎngchǎng', ['N'], 'quảng trường', 'plaza', { traditional: '經過台北101大樓附近的商業廣場。', simplified: '经过台北101大楼附近的商业广场。', vietnamese: 'Đi ngang quảng trường thương mại gần tòa nhà Đài Bắc 101.' }, { traditional: '週末廣場上有很多人在跳舞。', simplified: '周末广场上有很多人在跳舞。', vietnamese: 'Cuối tuần trên quảng trường có rất nhiều người đang nhảy múa.' }),
    word(58, 'vocab2', 27, '仔細', '仔细', 'zǐxì', ['Adv'], 'kỹ lưỡng, cẩn thận', 'carefully, attentively', { traditional: '在我們的生活中仔細留意的話，處處都是藝術。', simplified: '在我们的生活中仔细留意的话，处处都是艺术。', vietnamese: 'Nếu để ý kỹ trong cuộc sống, nơi nơi đều là nghệ thuật.' }, { traditional: '簽名以前，請仔細看一看合約。', simplified: '签名以前，请仔细看一看合约。', vietnamese: 'Trước khi ký tên, xin hãy xem kỹ hợp đồng.' }),
    word(59, 'vocab2', 28, '留意', '留意', 'liúyì', ['Vst'], 'để ý, chú ý', 'to pay attention to, take note of', { traditional: '在我們的生活中仔細留意的話，處處都是藝術。', simplified: '在我们的生活中仔细留意的话，处处都是艺术。', vietnamese: 'Nếu để ý kỹ trong cuộc sống, nơi nơi đều là nghệ thuật.' }, { traditional: '開車的時候要留意路上的行人。', simplified: '开车的时候要留意路上的行人。', vietnamese: 'Khi lái xe phải chú ý người đi bộ trên đường.' }),
    word(60, 'vocab2', 29, '處處', '处处', 'chùchù', ['Adv'], 'khắp nơi, nơi nơi', 'everywhere', { traditional: '處處都是藝術。', simplified: '处处都是艺术。', vietnamese: 'Nơi nơi đều là nghệ thuật.' }, { traditional: '這個城市處處都是綠色的公園。', simplified: '这个城市处处都是绿色的公园。', vietnamese: 'Thành phố này nơi nơi đều là công viên xanh.' }),
    word(61, 'vocab2', 30, '滿足', '满足', 'mǎnzú', ['Vst'], 'thỏa mãn, đáp ứng', 'to satisfy', { traditional: '滿足我們的口腹之慾。', simplified: '满足我们的口腹之欲。', vietnamese: 'Thỏa mãn thú vui ăn uống của chúng ta.' }, { traditional: '這份工作可以滿足他對旅行的興趣。', simplified: '这份工作可以满足他对旅行的兴趣。', vietnamese: 'Công việc này có thể thỏa mãn niềm yêu thích du lịch của anh ấy.' }),
    word(62, 'vocab2', 31, '豐盛', '丰盛', 'fēngshèng', ['Vs'], 'thịnh soạn, phong phú', 'sumptuous, abundant', { traditional: '藝術就是眼睛和耳朵最豐盛的饗宴了。', simplified: '艺术就是眼睛和耳朵最丰盛的飨宴了。', vietnamese: 'Nghệ thuật chính là bữa tiệc thịnh soạn nhất cho đôi mắt và đôi tai.' }, { traditional: '過年時，媽媽準備了豐盛的年夜飯。', simplified: '过年时，妈妈准备了丰盛的年夜饭。', vietnamese: 'Dịp Tết, mẹ chuẩn bị bữa cơm tất niên thịnh soạn.' })
  ],

  grammar: [
    {
      id: 'B4-L2-G1', lessonId: L, order: 1, pattern: '成 (bổ ngữ kết quả: thành công)',
      functionVi: '"成" là bổ ngữ kết quả cho biết một việc có làm thành công, đạt được hay không. Dùng được cả dạng thực tế (V成) lẫn dạng khả năng (V得成 / V不成).',
      functionEn: '成 is a resultative complement referring to the successfulness of an undertaking, able to succeed at the verb.',
      examples: [
        { traditional: '要是你再不努力讀書的話，就念不成醫學系了。', simplified: '要是你再不努力读书的话，就念不成医学系了。', english: 'If you don\'t start taking your studies seriously, you\'ll never get into med school.', vietnamese: 'Nếu bạn còn không chăm chỉ học hành thì sẽ không thể vào học ngành y được.' },
        { traditional: '如果訂購不成的話，就只好換一個網站訂購了。', simplified: '如果订购不成的话，就只好换一个网站订购了。', english: 'If you can\'t complete the order, you\'ll have to try from a different website.', vietnamese: 'Nếu đặt hàng không thành thì đành phải đổi sang trang web khác để đặt.' },
        { traditional: '他又參加了民意代表選舉，可惜這一次他沒連任成。', simplified: '他又参加了民意代表选举，可惜这一次他没连任成。', english: 'He ran for the representative elections again, but unfortunately was not reappointed.', vietnamese: 'Ông ấy lại tham gia tranh cử dân biểu, tiếc là lần này không tái đắc cử được.' },
        { traditional: '上個月那場演唱會因為颱風而改時間了。等了一個月，今天我終於看成了。', simplified: '上个月那场演唱会因为台风而改时间了。等了一个月，今天我终于看成了。', english: 'The concert scheduled for last month was postponed due to a typhoon. I went to see it today, finally.', vietnamese: 'Buổi hòa nhạc tháng trước vì bão mà đổi lịch. Đợi một tháng, hôm nay cuối cùng mình cũng xem được rồi.' },
        { traditional: '高美玲當得成當不成助教，得由系主任來決定。', simplified: '高美玲当得成当不成助教，得由系主任来决定。', english: 'Whether or not Gao Meiling will become an teaching assistant is up to the director of department.', vietnamese: 'Cao Mỹ Linh có làm được trợ giảng hay không phải do chủ nhiệm khoa quyết định.' }
      ],
      usageNotesVi: '1) 成 dùng được ở cả dạng thực tế (看成了) lẫn dạng khả năng (看不成, 當得成). 2) "成" ở Quyển 3 Bài 2 không phải bổ ngữ kết quả mà là động từ thứ hai mang tân ngữ, nghĩa "thành, biến thành, dịch ra": 你能不能幫我把這段話翻譯成中文？ / 鳳梨酥是一種用鳳梨做成內餡的甜點。 / 台北市已經發展成一個很現代的大城市了。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G1', 1, '用「開／換／參觀／去／轉」加「成」完成句子：他很生氣，因為那支有問題的手機＿＿。', '他很生氣，因為那支有問題的手機___。', ['換不成','退不成','換不成了']),
        ex('B4-L2-G1', 2, '何雅婷這學期打算轉系，你認為她＿＿嗎？', '何雅婷這學期打算轉系，你認為她___嗎？', ['轉得成','轉得成轉不成']),
        ex('B4-L2-G1', 3, '剛剛聽了新聞，這次的颱風好像不小，如果飛機不飛的話，我們就＿＿了。', '如果飛機不飛的話，我們就___了。', ['去不成','去不成了']),
        ex('B4-L2-G1', 4, '由於台南孔廟目前正在修理，暫時不讓觀光客進入，所以這次我們＿＿了。', '所以這次我們___了。', ['參觀不成','參觀不成了']),
        ex('B4-L2-G1', 5, '怎麼大家都遲到了，這個會還＿＿嗎？', '這個會還___嗎？', ['開得成','開得成開不成'])
      ]
    },
    {
      id: 'B4-L2-G2', lessonId: L, order: 2, pattern: '萬一',
      functionVi: '"萬一" nghĩa đen là "một phần vạn", dùng nêu giả thiết về điều xấu, không mong muốn, khả năng xảy ra rất thấp nhưng vẫn có thể xảy ra: "lỡ như, nhỡ mà".',
      functionEn: 'This adverb literally means a "one in 10 thousand" likelihood. It refers to something unlikely but possible nonetheless.',
      examples: [
        { traditional: '他請我幫他買一本演出手冊，萬一沒買到，那怎麼辦呢？', simplified: '他请我帮他买一本演出手册，万一没买到，那怎么办呢？', english: 'He\'s asked me to buy a programme for him. What should I do if I can\'t get my hands on one?', vietnamese: 'Anh ấy nhờ mình mua giúp một cuốn chương trình biểu diễn, lỡ không mua được thì làm sao?' },
        { traditional: '萬一業務經理知道是我們弄錯的，那就糟了，可能不會再信任我們了。', simplified: '万一业务经理知道是我们弄错的，那就糟了，可能不会再信任我们了。', english: 'If the sales manager found out it was our mistake then we\'re finished. He\'ll never trust us again.', vietnamese: 'Lỡ giám đốc kinh doanh biết là do chúng ta làm sai thì hỏng bét, có thể sẽ không tin tưởng chúng ta nữa.' },
        { traditional: '你別太早去，萬一她還沒打扮好，就得在外面等了。', simplified: '你别太早去，万一她还没打扮好，就得在外面等了。', english: 'Don\'t go too early. If she\'s not ready you\'ll have to wait outside.', vietnamese: 'Bạn đừng đến sớm quá, lỡ cô ấy chưa trang điểm xong thì phải đứng đợi bên ngoài.' },
        { traditional: '多練習幾次吧，萬一我們表演得很糟，就太丟臉了。', simplified: '多练习几次吧，万一我们表演得很糟，就太丢脸了。', english: 'Let\'s go over it a few more times. It would be really mortifying if our performance turned out atrocious.', vietnamese: 'Luyện tập thêm vài lần đi, lỡ chúng ta biểu diễn tệ thì mất mặt quá.' },
        { traditional: '帶本漫畫去吧，萬一得等很久，就可以看漫畫殺時間。', simplified: '带本漫画去吧，万一得等很久，就可以看漫画杀时间。', english: 'Bring a comic book with you to kill some time in the event that we have to wait a while.', vietnamese: 'Mang theo một cuốn truyện tranh đi, lỡ phải đợi lâu thì có thể đọc truyện giết thời gian.' }
      ],
      usageNotesVi: '萬一 nêu giả thiết về một việc không mong muốn, cũng có thể dùng cùng các mệnh đề điều kiện khác. Ví dụ: 就算萬一發生什麼事，也不要緊張。 / 要是萬一錢不夠的話，你可以去找張先生。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G2', 1, '我已經跟他聯絡好了，但是萬一＿＿就糟了。', '我已經跟他聯絡好了，但是萬一___就糟了。', ['他忘了','他不來','他的手機關機','他忘記了']),
        ex('B4-L2-G2', 2, '雖然準時是一種禮貌，但是萬一＿＿。', '雖然準時是一種禮貌，但是萬一___。', ['塞車遲到了，也不要太緊張','遲到了，也不用太緊張']),
        ex('B4-L2-G2', 3, '別穿喇叭褲去上班，萬一＿＿。', '別穿喇叭褲去上班，萬一___。', ['老闆不喜歡怎麼辦','被老闆看到就糟了']),
        ex('B4-L2-G2', 4, '我們坐前面一點吧，萬一被擋到＿＿。', '我們坐前面一點吧，萬一被擋到___。', ['就看不到了','就看不成了','就糟了']),
        ex('B4-L2-G2', 5, '為了滿足他的口腹之慾，我們決定去網路介紹的那家餐廳吃飯，但要是萬一＿＿。', '但要是萬一___。', ['不好吃怎麼辦','客滿了就沒辦法了','沒有位子就換別家'])
      ]
    },
    {
      id: 'B4-L2-G3', lessonId: L, order: 3, pattern: '以為',
      functionVi: '"以為" dùng nhất là trong khẩu ngữ để thú nhận một suy đoán sai của người nói (hoặc chủ thể): "cứ tưởng là… (hóa ra không phải)". Thường đi với "沒想到" hoặc "其實".',
      functionEn: 'The verb 以為, especially when used colloquially in conversations, confesses to a mistaken assumption on the part of the speaker or the subject.',
      examples: [
        { traditional: '我以為那會是一場美食的饗宴，結果，菜沒什麼特色不說，材料還不新鮮，真是讓人失望。', simplified: '我以为那会是一场美食的飨宴，结果，菜没什么特色不说，材料还不新鲜，真是让人失望。', english: 'Here I thought it was going to be a lavish feast, but not only was the food unremarkable, it wasn\'t even fresh. What a disappointment.', vietnamese: 'Mình cứ tưởng đó sẽ là một bữa tiệc ẩm thực, kết quả món ăn chẳng có gì đặc sắc đã đành, nguyên liệu còn không tươi, thật làm người ta thất vọng.' },
        { traditional: '我原來以為你們不熟，沒想到他居然提到了你們小時候常一起玩的事。', simplified: '我原来以为你们不熟，没想到他居然提到了你们小时候常一起玩的事。', english: 'And here I thought you didn\'t know each other very well, but then he mentioned that you often played together as kids.', vietnamese: 'Ban đầu mình tưởng hai bạn không thân, không ngờ anh ấy lại nhắc đến chuyện hồi nhỏ hai bạn hay chơi cùng nhau.' },
        { traditional: '我們本來以為他會遲到，沒想到他今天很準時。', simplified: '我们本来以为他会迟到，没想到他今天很准时。', english: 'We thought he\'d be late for sure; we never dreamed that today he\'d be right on time.', vietnamese: 'Chúng mình vốn tưởng anh ấy sẽ đến trễ, không ngờ hôm nay anh ấy rất đúng giờ.' },
        { traditional: '我們都以為這家知名餐廳的服務生一定都很有禮貌，沒想到也有這麼糟的。', simplified: '我们都以为这家知名餐厅的服务生一定都很有礼貌，没想到也有这么糟的。', english: 'We all expected that the servers at this well-known restaurant would be very courteous. In reality ours was far from it.', vietnamese: 'Chúng mình đều tưởng nhân viên phục vụ của nhà hàng nổi tiếng này nhất định rất lịch sự, không ngờ cũng có người tệ như vậy.' },
        { traditional: '我們以為這些番茄都是基因改造的，現在才知道這些都是有機番茄。', simplified: '我们以为这些番茄都是基因改造的，现在才知道这些都是有机番茄。', english: 'We had been under the impression that these were GMO tomatoes, but just found out that they are organic tomatoes.', vietnamese: 'Chúng mình cứ tưởng những quả cà chua này đều là biến đổi gen, bây giờ mới biết đây đều là cà chua hữu cơ.' }
      ],
      usageNotesVi: '1) Trong văn nói trang trọng, 以為 và 認為 có thể dùng thay nhau thoải mái. 2) 以為 thường đi cùng 其實 để nêu sự thật: 我以為他還單身，其實他已經結婚了。 / 他以為我還住在淡水，其實我早就搬到台中了。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G3', 1, 'A：紅毛城最早不是荷蘭人建的嗎？\nB：我也以為＿＿，沒想到＿＿。', '我也以為___，沒想到___。', [['是荷蘭人建的','荷蘭人建的'],['是西班牙人建的','西班牙人最早建的']]),
        ex('B4-L2-G3', 2, 'A：你這個週末不是要去參加反核遊行嗎？怎麼有空來我家玩？\nB：', '___。', ['我以為遊行是這個週末，沒想到是下個週末','我也以為是這個週末，原來遊行改到下星期了']),
        ex('B4-L2-G3', 3, 'A：我聽說這個團體在台灣，無人不知、無人不曉。\nB：', '___。', ['真的嗎？我以為沒有幾個人知道呢','是嗎？我還以為它不太有名呢']),
        ex('B4-L2-G3', 4, 'A：我不想去，我看不懂現代舞，一定會覺得很無聊。\nB：不會的，', '不會的，___。', ['我以前也以為現代舞很無聊，沒想到看了以後覺得很有意思','我也以為會很無聊，沒想到很有意思']),
        ex('B4-L2-G3', 5, 'A：我們六點在國家戲劇院門口見面，千萬別遲到喔！\nB：', '___。', ['我還以為是七點呢，幸好你提醒我','好，我以為是七點，謝謝你提醒我'])
      ]
    },
    {
      id: 'B4-L2-G4', lessonId: L, order: 4, pattern: '可 (phó từ)',
      functionVi: '"可" là phó từ có hai chức năng: (1) bác lại điều người ta thường nghĩ hoặc thường cho là đúng, nhấn mạnh ý của người nói ("thế mà", "mới là", "đâu có"); (2) đưa ra lời khuyên, cảnh báo nhẹ hoặc nhắc nhở ("nhớ là", "nhất định phải").',
      functionEn: '可, an adverb, has two functions. 1) It expresses the speaker\'s refutation of what people in general expect or assume. 2) The speaker gives a suggestion, a mild warning or a reminder.',
      examples: [
        { traditional: '你可是男生，怎麼膽子比我還小！', simplified: '你可是男生，怎么胆子比我还小！', english: 'But you\'re a guy; where are your guts?', vietnamese: 'Bạn là con trai cơ mà, sao gan lại còn nhỏ hơn mình!' },
        { traditional: '我可跟她們不一樣，覺得恐怖片一點也不可怕。', simplified: '我可跟她们不一样，觉得恐怖片一点也不可怕。', english: 'I\'m not at all like those girls. I don\'t think horror movies are the least bit frightening.', vietnamese: 'Mình đâu có giống họ, mình thấy phim kinh dị chẳng đáng sợ chút nào.' },
        { traditional: '那位畫家得獎以後，他的畫可貴了。我們怎麼買得起！', simplified: '那位画家得奖以后，他的画可贵了。我们怎么买得起！', english: 'After that artist won an award, his paintings just got so expensive. How could we ever afford one!', vietnamese: 'Từ khi vị họa sĩ đó đoạt giải, tranh của ông đắt lắm rồi. Chúng ta làm sao mua nổi!' },
        { traditional: '台灣的大學生可很少人化了妝去上課的。', simplified: '台湾的大学生可很少人化了妆去上课的。', english: 'In Taiwan there are so few students who wear make-up to class.', vietnamese: 'Sinh viên Đài Loan ít người trang điểm đi học lắm đấy.' },
        { traditional: '最近食品安全出了不少問題，買東西可要小心啊！', simplified: '最近食品安全出了不少问题，买东西可要小心啊！', english: 'There have been quite a few food safety issues of late. Beware what you buy!', vietnamese: 'Gần đây an toàn thực phẩm xảy ra không ít vấn đề, mua đồ nhớ phải cẩn thận đấy!' },
        { traditional: '開慢一點，你可別因為要趕時間而出車禍。', simplified: '开慢一点，你可别因为要赶时间而出车祸。', english: 'Drive slower. It\'s not worth rushing at the expense of an accident.', vietnamese: 'Lái chậm thôi, đừng vì chạy cho kịp giờ mà gây tai nạn đấy.' },
        { traditional: '噓，小聲一點，這件事很重要，你可不能告訴別人。', simplified: '嘘，小声一点，这件事很重要，你可不能告诉别人。', english: 'Hey, not so loud. This is very important, and you can\'t let anyone else know.', vietnamese: 'Suỵt, nói nhỏ thôi, chuyện này quan trọng lắm, bạn tuyệt đối không được nói cho người khác biết.' },
        { traditional: '你可要表現得好一點，可別再出問題了。', simplified: '你可要表现得好一点，可别再出问题了。', english: 'You\'ve got to do a better job. Don\'t let it happen again.', vietnamese: 'Bạn phải thể hiện tốt hơn, đừng để xảy ra vấn đề nữa đấy.' }
      ],
      usageNotesVi: 'Ở cách dùng thứ 2 (lời khuyên, nhắc nhở), 可 thường đứng trong câu mệnh lệnh và đi với 要、得、不能、別. Bốn ví dụ đầu là cách dùng 1 (bác lại suy nghĩ thông thường), bốn ví dụ sau là cách dùng 2 (nhắc nhở).',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G4', 1, '用「可」回應 A：A：沒想到吧？昨天我在網路上認識了一個業務經理。\nB：', '___。', ['你可要小心，網路上的陷阱很多','你可得小心一點啊','網路交友可要小心']),
        ex('B4-L2-G4', 2, 'A：我平常不看愛情片，但聽說這部愛情片非常特別。\nB：', '___。', ['這部愛情片可好看了','這部可特別了，你一定要看看']),
        ex('B4-L2-G4', 3, 'A：核能電廠是一個專業的問題，應該由專家來討論和決定。\nB：', '___。', ['這可不是專家的事，大家都應該關心','這可跟每個人都有關係']),
        ex('B4-L2-G4', 4, 'A：你不知道嗎？這條老街上有很多知名的裝置藝術。\nB：我每天忙死了，', '我每天忙死了，___。', ['可沒時間去逛老街','哪裡可能知道呢']),
        ex('B4-L2-G4', 5, 'A：那些民意代表都只關心自己的利益，我一點也不想去投票。\nB：', '___。', ['你可不能不去投票','你可別不去投票啊'])
      ]
    },
    {
      id: 'B4-L2-G5', lessonId: L, order: 5, pattern: '免得',
      functionVi: '"免得" dùng để khuyên làm một việc nhằm tránh một hậu quả không mong muốn: nếu làm đúng điều ở vế trước, thì điều không tốt ở vế sau (sau 免得) sẽ không xảy ra: "kẻo, để khỏi".',
      functionEn: 'Advice is offered to avoid the occurrence of something undesirable. If what comes before 免得 is properly carried out, what comes after 免得 can be avoided.',
      examples: [
        { traditional: '你又咳嗽又發燒，快去看醫生吧，免得感冒越來越嚴重。', simplified: '你又咳嗽又发烧，快去看医生吧，免得感冒越来越严重。', english: 'You\'ve got a cough and also you have a fever. You\'d better go to a doctor right away, so that your cold will not get worse.', vietnamese: 'Bạn vừa ho vừa sốt, mau đi khám bác sĩ đi, kẻo cảm càng lúc càng nặng.' },
        { traditional: '你有空的話去幫一下忙，免得他一個人忙不過來。', simplified: '你有空的话去帮一下忙，免得他一个人忙不过来。', english: 'Give him a hand if you have a spare minute; otherwise, he won\'t be able to handle it all by himself.', vietnamese: 'Nếu rảnh thì bạn đến giúp một tay, kẻo anh ấy một mình bận không xuể.' },
        { traditional: '我們最好注意一下食材的產地，免得買到有問題的食品。', simplified: '我们最好注意一下食材的产地，免得买到有问题的食品。', english: 'We should keep an eye on where our food is produced so as to avoid buying anything suspect.', vietnamese: 'Tốt nhất chúng ta nên chú ý nơi sản xuất của nguyên liệu, kẻo mua phải thực phẩm có vấn đề.' },
        { traditional: '我建議你多去參加一些社交活動，免得你一個人在家無聊。', simplified: '我建议你多去参加一些社交活动，免得你一个人在家无聊。', english: 'You should go to more social functions, lest you grow bored at home.', vietnamese: 'Mình khuyên bạn nên đi tham gia thêm các hoạt động giao lưu, kẻo ở nhà một mình buồn chán.' },
        { traditional: '好好準備吧，免得口頭報告時太緊張而忘了要說什麼。', simplified: '好好准备吧，免得口头报告时太紧张而忘了要说什么。', english: 'Be well prepared so that during your oral presentation, you might avoid forgetting what to say because of nervousness.', vietnamese: 'Hãy chuẩn bị cho tốt, kẻo khi thuyết trình miệng quá căng thẳng mà quên mất định nói gì.' }
      ],
      usageNotesVi: 'Vế trước 免得 là việc nên làm (lời khuyên), vế sau là việc không tốt cần tránh. Trong lời thoại: 我們邊走邊說吧，免得遲到就得等中場休息時間才能進去了。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G5', 1, '你別隨便答應跟網友見面，免得＿＿。', '你別隨便答應跟網友見面，免得___。', ['遇到壞人','上當','掉進網路陷阱']),
        ex('B4-L2-G5', 2, '父母親不要每天都加班，早出晚歸，免得＿＿。', '免得___。', ['孩子在家寂寞','孩子覺得家裡很冷清','孩子沒人照顧']),
        ex('B4-L2-G5', 3, '你們要參加婚禮的話，最好穿得整齊一點，免得＿＿。', '免得___。', ['丟臉','被人說沒有禮貌','對新人不尊重']),
        ex('B4-L2-G5', 4, '等一下在老闆的面前你要表現出很有自信的樣子，免得＿＿。', '免得___。', ['老闆覺得你沒有能力','老闆對你沒信心']),
        ex('B4-L2-G5', 5, '那家店不大，而且廣場附近有很多商店，我們得仔細地找，免得＿＿。', '免得___。', ['找不到','錯過了'])
      ]
    },
    {
      id: 'B4-L2-G6', lessonId: L, order: 6, pattern: '曾經',
      functionVi: '"曾經" là phó từ chỉ kinh nghiệm trong quá khứ: "từng, đã từng". Hay đi với 過 sau động từ chính.',
      functionEn: '曾經 is an adverb that refers to experiences in the past, to have previously.',
      examples: [
        { traditional: '你曾經看過那位導演的電影嗎？', simplified: '你曾经看过那位导演的电影吗？', english: 'Have you ever seen any films done by that director?', vietnamese: 'Bạn đã từng xem phim của vị đạo diễn đó chưa?' },
        { traditional: '媽媽以前曾經抱怨過爸爸每天都早出晚歸。', simplified: '妈妈以前曾经抱怨过爸爸每天都早出晚归。', english: 'Mom has complained about Dad having to leave so early and come home so late.', vietnamese: 'Trước đây mẹ từng phàn nàn bố ngày nào cũng đi sớm về khuya.' },
        { traditional: '我曾經在一家室內設計公司工作。', simplified: '我曾经在一家室内设计公司工作。', english: 'I have worked at an interior design company before.', vietnamese: 'Mình từng làm việc ở một công ty thiết kế nội thất.' },
        { traditional: '他的演技很好，曾經得過兩次金馬影展的最佳男主角獎。', simplified: '他的演技很好，曾经得过两次金马影展的最佳男主角奖。', english: 'He\'s a brilliant actor, and he\'s won two best male actor awards at the Taipei Golden Horse Film Festival.', vietnamese: 'Diễn xuất của anh ấy rất giỏi, từng hai lần đoạt giải Nam chính xuất sắc nhất của Liên hoan phim Kim Mã.' },
        { traditional: '你曾經在淡水老街看過街頭藝術的演出嗎？', simplified: '你曾经在淡水老街看过街头艺术的演出吗？', english: 'Have you ever seen the street artists performing on Danshui Old Street?', vietnamese: 'Bạn đã từng xem biểu diễn nghệ thuật đường phố ở Phố cổ Đạm Thủy chưa?' }
      ],
      usageNotesVi: '1) 過 là thể kinh nghiệm, có thể dùng cùng 曾經; 過 luôn đứng sau động từ chính: 他曾經當過英文老師。 2) 曾經 chỉ dùng trong câu khẳng định, không nói *我沒有曾經工作 / *他曾經沒去過西班牙。 3) 曾經 mang sắc thái trang trọng: 我記得你曾經跟我說過你的計畫。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G6', 1, 'A：為什麼你的手機換成月租型的了？\nB：', '___。（預付卡）', ['我曾經用過預付卡，可是常常忘了儲值','我曾經用過預付卡，覺得不方便']),
        ex('B4-L2-G6', 2, 'A：聽說他常不尊重別人，常跟人發生糾紛。\nB：是啊，', '是啊，___。', ['他曾經因為這樣被老闆罵過','他曾經跟同事吵過架']),
        ex('B4-L2-G6', 3, 'A：你們在哪裡吃過擔仔麵？\nB：', '___。', ['我們曾經在台南吃過','我曾經在台南的度小月吃過']),
        ex('B4-L2-G6', 4, 'A：你看過哪些得過獎的電影？\nB：', '___。', ['我曾經看過一部得過金馬獎的電影','我曾經看過幾部得過金馬獎的電影']),
        ex('B4-L2-G6', 5, 'A：你怎麼點漢堡？！你不再吃素了嗎？\nB：', '___。', ['我曾經吃過素，可是現在不吃了','我曾經吃了三年素，現在又開始吃肉了'])
      ]
    },
    {
      id: 'B4-L2-G7', lessonId: L, order: 7, pattern: '等 (liệt kê)',
      functionVi: '"等" dùng khi liệt kê, có thể là liệt kê đóng (chỉ có chừng đó) hoặc liệt kê mở (còn nhiều thứ khác), tùy ngữ cảnh. Nghĩa là "v.v., như là".',
      functionEn: 'Used in enumeration, 等 may refer to a closed listing or an open-ended listing, depending on the contexts.',
      examples: [
        { traditional: '我去過美國、法國等兩個國家。', simplified: '我去过美国、法国等两个国家。', english: 'I have been to the US and the France. (only two)', vietnamese: 'Mình từng đến hai nước là Mỹ và Pháp. (liệt kê đóng)' },
        { traditional: '我和男朋友的興趣很不一樣，他對文學、繪畫、舞蹈等都沒有興趣。', simplified: '我和男朋友的兴趣很不一样，他对文学、绘画、舞蹈等都没有兴趣。', english: 'My boyfriend and I have dissimilar interests. He\'s not into things like literature, painting, and dance. (open)', vietnamese: 'Sở thích của mình và bạn trai rất khác nhau, anh ấy không hứng thú với văn học, hội họa, múa v.v. (liệt kê mở)' },
        { traditional: '我問過很多人，他們吃素大部分是因為宗教，也有不少是怕胖、為了健康等原因。', simplified: '我问过很多人，他们吃素大部分是因为宗教，也有不少是怕胖、为了健康等原因。', english: 'I have asked many people why they are vegetarian, and for most, it is because of religion. Others say they don\'t want to put on weight, or just want to eat healthier. (open)', vietnamese: 'Mình đã hỏi nhiều người, họ ăn chay phần lớn vì tôn giáo, cũng có không ít người vì sợ béo, vì sức khỏe v.v. (liệt kê mở)' },
        { traditional: '端午節的風俗很多，像戴香包、喝雄黃酒、在門上掛一些植物等。', simplified: '端午节的风俗很多，像戴香包、喝雄黄酒、在门上挂一些植物等。', english: 'There are lots of Dragon Boat Festival customs, including wearing spice sachets, drinking realgar wine, and hanging certain plants on doors. (open)', vietnamese: 'Tết Đoan Ngọ có nhiều phong tục, như đeo túi thơm, uống rượu hùng hoàng, treo một số loại cây trước cửa v.v. (liệt kê mở)' },
        { traditional: '我們家要修理的地方很多，像客廳的窗戶、洗手間的門等。', simplified: '我们家要修理的地方很多，像客厅的窗户、洗手间的门等。', english: 'There\'s a lot that needs fixing in our house, the living room window and bathroom door, just to name two. (open)', vietnamese: 'Nhà mình có nhiều chỗ cần sửa, như cửa sổ phòng khách, cửa nhà vệ sinh v.v. (liệt kê mở)' }
      ],
      usageNotesVi: '1) Sau 等 có thể nhắc lại tổng số mục đã liệt kê: 這個大學熱門的科系有國際關係系、會計系、中文系、英文系等四個科系。(liệt kê đóng, chỉ có bốn). 2) 等 có thể lặp lại: 生活中有很多事都離不開電腦，比方說：買東西、查資料等等。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G7', 1, '今天張老師準備的菜很豐盛，有各國美食，像＿＿等。', '今天張老師準備的菜很豐盛，有各國美食，像___等。', ['日本壽司、義大利麵、泰國咖哩','壽司、義大利麵、咖哩']),
        ex('B4-L2-G7', 2, '我在台灣時參觀過不少寺廟，像＿＿等。', '我在台灣時參觀過不少寺廟，像___等。', ['龍山寺、行天宮、孔廟','台北的龍山寺、台南的孔廟']),
        ex('B4-L2-G7', 3, '我們國家跟台灣很不一樣，尤其是＿＿等方面。', '尤其是___等方面。', ['飲食、天氣、交通','文化、語言、生活習慣']),
        ex('B4-L2-G7', 4, '現在我們國家最紅的明星有＿＿等。', '現在我們國家最紅的明星有___等。', ['周杰倫、蔡依林、五月天','周杰倫、五月天']),
        ex('B4-L2-G7', 5, '這件外套妳穿起來很漂亮，＿＿等都非常適合妳。', '這件外套妳穿起來很漂亮，___等都非常適合妳。', ['紅色、黃色、橘色','裙子、長褲、洋裝'])
      ]
    },
    {
      id: 'B4-L2-G8', lessonId: L, order: 8, pattern: 'S 所 V 的 N',
      functionVi: '"所" đặt trước động từ trong mệnh đề định ngữ (S 所 V 的 N), đánh dấu động từ đó bổ nghĩa cho danh từ phía sau. Việc dùng 所 mang sắc thái trang trọng hơn và hoàn toàn có thể bỏ.',
      functionEn: 'The particle 所 marks the verb of a relative clause, which modifies a noun.',
      examples: [
        { traditional: '你上次所提的那個海邊溫泉就是綠島的溫泉吧？', simplified: '你上次所提的那个海边温泉就是绿岛的温泉吧？', english: 'That seaside hot spring you mentioned last time, is it the one on Green Island?', vietnamese: 'Suối nước nóng ven biển mà lần trước bạn nhắc đến chính là suối nước nóng ở đảo Xanh phải không?' },
        { traditional: '這本書所介紹的方法，我早就學過了。', simplified: '这本书所介绍的方法，我早就学过了。', english: 'I have long since learned the methods outlined in this book.', vietnamese: 'Phương pháp mà cuốn sách này giới thiệu, mình học từ lâu rồi.' },
        { traditional: '政府為了發展觀光所舉辦的活動，吸引了許多人參加。', simplified: '政府为了发展观光所举办的活动，吸引了许多人参加。', english: 'The government, in order to promote their sponsored tourism activity, has encouraged many people to participate.', vietnamese: 'Các hoạt động mà chính phủ tổ chức để phát triển du lịch đã thu hút nhiều người tham gia.' },
        { traditional: '他們所關心的價格問題，其實我們覺得並不重要。', simplified: '他们所关心的价格问题，其实我们觉得并不重要。', english: 'The issue of price that they are concerned with is actually not so important to us.', vietnamese: 'Vấn đề giá cả mà họ quan tâm, thật ra chúng mình thấy không quan trọng.' },
        { traditional: '我們已經把王先生所訂購的產品寄出了。', simplified: '我们已经把王先生所订购的产品寄出了。', english: 'We have already mailed out the products Mr. Wang ordered.', vietnamese: 'Chúng tôi đã gửi đi sản phẩm mà ông Vương đặt mua.' }
      ],
      usageNotesVi: '所 mang sắc thái trang trọng, có thể dùng hoặc không dùng. Trong đoạn văn: 導演所要表達的意思是現代人孤單寂寞的感覺吧。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L2-G8', 1, 'A：你剛剛說的網路虛擬關係是什麼意思？\nB：我＿＿。（所 V 的 N）', 'B：我___。', ['所說的網路虛擬關係就是在網路上認識的朋友關係','所說的虛擬關係是指只在網路上認識、沒有見過面的關係']),
        ex('B4-L2-G8', 2, 'A：在你的國家，大家認為什麼系是熱門科系？\nB：', '___。', ['大家所認為的熱門科系是醫學系和電腦系','我們國家人們所喜歡的科系是工程和商業']),
        ex('B4-L2-G8', 3, 'A：你說的那一些故事跟原住民的歷史有關係嗎？\nB：', '___。', ['有，我所說的故事都是原住民的傳說','有，我所說的都是原住民流傳下來的故事']),
        ex('B4-L2-G8', 4, 'A：她一定很懂流行，她買的外套可都是當季款式呢！\nB：', '___。', ['對啊，她所買的衣服都很時髦','是啊，她所穿的衣服都很流行']),
        ex('B4-L2-G8', 5, 'A：你說你參加了上週末的遊行，是什麼樣的遊行？\nB：', '___。', ['我所參加的遊行是反核遊行','我所參加的遊行是要大家保護環境的'])
      ]
    }
  ],

  workbookExercises: [
    // 作業本 I 聽力測驗 (listening) nằm ở listening/book4-lesson-02.ts
    // 作業本 II 選出正確的詞
    { id: 'B4-L2-WB-mc-1', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '因為我的中文還不夠好，很多意思都（　）不出來。', options: [{ id: 'a', text: '表現' }, { id: 'b', text: '表達' }], correctOptionId: 'b', explanationVi: '表達 (diễn đạt bằng lời) đi với 不出來 khi nói không thành lời; 表現 là thể hiện ra bên ngoài, biểu hiện.' },
    { id: 'B4-L2-WB-mc-2', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '所以常（　）出沒有自信的樣子。', options: [{ id: 'a', text: '表現' }, { id: 'b', text: '表達' }], correctOptionId: 'a', explanationVi: '表現出…的樣子 = thể hiện ra vẻ… (biểu hiện bề ngoài); 表達 là diễn đạt ý tưởng, không đi với 樣子.' },
    { id: 'B4-L2-WB-mc-3', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '你（　）要仔細留意，（　）錯過這次機會就太可惜了。——第一個空：', options: [{ id: 'a', text: '千萬' }, { id: 'b', text: '萬一' }], correctOptionId: 'a', explanationVi: '千萬 + 要/別 dùng để dặn dò nhất định phải làm; 萬一 là giả thiết xấu, đặt ở vế sau.' },
    { id: 'B4-L2-WB-mc-4', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '你千萬要仔細留意，（　）錯過這次機會就太可惜了。——第二個空：', options: [{ id: 'a', text: '千萬' }, { id: 'b', text: '萬一' }], correctOptionId: 'b', explanationVi: '萬一 nêu giả thiết về việc không mong muốn (lỡ bỏ lỡ cơ hội).' },
    { id: 'B4-L2-WB-mc-5', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '她不但（　）結過婚，而且已經有兩個孩子了。——第一個空：', options: [{ id: 'a', text: '已經' }, { id: 'b', text: '曾經' }], correctOptionId: 'b', explanationVi: '曾經 nói về kinh nghiệm trong quá khứ (từng kết hôn); 已經 nhấn mạnh hiện tại đã xảy ra.' },
    { id: 'B4-L2-WB-mc-6', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '她不但曾經結過婚，而且（　）有兩個孩子了。——第二個空：', options: [{ id: 'a', text: '已經' }, { id: 'b', text: '曾經' }], correctOptionId: 'a', explanationVi: '已經 + 有… nói trạng thái hiện tại đã có (đã có hai con).' },
    { id: 'B4-L2-WB-mc-7', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '我和妹妹都很想看這個團體的表演，謝謝媽媽（　）了我們的願望。', options: [{ id: 'a', text: '滿足' }, { id: 'b', text: '滿意' }], correctOptionId: 'a', explanationVi: '滿足 là động từ (thỏa mãn điều ước), có tân ngữ 願望; 滿意 là tính từ chỉ cảm giác hài lòng.' },
    { id: 'B4-L2-WB-mc-8', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '我們對這次的演出都覺得很（　）。', options: [{ id: 'a', text: '滿足' }, { id: 'b', text: '滿意' }], correctOptionId: 'b', explanationVi: '覺得很滿意 = cảm thấy rất hài lòng; 滿足 cần có tân ngữ nên không hợp.' },
    { id: 'B4-L2-WB-mc-9', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '為了（　）被擋在門外，我們就穿得正式一點吧。', options: [{ id: 'a', text: '免得' }, { id: 'b', text: '避免' }], correctOptionId: 'b', explanationVi: '為了 + 避免 + V: để tránh…; 免得 là liên từ đứng ở vế sau, không đi sau 為了.' },
    { id: 'B4-L2-WB-mc-10', lessonId: L, section: 'fill-bank', type: 'multiple-choice', question: '穿得正式一點吧，（　）去了卻看不成那場表演。', options: [{ id: 'a', text: '免得' }, { id: 'b', text: '避免' }], correctOptionId: 'a', explanationVi: '免得 nối vế sau nêu hậu quả cần tránh: kẻo đi rồi lại không xem được.' },
    // 作業本 III 完成對話
    {
      id: 'B4-L2-WB-dc-1', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「萬一」完成對話。',
      turns: [
        { speaker: 'A', text: '這個週末我們想去看剛得了金馬影展的那部電影。你想去嗎？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L2-G2',
      sampleAnswer: '想啊，可是萬一買不到票怎麼辦？'
    },
    {
      id: 'B4-L2-WB-dc-2', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「以為…沒想到…」完成對話。',
      turns: [
        { speaker: 'A', text: '真是百聞不如一見，那場現代舞的表演精彩極了。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L2-G3',
      sampleAnswer: '是啊，我以為現代舞很難懂，沒想到這麼精彩。'
    },
    {
      id: 'B4-L2-WB-dc-3', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「等」完成對話。',
      turns: [
        { speaker: 'A', text: '你們國家的上班族平常下班後都做些什麼活動？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L2-G7',
      sampleAnswer: '他們常去逛街、看電影、運動等。'
    },
    {
      id: 'B4-L2-WB-dc-4', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「所 V 的」完成對話。',
      turns: [
        { speaker: 'A', text: '台北現在有越來越多的地方可以欣賞到裝置藝術。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L2-G8',
      sampleAnswer: '是啊，我所去過的捷運站和公園裡都有裝置藝術。'
    },
    {
      id: 'B4-L2-WB-dc-5', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「免得」完成對話。',
      turns: [
        { speaker: 'A', text: '為了滿足我們的口腹之慾，今天晚上去吃到飽的餐廳吧。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L2-G5',
      sampleAnswer: '好啊，不過要先訂位，免得客滿了沒有位子。'
    },
    // 作業本 IV 閱讀理解
    {
      id: 'B4-L2-WB-read-1', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'A1', imageSrc: '/images/book4/lesson-02-poster.png',
      prompt: '閱讀理解 A. 材料閱讀理解 · 問題 1',
      topicVi: 'Câu 1: 這是一張什麼海報？什麼人會對這張海報有興趣？ (Đây là áp phích gì? Những ai sẽ quan tâm đến áp phích này?) Xem áp phích bên trên.',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 5,
      maxLength: 80
    },
    {
      id: 'B4-L2-WB-read-2', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'A2', imageSrc: '/images/book4/lesson-02-poster.png',
      prompt: '閱讀理解 A. 材料閱讀理解 · 問題 2',
      topicVi: 'Câu 2: 這個表演活動一共有幾場？每場各是什麼時候？每場的活動地點在哪裡？ (Hoạt động biểu diễn có tất cả mấy buổi? Mỗi buổi diễn ra khi nào, ở đâu?) Xem áp phích bên trên.',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 5,
      maxLength: 80
    },
    {
      id: 'B4-L2-WB-read-3', lessonId: L, section: 'reading', type: 'composition', numberLabel: 'A3', imageSrc: '/images/book4/lesson-02-poster.png',
      prompt: '閱讀理解 A. 材料閱讀理解 · 問題 3',
      topicVi: 'Câu 3: 這個表演活動每一場的活動名字是什麼？是誰舉辦的？ (Tên từng buổi biểu diễn là gì? Ai tổ chức?) Xem áp phích bên trên.',
      requiredWords: [],
      requiredPatterns: [],
      minLength: 5,
      maxLength: 80
    },
    { id: 'B4-L2-WB-tf-1', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B1', prompt: '閱讀理解 B. 篇章閱讀理解：根據這篇文章，下面的句子對的選「○」，不對的選「×」。\n\n「雲門2」是「雲門舞集」創辦人林懷民在1999年成立的，當時忙著在世界各地表演的林懷民想到「雲門舞集」留在台灣表演的時間越來越少，所以成立了「雲門2」。同樣是雲門，但雲門2卻更有創意、更年輕、更有活力。\n\n已過世的知名舞蹈家羅曼菲曾經擔任「雲門2」首位藝術總監（Artist Director）。羅曼菲在台灣是無人不知，無人不曉的舞者，就讀台大外文系時跟劉鳳學學習舞蹈，畢業以後去紐約，跟著瑪莎葛蘭姆、艾文艾利、荷西李蒙等有名的舞團學習。回國後加入雲門，曾經和舞團到歐美各國表演過。在台北藝術大學教舞教了20年，羅曼菲也培育出許多台灣年輕表演者和創作人才。\n\n2012年2月，林懷民第一次帶「雲門2」和新生代編舞家（choreographer）的作品到美國表演。從2月8日到2月12日在喬伊斯劇院（The Joyce Theater）演出，一共有四位編舞家，四個作品：布拉瑞揚的〈出遊〉、黃翊的〈Ta-Ta for Now〉、鄭宗龍的〈牆〉和伍國柱的〈Tantalus〉。那時「雲門2」的表演讓紐約的觀眾看到了台灣年輕編舞家的活力和實力。', question: '「雲門2」沒有「雲門舞集」年輕、有活力。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'b', explanationVi: 'Sai (×): đoạn văn nói 雲門2 "更有創意、更年輕、更有活力" hơn 雲門舞集.' },
    { id: 'B4-L2-WB-tf-2', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B2', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '林懷民成立了「雲門2」是因為「雲門舞集」忙著去世界各國表演。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'a', explanationVi: 'Đúng (○): 雲門舞集 bận biểu diễn khắp thế giới, ở lại Đài Loan biểu diễn ngày càng ít nên ông lập 雲門2.' },
    { id: 'B4-L2-WB-tf-3', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B3', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '羅曼菲過世以前，在台灣知道她的人很少。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'b', explanationVi: 'Sai (×): bà là "無人不知，無人不曉" ở Đài Loan.' },
    { id: 'B4-L2-WB-tf-4', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B4', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '羅曼菲回國後就加入了「雲門2」。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'b', explanationVi: 'Sai (×): bà về nước rồi gia nhập 雲門 (雲門舞集), sau đó mới giữ chức giám đốc nghệ thuật đầu tiên của 雲門2.' },
    { id: 'B4-L2-WB-tf-5', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B5', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '2012年2月是「雲門2」第一次去美國表演。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'a', explanationVi: 'Đúng (○): tháng 2/2012 Lâm Hoài Dân lần đầu đưa 雲門2 sang Mỹ biểu diễn.' },
    // 作業本 V 寫作 — chọn một đề
    {
      id: 'B4-L2-WB-comp-1', lessonId: L, section: 'composition', type: 'composition',
      prompt: '寫作 · 主題一',
      topicVi: 'Đề 1: 請介紹一下你曾經欣賞過的一場表演。這場表演是在哪裡看的？精彩嗎？給你留下了什麼很深的印象？有什麼特別的地方嗎？ (Hãy giới thiệu một buổi biểu diễn bạn từng xem: xem ở đâu, có hay không, ấn tượng sâu sắc nào, có gì đặc biệt?) Gợi ý từ vựng: 團體、舞蹈、音樂、手冊、表演、演出者、百聞不如一見、無人不知無人不曉. Gợi ý mẫu câu: 以為…沒想到、S 所 V 的.',
      requiredWords: ['B4-L2-035', 'B4-L2-042', 'B4-L2-027', 'B4-L2-006', 'B4-L2-013'],
      requiredPatterns: ['B4-L2-G3', 'B4-L2-G8'],
      minLength: 200,
      maxLength: 300
    },
    {
      id: 'B4-L2-WB-comp-2', lessonId: L, section: 'composition', type: 'composition',
      prompt: '寫作 · 主題二',
      topicVi: 'Đề 2: 有的人覺得欣賞表演的話，看電視或買光碟回來看就可以了，為什麼要花錢去欣賞呢？你對這種說法有什麼看法？ (Có người cho rằng muốn thưởng thức biểu diễn thì xem tivi hoặc mua đĩa về xem là đủ, sao phải tốn tiền đi xem? Bạn nghĩ sao về cách nói này?) Gợi ý từ vựng: 團體、舞蹈、音樂、手冊、表演、演出者、百聞不如一見、無人不知無人不曉. Gợi ý mẫu câu: 以為…沒想到、S 所 V 的.',
      requiredWords: ['B4-L2-035', 'B4-L2-042', 'B4-L2-027', 'B4-L2-006', 'B4-L2-013'],
      requiredPatterns: ['B4-L2-G3', 'B4-L2-G8'],
      minLength: 200,
      maxLength: 300
    }
  ]
}
