import type { Lesson, DialogueLine } from '../../../../types/lesson'
import type { VocabItem, WordClass } from '../../../../types/vocab'
import type { FillBlankExercise } from '../../../../types/exercise'
import type { GrammarExample } from '../../../../types/grammar'

const L = 'B4-L3'

function line(speaker: string, traditional: string, simplified: string, pinyin: string, vietnamese: string): DialogueLine {
  return { speaker, traditional, simplified, pinyin, vietnamese }
}

type Sentence = [traditional: string, simplified: string, vietnamese: string]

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
  ...examples: Sentence[]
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
    examples: examples.map(([t, s, v]) => ({ traditional: t, simplified: s, vietnamese: v }))
  }
}

function gex(traditional: string, simplified: string, english: string, vietnamese: string): GrammarExample {
  return { traditional, simplified, english, vietnamese }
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

export const lessonB4L3: Lesson = {
  id: L,
  book: 'B4',
  number: 3,
  titleTraditional: '雲端科技',
  titleSimplified: '云端科技',
  titlePinyin: 'Yúnduān kējì',
  titleVi: 'Công nghệ đám mây',
  status: 'available',

  dialogues: [
    [
      line('', '（電話中，李文麗想改變外婆的購物習慣）', '（电话中，李文丽想改变外婆的购物习惯）', '(Diànhuà zhōng, Lǐ Wénlì xiǎng gǎibiàn wàipó de gòuwù xíguàn)', '(Trên điện thoại, Lý Văn Lệ muốn thay đổi thói quen mua sắm của bà ngoại)'),
      line('外婆', '喂，文麗，這個週末妳有空嗎？我們去逛百貨公司，買幾件新衣吧！', '喂，文丽，这个周末妳有空吗？我们去逛百货公司，买几件新衣吧！', 'Wéi, Wénlì, zhège zhōumò nǐ yǒu kòng ma? Wǒmen qù guàng bǎihuò gōngsī, mǎi jǐ jiàn xīn yī ba!', 'A lô, Văn Lệ, cuối tuần này cháu rảnh không? Mình đi trung tâm thương mại, mua vài bộ đồ mới đi!'),
      line('李文麗', '外婆，週末我有事，網路商店就有很多流行女裝，何必去百貨公司呢？', '外婆，周末我有事，网路商店就有很多流行女装，何必去百货公司呢？', 'Wàipó, zhōumò wǒ yǒu shì, wǎnglù shāngdiàn jiù yǒu hěn duō liúxíng nǚzhuāng, hébì qù bǎihuò gōngsī ne?', 'Bà ơi, cuối tuần cháu có việc rồi. Cửa hàng trên mạng có nhiều đồ nữ hợp mốt lắm, việc gì phải ra trung tâm thương mại ạ?'),
      line('外婆', '在網路商店買東西，很麻煩吧？', '在网路商店买东西，很麻烦吧？', 'Zài wǎnglù shāngdiàn mǎi dōngxi, hěn máfan ba?', 'Mua đồ ở cửa hàng trên mạng chắc phiền phức lắm nhỉ?'),
      line('李文麗', '網路購物很簡單，現在是宅經濟時代，不會網路購物就落伍了。', '网路购物很简单，现在是宅经济时代，不会网路购物就落伍了。', 'Wǎnglù gòuwù hěn jiǎndān, xiànzài shì zhái jīngjì shídài, bú huì wǎnglù gòuwù jiù luòwǔ le.', 'Mua hàng trên mạng đơn giản lắm. Bây giờ là thời "kinh tế tại gia", không biết mua hàng trên mạng là lạc hậu đấy.'),
      line('外婆', '什麼叫「宅經濟」啊？我沒聽過！', '什么叫「宅经济」啊？我没听过！', 'Shénme jiào “zhái jīngjì” a? Wǒ méi tīng guò!', '"Kinh tế tại gia" là cái gì thế? Bà chưa nghe bao giờ!'),
      line('李文麗', '外婆，「宅」是指在家裡，「宅經濟」是指在家逛虛擬商店買東西，也就是線上購物。', '外婆，「宅」是指在家里，「宅经济」是指在家逛虚拟商店买东西，也就是线上购物。', 'Wàipó, “zhái” shì zhǐ zài jiālǐ, “zhái jīngjì” shì zhǐ zài jiā guàng xūnǐ shāngdiàn mǎi dōngxi, yě jiù shì xiànshàng gòuwù.', 'Bà ơi, "trạch" là chỉ việc ở nhà, "kinh tế tại gia" là ở nhà dạo cửa hàng ảo để mua đồ, tức là mua sắm trực tuyến.'),
      line('外婆', '在家上網買東西會不會比較貴啊？', '在家上网买东西会不会比较贵啊？', 'Zài jiā shàngwǎng mǎi dōngxi huì bú huì bǐjiào guì a?', 'Ở nhà lên mạng mua đồ liệu có đắt hơn không?'),
      line('李文麗', '網路商店沒有店面，不需要請店員，可以省很多錢，當然比較便宜。', '网路商店没有店面，不需要请店员，可以省很多钱，当然比较便宜。', 'Wǎnglù shāngdiàn méiyǒu diànmiàn, bù xūyào qǐng diànyuán, kěyǐ shěng hěn duō qián, dāngrán bǐjiào piányí.', 'Cửa hàng trên mạng không có mặt bằng, không cần thuê nhân viên, tiết kiệm được nhiều tiền, đương nhiên là rẻ hơn.'),
      line('外婆', '比較便宜的話，那就應該在網路上買才划算，可是我的身材不好，模特兒穿起來好看，我穿，不見得好看。', '比较便宜的话，那就应该在网路上买才划算，可是我的身材不好，模特儿穿起来好看，我穿，不见得好看。', 'Bǐjiào piányí de huà, nà jiù yīnggāi zài wǎnglù shàng mǎi cái huásuàn, kěshì wǒ de shēncái bù hǎo, mótèr chuān qǐlái hǎokàn, wǒ chuān, bújiàndé hǎokàn.', 'Nếu rẻ hơn thì phải mua trên mạng mới hời. Nhưng dáng bà không đẹp, người mẫu mặc lên thì đẹp, bà mặc chưa chắc đã đẹp.'),
      line('李文麗', '外婆，網路商店裡的款式多得不得了。一定有合適的。', '外婆，网路商店里的款式多得不得了。一定有合适的。', 'Wàipó, wǎnglù shāngdiàn lǐ de kuǎnshì duō de bùdéliǎo. Yídìng yǒu héshì de.', 'Bà ơi, cửa hàng trên mạng nhiều kiểu dáng vô cùng. Thế nào cũng có cái hợp.'),
      line('外婆', '會不會買到仿冒品或是有瑕疵的東西呢？聽說網路上有的圖片跟實際的商品落差很大，我怎麼能相信賣家提供的圖片和資訊呢？', '会不会买到仿冒品或是有瑕疵的东西呢？听说网路上有的图片跟实际的商品落差很大，我怎么能相信卖家提供的图片和资讯呢？', 'Huì bú huì mǎi dào fǎngmàopǐn huòshì yǒu xiácī de dōngxi ne? Tīngshuō wǎnglù shàng yǒude túpiàn gēn shíjì de shāngpǐn luòchā hěn dà, wǒ zěnme néng xiāngxìn màijiā tígōng de túpiàn hàn zīxùn ne?', 'Liệu có mua phải hàng nhái hay đồ bị lỗi không? Nghe nói trên mạng có những hình ảnh khác xa hàng thật, bà làm sao tin được hình ảnh và thông tin người bán đưa ra?'),
      line('李文麗', '要是對商品有疑問的話，可以直接上網問賣家，如果不相信那家網路商店，就不要買他們的東西嘛！', '要是对商品有疑问的话，可以直接上网问卖家，如果不相信那家网路商店，就不要买他们的东西嘛！', 'Yàoshì duì shāngpǐn yǒu yíwèn de huà, kěyǐ zhíjiē shàngwǎng wèn màijiā, rúguǒ bù xiāngxìn nà jiā wǎnglù shāngdiàn, jiù búyào mǎi tāmen de dōngxi ma!', 'Nếu thắc mắc về hàng thì bà cứ lên mạng hỏi thẳng người bán. Còn không tin cửa hàng đó thì đừng mua đồ của họ là được mà!'),
      line('外婆', '我這麼老了才開始用電腦，現在還用不慣，我平常只上網瀏覽，從來沒上網買過東西，我怕買了會後悔。', '我这么老了才开始用电脑，现在还用不惯，我平常只上网浏览，从来没上网买过东西，我怕买了会后悔。', 'Wǒ zhème lǎo le cái kāishǐ yòng diànnǎo, xiànzài hái yòng bú guàn, wǒ píngcháng zhǐ shàngwǎng liúlǎn, cónglái méi shàngwǎng mǎi guò dōngxi, wǒ pà mǎi le huì hòuhuǐ.', 'Bà già thế này rồi mới bắt đầu dùng máy tính, đến giờ vẫn chưa quen. Bình thường bà chỉ lên mạng lướt xem, chưa mua gì trên mạng bao giờ, bà sợ mua rồi lại hối hận.'),
      line('李文麗', '外婆，不滿意可以退換。網路購物很方便，不必出門，不管白天還是深夜，任何時間都可以買。', '外婆，不满意可以退换。网路购物很方便，不必出门，不管白天还是深夜，任何时间都可以买。', 'Wàipó, bù mǎnyì kěyǐ tuìhuàn. Wǎnglù gòuwù hěn fāngbiàn, búbì chūmén, bùguǎn báitiān háishì shēnyè, rènhé shíjiān dōu kěyǐ mǎi.', 'Bà ơi, không ưng thì đổi trả được. Mua trên mạng tiện lắm, không phải ra khỏi nhà, ban ngày hay đêm khuya, lúc nào cũng mua được.'),
      line('外婆', '網路購物真的那麼好嗎？上網用信用卡買東西有沒有風險？會不會被駭客盜用？', '网路购物真的那么好吗？上网用信用卡买东西有没有风险？会不会被骇客盗用？', 'Wǎnglù gòuwù zhēn de nàme hǎo ma? Shàngwǎng yòng xìnyòng kǎ mǎi dōngxi yǒu méiyǒu fēngxiǎn? Huì bú huì bèi hàikè dàoyòng?', 'Mua hàng trên mạng tốt đến thế thật à? Lên mạng dùng thẻ tín dụng mua đồ có rủi ro không? Có bị tin tặc dùng trộm thẻ không?'),
      line('李文麗', '是有風險啊！不過只要選擇經過認證的安全網站，就不會有問題了。', '是有风险啊！不过只要选择经过认证的安全网站，就不会有问题了。', 'Shì yǒu fēngxiǎn a! Búguò zhǐyào xuǎnzé jīngguò rènzhèng de ānquán wǎngzhàn, jiù bú huì yǒu wèntí le.', 'Rủi ro thì có ạ! Nhưng chỉ cần chọn trang web an toàn đã được chứng nhận là không sao.'),
      line('外婆', '嗯，那我去網路上看看有沒有我喜歡的。', '嗯，那我去网路上看看有没有我喜欢的。', 'Ǹg, nà wǒ qù wǎnglù shàng kànkan yǒu méiyǒu wǒ xǐhuān de.', 'Ừ, thế để bà lên mạng xem có cái nào bà thích không.'),
      line('李文麗', '雲端科技進步了，利用網路購物的人越來越多，現在有很多銀髮族也上網買東西。上次我們去逛百貨公司，花了好多時間，妳累得走不動了。妳不記得了嗎？', '云端科技进步了，利用网路购物的人越来越多，现在有很多银发族也上网买东西。上次我们去逛百货公司，花了好多时间，妳累得走不动了。妳不记得了吗？', 'Yúnduān kējì jìnbù le, lìyòng wǎnglù gòuwù de rén yuè lái yuè duō, xiànzài yǒu hěn duō yínfǎzú yě shàngwǎng mǎi dōngxi. Shàng cì wǒmen qù guàng bǎihuò gōngsī, huā le hǎo duō shíjiān, nǐ lèi de zǒu bú dòng le. Nǐ bú jìde le ma?', 'Công nghệ đám mây tiến bộ rồi, người mua hàng trên mạng ngày càng nhiều, giờ nhiều người cao tuổi cũng lên mạng mua đồ. Lần trước mình đi trung tâm thương mại mất bao nhiêu thời gian, bà mệt đến đi không nổi. Bà không nhớ ạ?'),
      line('外婆', '是啊！人老了，體力不如從前了，以後就上網買東西好了！噢，還有，在網路商店買東西會不會收不到呢？', '是啊！人老了，体力不如从前了，以后就上网买东西好了！噢，还有，在网路商店买东西会不会收不到呢？', 'Shì a! Rén lǎo le, tǐlì bùrú cóngqián le, yǐhòu jiù shàngwǎng mǎi dōngxi hǎo le! Ō, háiyǒu, zài wǎnglù shāngdiàn mǎi dōngxi huì bú huì shōu bú dào ne?', 'Ừ nhỉ! Già rồi, sức không còn như trước, sau này cứ lên mạng mua là được! À, còn nữa, mua ở cửa hàng trên mạng liệu có khi nào không nhận được hàng không?'),
      line('李文麗', '通常有宅配和超商取貨兩種方式。要是怕收不到，就選擇超商取貨再付款的方式。外婆，妳先試試看吧！有問題再問我。', '通常有宅配和超商取货两种方式。要是怕收不到，就选择超商取货再付款的方式。外婆，妳先试试看吧！有问题再问我。', 'Tōngcháng yǒu zháipèi hàn chāoshāng qǔhuò liǎng zhǒng fāngshì. Yàoshì pà shōu bú dào, jiù xuǎnzé chāoshāng qǔhuò zài fùkuǎn de fāngshì. Wàipó, nǐ xiān shìshi kàn ba! Yǒu wèntí zài wèn wǒ.', 'Thường có hai cách: giao tận nhà và nhận hàng ở cửa hàng tiện lợi. Nếu sợ không nhận được thì bà chọn cách nhận hàng ở cửa hàng tiện lợi rồi mới trả tiền. Bà cứ thử trước đi! Có gì thì hỏi cháu.')
    ]
  ],

  shortReading: {
    traditional:
      '雲端科技改變人類的生活\n\n　　由於雲端科技的進步，無形中縮短了人們的距離。現代人用電子郵件取代紙筆寫信，也比較少看報紙、電視，直接在網路上看新聞、影集。越來越多人選擇網路購物、玩線上遊戲。任何人都可以把資料存在雲端上，也可以透過網路取得資訊。\n\n　　例如民眾開車上高速公路前，只要上網查詢路況，就可以避開塞車的路段。若要搭火車，可以利用網路訂票，等公車的時候也可以查詢公車到站時間。除了交通，雲端科技也運用在醫療、教育、商業等方面，像電子病歷、遠距教學、電子發票等等，都是很實際的例子。\n\n　　雲端科技讓我們的生活更加便利，原本以為它可以幫人們節省很多時間，沒想到它卻讓有些人更忙碌了。網路上的資訊又新又有趣，確實容易讓人上癮，特別是對那些不能控制自己的人。像小玲的表弟只想玩線上遊戲，沒興趣念書，功課退步了很多，每天上網玩到半夜，早上起不來，上課常常遲到。父母勸他，他不但不聽，還大吵大鬧，父母只好帶他去看醫生。\n\n　　醫生說，過度使用網路會影響生活與健康。對生理、心理都不好。生理上，有的人因為長時間一直盯著螢幕看，眼睛容易疲倦，視力會變差。心理上，如果不能上網，就會覺得焦慮不安。即使知道不應該一直上網，也改不了。醫生建議家長多陪伴孩子，讓他減少上網的時間。此外，要鼓勵他多參加戶外活動，這樣他的生活才會正常。\n\n　　總而言之，雲端科技給人類帶來正面的影響，同時也帶來了負面的影響。我們在享受雲端科技的便利時，要控制自己，不要沉迷在網路世界裡。',
    simplified:
      '云端科技改变人类的生活\n\n　　由于云端科技的进步，无形中缩短了人们的距离。现代人用电子邮件取代纸笔写信，也比较少看报纸、电视，直接在网路上看新闻、影集。越来越多人选择网路购物、玩线上游戏。任何人都可以把资料存在云端上，也可以透过网路取得资讯。\n\n　　例如民众开车上高速公路前，只要上网查询路况，就可以避开塞车的路段。若要搭火车，可以利用网路订票，等公车的时候也可以查询公车到站时间。除了交通，云端科技也运用在医疗、教育、商业等方面，像电子病历、远距教学、电子发票等等，都是很实际的例子。\n\n　　云端科技让我们的生活更加便利，原本以为它可以帮人们节省很多时间，没想到它却让有些人更忙碌了。网路上的资讯又新又有趣，确实容易让人上瘾，特别是对那些不能控制自己的人。像小玲的表弟只想玩线上游戏，没兴趣念书，功课退步了很多，每天上网玩到半夜，早上起不来，上课常常迟到。父母劝他，他不但不听，还大吵大闹，父母只好带他去看医生。\n\n　　医生说，过度使用网路会影响生活与健康。对生理、心理都不好。生理上，有的人因为长时间一直盯着萤幕看，眼睛容易疲倦，视力会变差。心理上，如果不能上网，就会觉得焦虑不安。即使知道不应该一直上网，也改不了。医生建议家长多陪伴孩子，让他减少上网的时间。此外，要鼓励他多参加户外活动，这样他的生活才会正常。\n\n　　总而言之，云端科技给人类带来正面的影响，同时也带来了负面的影响。我们在享受云端科技的便利时，要控制自己，不要沉迷在网路世界里。',
    vietnamese:
      'Công nghệ đám mây thay đổi cuộc sống của loài người\n\nNhờ sự tiến bộ của công nghệ đám mây, khoảng cách giữa người với người đã vô hình trung được rút ngắn. Người hiện đại dùng thư điện tử thay cho việc viết thư bằng giấy bút, cũng ít đọc báo, xem tivi hơn mà xem tin tức, phim bộ ngay trên mạng. Ngày càng nhiều người chọn mua sắm trên mạng, chơi game trực tuyến. Ai cũng có thể lưu dữ liệu lên đám mây, cũng có thể lấy thông tin qua mạng.\n\nVí dụ, trước khi lái xe lên đường cao tốc, người dân chỉ cần lên mạng tra tình hình giao thông là có thể tránh đoạn đường bị kẹt. Nếu đi tàu hỏa thì đặt vé qua mạng, lúc đợi xe buýt cũng tra được giờ xe đến trạm. Ngoài giao thông, công nghệ đám mây còn được ứng dụng trong y tế, giáo dục, thương mại..., như bệnh án điện tử, dạy học từ xa, hóa đơn điện tử, đều là những ví dụ rất thực tế.\n\nCông nghệ đám mây khiến cuộc sống chúng ta càng thêm tiện lợi. Vốn tưởng nó giúp con người tiết kiệm được nhiều thời gian, không ngờ nó lại khiến một số người bận rộn hơn. Thông tin trên mạng vừa mới vừa thú vị, quả thật dễ làm người ta nghiện, nhất là những người không tự kiểm soát được mình. Như em họ của Tiểu Linh chỉ muốn chơi game trực tuyến, không hứng thú học hành, việc học sa sút nhiều, ngày nào cũng lên mạng chơi đến nửa đêm, sáng không dậy nổi, đi học thường xuyên muộn. Bố mẹ khuyên, cậu ấy không những không nghe mà còn làm ầm ĩ lên, bố mẹ đành phải đưa đi khám bác sĩ.\n\nBác sĩ nói dùng mạng quá độ sẽ ảnh hưởng đến đời sống và sức khỏe, không tốt cho cả thể chất lẫn tâm lý. Về thể chất, có người vì nhìn chằm chằm vào màn hình suốt thời gian dài nên mắt dễ mỏi, thị lực kém đi. Về tâm lý, nếu không được lên mạng thì sẽ thấy bồn chồn lo lắng. Dù biết không nên lên mạng suốt cũng không bỏ được. Bác sĩ khuyên phụ huynh ở bên con nhiều hơn để con giảm thời gian lên mạng. Ngoài ra, nên khuyến khích con tham gia nhiều hoạt động ngoài trời, như vậy cuộc sống của con mới bình thường được.\n\nTóm lại, công nghệ đám mây mang đến cho loài người những ảnh hưởng tích cực, đồng thời cũng mang đến ảnh hưởng tiêu cực. Khi hưởng sự tiện lợi của công nghệ đám mây, chúng ta phải biết kiểm soát bản thân, đừng chìm đắm trong thế giới mạng.'
  },

  phrases: [
    { group: 'vocab1', phraseTraditional: '雲端科技', phraseSimplified: '云端科技', pinyin: 'yúnduān kējì', meaningVi: 'công nghệ đám mây' },
    { group: 'vocab1', phraseTraditional: '宅經濟', phraseSimplified: '宅经济', pinyin: 'zhái jīngjì', meaningVi: 'kinh tế tại gia (mua bán qua mạng ngay tại nhà)' },
    { group: 'vocab1', phraseTraditional: '用不慣', phraseSimplified: '用不惯', pinyin: 'yòng bú guàn', meaningVi: 'dùng không quen' },
    { group: 'vocab1', phraseTraditional: '退換', phraseSimplified: '退换', pinyin: 'tuìhuàn', meaningVi: 'đổi trả hàng' },
    { group: 'vocab1', phraseTraditional: '信用卡', phraseSimplified: '信用卡', pinyin: 'xìnyòng kǎ', meaningVi: 'thẻ tín dụng' },
    { group: 'vocab2', phraseTraditional: '無形中', phraseSimplified: '无形中', pinyin: 'wúxíng zhōng', meaningVi: 'vô hình trung, lúc nào không hay' },
    { group: 'vocab2', phraseTraditional: '遠距教學', phraseSimplified: '远距教学', pinyin: 'yuǎnjù jiàoxué', meaningVi: 'dạy học từ xa' },
    { group: 'vocab2', phraseTraditional: '大吵大鬧', phraseSimplified: '大吵大闹', pinyin: 'dà chǎo dà nào', meaningVi: 'làm ầm ĩ, gây gổ om sòm' },
    { group: 'vocab2', phraseTraditional: '焦慮不安', phraseSimplified: '焦虑不安', pinyin: 'jiāolǜ bù’ān', meaningVi: 'lo lắng bồn chồn' },
    { group: 'vocab2', phraseTraditional: '總而言之', phraseSimplified: '总而言之', pinyin: 'zǒng ér yán zhī', meaningVi: 'tóm lại, nói tóm lại' }
  ],

  vocab: [
    // 生詞一
    word(1, 'vocab1', 1, '外婆', '外婆', 'wàipó', ['N'], 'bà ngoại', 'grandma', ['李文麗想改變外婆的購物習慣。', '李文丽想改变外婆的购物习惯。', 'Lý Văn Lệ muốn thay đổi thói quen mua sắm của bà ngoại.'], ['暑假的時候，我常去外婆家住。', '暑假的时候，我常去外婆家住。', 'Nghỉ hè mình thường đến nhà bà ngoại ở.']),
    word(2, 'vocab1', 2, '女裝', '女装', 'nǚzhuāng', ['N'], 'quần áo nữ', 'women’s apparel', ['網路商店就有很多流行女裝。', '网路商店就有很多流行女装。', 'Cửa hàng trên mạng có rất nhiều đồ nữ hợp mốt.'], ['百貨公司的三樓是賣女裝的。', '百货公司的三楼是卖女装的。', 'Tầng ba trung tâm thương mại bán đồ nữ.']),
    word(3, 'vocab1', 3, '何必', '何必', 'hébì', ['Adv'], 'hà tất, việc gì phải', 'why bother, why must', ['何必去百貨公司呢？', '何必去百货公司呢？', 'Việc gì phải ra trung tâm thương mại?'], ['只是小事，何必生這麼大的氣？', '只是小事，何必生这么大的气？', 'Chuyện nhỏ thôi, việc gì phải giận đến thế?']),
    word(4, 'vocab1', 4, '指', '指', 'zhǐ', ['Vst'], 'chỉ, có nghĩa là', 'to mean, to indicate', ['「宅」是指在家裡。', '「宅」是指在家里。', '"Trạch" là chỉ việc ở trong nhà.'], ['他說的「老地方」是指學校旁邊的咖啡店。', '他说的「老地方」是指学校旁边的咖啡店。', '"Chỗ cũ" anh ấy nói là chỉ quán cà phê cạnh trường.']),
    word(5, 'vocab1', 5, '划算', '划算', 'huásuàn', ['Vs'], 'hời, đáng đồng tiền', 'cost effective, a good deal', ['應該在網路上買才划算。', '应该在网路上买才划算。', 'Phải mua trên mạng mới hời.'], ['買兩個比買一個划算多了。', '买两个比买一个划算多了。', 'Mua hai cái hời hơn mua một cái nhiều.']),
    word(6, 'vocab1', 6, '身材', '身材', 'shēncái', ['N'], 'vóc dáng, thân hình', 'figure, build, body shape', ['可是我的身材不好。', '可是我的身材不好。', 'Nhưng dáng của bà không đẹp.'], ['她每天運動，身材保持得很好。', '她每天运动，身材保持得很好。', 'Ngày nào cô ấy cũng tập thể dục nên giữ dáng rất đẹp.']),
    word(7, 'vocab1', 7, '模特兒', '模特儿', 'mótèr', ['N'], 'người mẫu', 'model', ['模特兒穿起來好看，我穿不見得好看。', '模特儿穿起来好看，我穿不见得好看。', 'Người mẫu mặc thì đẹp, mình mặc chưa chắc đẹp.'], ['她長得很高，以前當過模特兒。', '她长得很高，以前当过模特儿。', 'Cô ấy rất cao, trước đây từng làm người mẫu.']),
    word(8, 'vocab1', 8, '不見得', '不见得', 'bújiàndé', ['Adv'], 'chưa chắc, không hẳn', 'not necessarily', ['我穿，不見得好看。', '我穿，不见得好看。', 'Bà mặc chưa chắc đã đẹp.'], ['貴的東西不見得好。', '贵的东西不见得好。', 'Đồ đắt chưa chắc đã tốt.']),
    word(9, 'vocab1', 9, '仿冒品', '仿冒品', 'fǎngmàopǐn', ['N'], 'hàng nhái, hàng giả', 'knock-off, counterfeit product', ['會不會買到仿冒品呢？', '会不会买到仿冒品呢？', 'Liệu có mua phải hàng nhái không?'], ['這個包包太便宜了，可能是仿冒品。', '这个包包太便宜了，可能是仿冒品。', 'Cái túi này rẻ quá, có thể là hàng nhái.']),
    word(10, 'vocab1', 10, '瑕疵', '瑕疵', 'xiácī', ['N'], 'lỗi, khuyết điểm (của hàng hóa)', 'defect', ['會不會買到有瑕疵的東西呢？', '会不会买到有瑕疵的东西呢？', 'Liệu có mua phải đồ bị lỗi không?'], ['這件衣服有一點瑕疵，所以打五折。', '这件衣服有一点瑕疵，所以打五折。', 'Cái áo này có chút lỗi nên giảm một nửa.']),
    word(11, 'vocab1', 11, '圖片', '图片', 'túpiàn', ['N'], 'hình ảnh, tranh ảnh', 'picture', ['網路上有的圖片跟實際的商品落差很大。', '网路上有的图片跟实际的商品落差很大。', 'Có những hình trên mạng khác xa hàng thật.'], ['這本書裡有很多漂亮的圖片。', '这本书里有很多漂亮的图片。', 'Trong cuốn sách này có nhiều hình đẹp.']),
    word(12, 'vocab1', 12, '落差', '落差', 'luòchā', ['N'], 'sự chênh lệch, khoảng cách', 'difference, gap', ['圖片跟實際的商品落差很大。', '图片跟实际的商品落差很大。', 'Hình ảnh chênh lệch nhiều so với hàng thật.'], ['理想跟現實常常有落差。', '理想跟现实常常有落差。', 'Lý tưởng và thực tế thường có khoảng cách.']),
    word(13, 'vocab1', 13, '提供', '提供', 'tígōng', ['V'], 'cung cấp, đưa ra', 'to offer, to provide', ['我怎麼能相信賣家提供的圖片和資訊呢？', '我怎么能相信卖家提供的图片和资讯呢？', 'Làm sao tin được hình ảnh và thông tin người bán đưa ra?'], ['學校提供學生很多打工的機會。', '学校提供学生很多打工的机会。', 'Trường cung cấp cho sinh viên nhiều cơ hội làm thêm.']),
    word(14, 'vocab1', 14, '資訊', '资讯', 'zīxùn', ['N'], 'thông tin', 'information', ['也可以透過網路取得資訊。', '也可以透过网路取得资讯。', 'Cũng có thể lấy thông tin qua mạng.'], ['這個網站提供很多旅行的資訊。', '这个网站提供很多旅行的资讯。', 'Trang web này cung cấp nhiều thông tin du lịch.']),
    word(15, 'vocab1', 15, '疑問', '疑问', 'yíwèn', ['N'], 'thắc mắc, nghi vấn', 'question, doubt', ['要是對商品有疑問的話，可以直接上網問賣家。', '要是对商品有疑问的话，可以直接上网问卖家。', 'Nếu thắc mắc về hàng thì có thể hỏi thẳng người bán trên mạng.'], ['大家對這個計畫還有很多疑問。', '大家对这个计画还有很多疑问。', 'Mọi người vẫn còn nhiều thắc mắc về kế hoạch này.']),
    word(16, 'vocab1', 16, '嘛', '嘛', 'ma', ['Ptc'], 'mà, chứ (trợ từ: điều hiển nhiên)', 'sentence particle: it is obvious that', ['不相信那家商店，就不要買他們的東西嘛！', '不相信那家商店，就不要买他们的东西嘛！', 'Không tin cửa hàng đó thì đừng mua đồ của họ là được mà!'], ['我幫你是應該的，我們是朋友嘛！', '我帮你是应该的，我们是朋友嘛！', 'Mình giúp bạn là đương nhiên, bạn bè mà!']),
    word(17, 'vocab1', 17, '慣', '惯', 'guàn', ['Ptc'], 'quen (sau động từ)', 'to be used to, accustomed to', ['現在還用不慣。', '现在还用不惯。', 'Bây giờ vẫn dùng chưa quen.'], ['他已經吃慣了台灣菜。', '他已经吃惯了台湾菜。', 'Anh ấy đã ăn quen món Đài Loan.']),
    word(18, 'vocab1', 18, '瀏覽', '浏览', 'liúlǎn', ['V'], 'lướt xem, duyệt (web)', 'to browse, to surf the internet', ['我平常只上網瀏覽。', '我平常只上网浏览。', 'Bình thường bà chỉ lên mạng lướt xem.'], ['他每天早上都先瀏覽一下新聞。', '他每天早上都先浏览一下新闻。', 'Sáng nào anh ấy cũng lướt xem tin tức trước.']),
    word(19, 'vocab1', 19, '後悔', '后悔', 'hòuhuǐ', ['Vs'], 'hối hận', 'to regret', ['我怕買了會後悔。', '我怕买了会后悔。', 'Bà sợ mua rồi lại hối hận.'], ['我很後悔年輕的時候沒好好念書。', '我很后悔年轻的时候没好好念书。', 'Mình rất hối hận hồi trẻ không học hành tử tế.']),
    word(20, 'vocab1', 20, '深夜', '深夜', 'shēnyè', ['N'], 'đêm khuya', 'late at night', ['不管白天還是深夜，任何時間都可以買。', '不管白天还是深夜，任何时间都可以买。', 'Ban ngày hay đêm khuya, lúc nào cũng mua được.'], ['他常常工作到深夜才回家。', '他常常工作到深夜才回家。', 'Anh ấy thường làm đến đêm khuya mới về.']),
    word(21, 'vocab1', 21, '任何', '任何', 'rènhé', ['Det'], 'bất kỳ, bất cứ', 'any', ['任何時間都可以買。', '任何时间都可以买。', 'Lúc nào cũng mua được.'], ['有任何問題，都可以問我。', '有任何问题，都可以问我。', 'Có bất cứ vấn đề gì đều có thể hỏi mình.']),
    word(22, 'vocab1', 22, '駭客', '骇客', 'hàikè', ['N'], 'tin tặc', 'hacker', ['會不會被駭客盜用？', '会不会被骇客盗用？', 'Có bị tin tặc dùng trộm không?'], ['那家公司的網站被駭客入侵了。', '那家公司的网站被骇客入侵了。', 'Trang web của công ty đó bị tin tặc xâm nhập.']),
    word(23, 'vocab1', 23, '盜用', '盗用', 'dàoyòng', ['V'], 'dùng trộm, đánh cắp để dùng', 'to steal and use illegitimately', ['信用卡會不會被駭客盜用？', '信用卡会不会被骇客盗用？', 'Thẻ tín dụng có bị tin tặc dùng trộm không?'], ['他的帳號被人盜用了。', '他的帐号被人盗用了。', 'Tài khoản của anh ấy bị người khác dùng trộm.']),
    word(24, 'vocab1', 24, '認證', '认证', 'rènzhèng', ['V', 'N'], 'chứng nhận, xác thực', 'to certify; certification', ['只要選擇經過認證的安全網站，就不會有問題了。', '只要选择经过认证的安全网站，就不会有问题了。', 'Chỉ cần chọn trang web an toàn đã được chứng nhận là không sao.'], ['這個產品通過了安全認證。', '这个产品通过了安全认证。', 'Sản phẩm này đã đạt chứng nhận an toàn.']),
    word(25, 'vocab1', 25, '銀髮族', '银发族', 'yínfǎzú', ['N'], 'người cao tuổi', 'senior citizens', ['現在有很多銀髮族也上網買東西。', '现在有很多银发族也上网买东西。', 'Giờ nhiều người cao tuổi cũng lên mạng mua đồ.'], ['這個旅行團是專門為銀髮族設計的。', '这个旅行团是专门为银发族设计的。', 'Tour này được thiết kế riêng cho người cao tuổi.']),
    word(26, 'vocab1', 26, '從前', '从前', 'cóngqián', ['N'], 'trước đây, ngày trước', 'in the past, formerly', ['體力不如從前了。', '体力不如从前了。', 'Sức khỏe không còn như trước.'], ['這裡從前是一片農田。', '这里从前是一片农田。', 'Chỗ này trước đây là một cánh đồng.']),
    word(27, 'vocab1', 27, '通常', '通常', 'tōngcháng', ['Adv'], 'thông thường, thường', 'generally, usually', ['通常有宅配和超商取貨兩種方式。', '通常有宅配和超商取货两种方式。', 'Thường có hai cách: giao tận nhà và nhận ở cửa hàng tiện lợi.'], ['我週末通常在家休息。', '我周末通常在家休息。', 'Cuối tuần mình thường nghỉ ở nhà.']),
    word(28, 'vocab1', 28, '取貨', '取货', 'qǔhuò', ['V-sep'], 'nhận hàng, lấy hàng', 'to pick up goods', ['就選擇超商取貨再付款的方式。', '就选择超商取货再付款的方式。', 'Thì chọn cách nhận hàng ở cửa hàng tiện lợi rồi mới trả tiền.'], ['請在三天內到店取貨。', '请在三天内到店取货。', 'Vui lòng đến cửa hàng nhận hàng trong vòng ba ngày.']),
    word(29, 'vocab1', 29, '付款', '付款', 'fùkuǎn', ['V-sep'], 'trả tiền, thanh toán', 'to make payment', ['超商取貨再付款。', '超商取货再付款。', 'Nhận hàng ở cửa hàng tiện lợi rồi mới trả tiền.'], ['你可以用信用卡付款。', '你可以用信用卡付款。', 'Bạn có thể thanh toán bằng thẻ tín dụng.']),

    // 生詞二
    word(30, 'vocab2', 1, '縮短', '缩短', 'suōduǎn', ['Vp'], 'rút ngắn', 'to shorten', ['無形中縮短了人們的距離。', '无形中缩短了人们的距离。', 'Vô hình trung đã rút ngắn khoảng cách giữa mọi người.'], ['高鐵縮短了台北到高雄的時間。', '高铁缩短了台北到高雄的时间。', 'Tàu cao tốc rút ngắn thời gian từ Đài Bắc đến Cao Hùng.']),
    word(31, 'vocab2', 2, '人們', '人们', 'rénmen', ['N'], 'mọi người, người ta', 'people in general', ['原本以為它可以幫人們節省很多時間。', '原本以为它可以帮人们节省很多时间。', 'Vốn tưởng nó giúp mọi người tiết kiệm nhiều thời gian.'], ['現在人們越來越重視健康。', '现在人们越来越重视健康。', 'Bây giờ người ta ngày càng coi trọng sức khỏe.']),
    word(32, 'vocab2', 3, '距離', '距离', 'jùlí', ['N'], 'khoảng cách', 'distance', ['網路縮短了人們的距離。', '网路缩短了人们的距离。', 'Mạng rút ngắn khoảng cách giữa mọi người.'], ['我家跟學校的距離很近。', '我家跟学校的距离很近。', 'Khoảng cách từ nhà mình đến trường rất gần.']),
    word(33, 'vocab2', 4, '取代', '取代', 'qǔdài', ['V'], 'thay thế', 'to replace', ['現代人用電子郵件取代紙筆寫信。', '现代人用电子邮件取代纸笔写信。', 'Người hiện đại dùng thư điện tử thay cho viết thư bằng giấy bút.'], ['機器不能完全取代人。', '机器不能完全取代人。', 'Máy móc không thể thay thế hoàn toàn con người.']),
    word(34, 'vocab2', 5, '信', '信', 'xìn', ['N'], 'thư, bức thư', 'letter, mail', ['現在很少人用紙筆寫信了。', '现在很少人用纸笔写信了。', 'Giờ ít người viết thư bằng giấy bút.'], ['我昨天收到了一封信。', '我昨天收到了一封信。', 'Hôm qua mình nhận được một lá thư.']),
    word(35, 'vocab2', 6, '影集', '影集', 'yǐngjí', ['N'], 'phim bộ (truyền hình)', 'TV series', ['直接在網路上看新聞、影集。', '直接在网路上看新闻、影集。', 'Xem tin tức, phim bộ ngay trên mạng.'], ['這部美國影集很受歡迎。', '这部美国影集很受欢迎。', 'Bộ phim Mỹ này rất được ưa chuộng.']),
    word(36, 'vocab2', 7, '取得', '取得', 'qǔdé', ['V'], 'lấy được, đạt được', 'to obtain, to access', ['也可以透過網路取得資訊。', '也可以透过网路取得资讯。', 'Cũng có thể lấy thông tin qua mạng.'], ['他去年取得了碩士學位。', '他去年取得了硕士学位。', 'Năm ngoái anh ấy đã lấy được bằng thạc sĩ.']),
    word(37, 'vocab2', 8, '例如', '例如', 'lìrú', ['Vst'], 'ví dụ như', 'for example', ['例如民眾開車上高速公路前，可以上網查詢路況。', '例如民众开车上高速公路前，可以上网查询路况。', 'Ví dụ, trước khi lái xe lên cao tốc, người dân có thể tra tình hình giao thông.'], ['我喜歡戶外活動，例如爬山、游泳。', '我喜欢户外活动，例如爬山、游泳。', 'Mình thích hoạt động ngoài trời, ví dụ như leo núi, bơi lội.']),
    word(38, 'vocab2', 9, '民眾', '民众', 'mínzhòng', ['N'], 'người dân, dân chúng', 'the public', ['民眾開車前可以上網查詢路況。', '民众开车前可以上网查询路况。', 'Người dân có thể tra tình hình giao thông trước khi lái xe.'], ['政府提醒民眾注意颱風。', '政府提醒民众注意台风。', 'Chính quyền nhắc người dân đề phòng bão.']),
    word(39, 'vocab2', 10, '高速公路', '高速公路', 'gāosù gōnglù', ['N'], 'đường cao tốc', 'highway, freeway', ['民眾開車上高速公路前，只要上網查詢路況。', '民众开车上高速公路前，只要上网查询路况。', 'Trước khi lái xe lên cao tốc, người dân chỉ cần lên mạng tra tình hình.'], ['放假的時候，高速公路常常塞車。', '放假的时候，高速公路常常塞车。', 'Ngày nghỉ, đường cao tốc hay bị kẹt xe.']),
    word(40, 'vocab2', 11, '前', '前', 'qián', ['N'], 'trước (khi), văn trang trọng', 'before (formal)', ['開車上高速公路前，要查詢路況。', '开车上高速公路前，要查询路况。', 'Trước khi lên đường cao tốc phải tra tình hình giao thông.'], ['睡覺前不要喝咖啡。', '睡觉前不要喝咖啡。', 'Đừng uống cà phê trước khi ngủ.']),
    word(41, 'vocab2', 12, '查詢', '查询', 'cháxún', ['V'], 'tra cứu', 'to look up, to check', ['等公車的時候也可以查詢公車到站時間。', '等公车的时候也可以查询公车到站时间。', 'Lúc đợi xe buýt cũng tra được giờ xe đến trạm.'], ['你可以上網查詢考試成績。', '你可以上网查询考试成绩。', 'Bạn có thể lên mạng tra điểm thi.']),
    word(42, 'vocab2', 13, '路況', '路况', 'lùkuàng', ['N'], 'tình hình đường sá, giao thông', 'road or traffic conditions', ['只要上網查詢路況，就可以避開塞車的路段。', '只要上网查询路况，就可以避开塞车的路段。', 'Chỉ cần tra tình hình giao thông là tránh được đoạn kẹt xe.'], ['出發以前，我們先看看路況吧。', '出发以前，我们先看看路况吧。', 'Trước khi xuất phát, mình xem tình hình đường sá đã.']),
    word(43, 'vocab2', 14, '避開', '避开', 'bìkāi', ['V'], 'tránh, né', 'to avoid', ['就可以避開塞車的路段。', '就可以避开塞车的路段。', 'Là có thể tránh được đoạn đường kẹt xe.'], ['我們早一點出門，避開上下班時間吧。', '我们早一点出门，避开上下班时间吧。', 'Mình đi sớm một chút để tránh giờ cao điểm đi.']),
    word(44, 'vocab2', 15, '路段', '路段', 'lùduàn', ['N'], 'đoạn đường', 'section of road', ['避開塞車的路段。', '避开塞车的路段。', 'Tránh đoạn đường kẹt xe.'], ['這個路段常常發生車禍。', '这个路段常常发生车祸。', 'Đoạn đường này hay xảy ra tai nạn.']),
    word(45, 'vocab2', 16, '若', '若', 'ruò', ['Conj'], 'nếu (văn trang trọng)', 'if, supposing', ['若要搭火車，可以利用網路訂票。', '若要搭火车，可以利用网路订票。', 'Nếu đi tàu hỏa thì có thể đặt vé qua mạng.'], ['若有問題，請打電話給我。', '若有问题，请打电话给我。', 'Nếu có vấn đề, xin gọi điện cho tôi.']),
    word(46, 'vocab2', 17, '運用', '运用', 'yùnyòng', ['V'], 'vận dụng, ứng dụng', 'to use, to employ', ['雲端科技也運用在醫療、教育、商業等方面。', '云端科技也运用在医疗、教育、商业等方面。', 'Công nghệ đám mây còn được ứng dụng trong y tế, giáo dục, thương mại.'], ['他很會運用時間。', '他很会运用时间。', 'Anh ấy rất biết tận dụng thời gian.']),
    word(47, 'vocab2', 18, '病歷', '病历', 'bìnglì', ['N'], 'bệnh án', 'medical records', ['電子病歷是很實際的例子。', '电子病历是很实际的例子。', 'Bệnh án điện tử là một ví dụ rất thực tế.'], ['醫生看了他的病歷以後，才開藥。', '医生看了他的病历以后，才开药。', 'Bác sĩ xem bệnh án của anh ấy rồi mới kê thuốc.']),
    word(48, 'vocab2', 19, '例子', '例子', 'lìzi', ['N'], 'ví dụ', 'example', ['這些都是很實際的例子。', '这些都是很实际的例子。', 'Đây đều là những ví dụ rất thực tế.'], ['請你舉一個例子。', '请你举一个例子。', 'Bạn hãy nêu một ví dụ.']),
    word(49, 'vocab2', 20, '更加', '更加', 'gèngjiā', ['Adv'], 'càng thêm, hơn nữa', 'even more', ['雲端科技讓我們的生活更加便利。', '云端科技让我们的生活更加便利。', 'Công nghệ đám mây khiến cuộc sống càng thêm tiện lợi.'], ['下雨以後，天氣更加涼快了。', '下雨以后，天气更加凉快了。', 'Sau cơn mưa, trời càng mát hơn.']),
    word(50, 'vocab2', 21, '原本', '原本', 'yuánběn', ['Adv'], 'vốn, ban đầu', 'originally', ['原本以為它可以幫人們節省很多時間。', '原本以为它可以帮人们节省很多时间。', 'Vốn tưởng nó giúp tiết kiệm nhiều thời gian.'], ['我原本想去旅行，後來沒去。', '我原本想去旅行，后来没去。', 'Ban đầu mình định đi du lịch, sau lại không đi.']),
    word(51, 'vocab2', 22, '忙碌', '忙碌', 'mánglù', ['Vs'], 'bận rộn', 'busy', ['沒想到它卻讓有些人更忙碌了。', '没想到它却让有些人更忙碌了。', 'Không ngờ nó lại khiến một số người bận rộn hơn.'], ['爸爸每天都過著忙碌的生活。', '爸爸每天都过着忙碌的生活。', 'Ngày nào bố cũng sống bận rộn.']),
    word(52, 'vocab2', 23, '確實', '确实', 'quèshí', ['Adv'], 'quả thật, đúng là', 'indeed', ['確實容易讓人上癮。', '确实容易让人上瘾。', 'Quả thật dễ làm người ta nghiện.'], ['這個問題確實很難解決。', '这个问题确实很难解决。', 'Vấn đề này đúng là khó giải quyết.']),
    word(53, 'vocab2', 24, '控制', '控制', 'kòngzhì', ['V'], 'kiểm soát, khống chế', 'to control', ['要控制自己，不要沉迷在網路世界裡。', '要控制自己，不要沉迷在网路世界里。', 'Phải kiểm soát bản thân, đừng chìm đắm trong thế giới mạng.'], ['醫生要他控制體重。', '医生要他控制体重。', 'Bác sĩ bảo anh ấy kiểm soát cân nặng.']),
    word(54, 'vocab2', 25, '表弟', '表弟', 'biǎodì', ['N'], 'em họ (trai, khác họ)', 'younger male cousin (maternal side or father’s sisters’ side)', ['小玲的表弟只想玩線上遊戲。', '小玲的表弟只想玩线上游戏。', 'Em họ của Tiểu Linh chỉ muốn chơi game trực tuyến.'], ['我表弟今年剛上大學。', '我表弟今年刚上大学。', 'Em họ mình năm nay mới vào đại học.']),
    word(55, 'vocab2', 26, '退步', '退步', 'tuìbù', ['Vp'], 'sa sút, thụt lùi', 'to regress, to get worse', ['功課退步了很多。', '功课退步了很多。', 'Việc học sa sút nhiều.'], ['很久沒練習，我的中文退步了。', '很久没练习，我的中文退步了。', 'Lâu không luyện, tiếng Trung của mình kém đi.']),
    word(56, 'vocab2', 27, '過度', '过度', 'guòdù', ['Adv'], 'quá độ, quá mức', 'excessively', ['過度使用網路會影響生活與健康。', '过度使用网路会影响生活与健康。', 'Dùng mạng quá mức sẽ ảnh hưởng đến đời sống và sức khỏe.'], ['過度減肥對身體不好。', '过度减肥对身体不好。', 'Giảm cân quá mức không tốt cho cơ thể.']),
    word(57, 'vocab2', 28, '與', '与', 'yǔ', ['Conj'], 'và (văn trang trọng)', 'and (formal)', ['會影響生活與健康。', '会影响生活与健康。', 'Sẽ ảnh hưởng đến đời sống và sức khỏe.'], ['這本書介紹台灣的歷史與文化。', '这本书介绍台湾的历史与文化。', 'Cuốn sách này giới thiệu lịch sử và văn hóa Đài Loan.']),
    word(58, 'vocab2', 29, '生理', '生理', 'shēnglǐ', ['N'], 'thể chất, sinh lý', 'physical health, physiology', ['對生理、心理都不好。', '对生理、心理都不好。', 'Không tốt cho cả thể chất lẫn tâm lý.'], ['壓力太大也會影響生理健康。', '压力太大也会影响生理健康。', 'Áp lực quá lớn cũng ảnh hưởng đến sức khỏe thể chất.']),
    word(59, 'vocab2', 30, '盯', '盯', 'dīng', ['V'], 'nhìn chằm chằm', 'to stare', ['長時間一直盯著螢幕看。', '长时间一直盯着萤幕看。', 'Nhìn chằm chằm vào màn hình suốt thời gian dài.'], ['你別一直盯著手機。', '你别一直盯着手机。', 'Đừng dán mắt vào điện thoại mãi.']),
    word(60, 'vocab2', 31, '螢幕', '萤幕', 'yíngmù', ['N'], 'màn hình', 'screen, monitor', ['一直盯著螢幕看，眼睛容易疲倦。', '一直盯着萤幕看，眼睛容易疲倦。', 'Cứ nhìn màn hình thì mắt dễ mỏi.'], ['我的手機螢幕破了。', '我的手机萤幕破了。', 'Màn hình điện thoại của mình bị vỡ.']),
    word(61, 'vocab2', 32, '疲倦', '疲倦', 'píjuàn', ['Vs'], 'mệt mỏi', 'tired, fatigued', ['眼睛容易疲倦。', '眼睛容易疲倦。', 'Mắt dễ mỏi.'], ['加班了一個星期，他覺得很疲倦。', '加班了一个星期，他觉得很疲倦。', 'Tăng ca cả tuần, anh ấy thấy rất mệt.']),
    word(62, 'vocab2', 33, '視力', '视力', 'shìlì', ['N'], 'thị lực', 'vision, eyesight', ['視力會變差。', '视力会变差。', 'Thị lực sẽ kém đi.'], ['看書的時候光線不好，會影響視力。', '看书的时候光线不好，会影响视力。', 'Đọc sách thiếu sáng sẽ ảnh hưởng thị lực.']),
    word(63, 'vocab2', 34, '家長', '家长', 'jiāzhǎng', ['N'], 'phụ huynh', 'parent', ['醫生建議家長多陪伴孩子。', '医生建议家长多陪伴孩子。', 'Bác sĩ khuyên phụ huynh ở bên con nhiều hơn.'], ['學校請家長來參加運動會。', '学校请家长来参加运动会。', 'Trường mời phụ huynh đến dự hội thao.']),
    word(64, 'vocab2', 35, '此外', '此外', 'cǐwài', ['Conj'], 'ngoài ra', 'in addition', ['此外，要鼓勵他多參加戶外活動。', '此外，要鼓励他多参加户外活动。', 'Ngoài ra, nên khuyến khích con tham gia nhiều hoạt động ngoài trời.'], ['他會說英文，此外，也會說日文。', '他会说英文，此外，也会说日文。', 'Anh ấy nói được tiếng Anh, ngoài ra còn nói được tiếng Nhật.']),
    word(65, 'vocab2', 36, '戶外', '户外', 'hùwài', ['N'], 'ngoài trời', 'outdoor', ['要鼓勵他多參加戶外活動。', '要鼓励他多参加户外活动。', 'Nên khuyến khích con tham gia nhiều hoạt động ngoài trời.'], ['天氣好的時候，很適合做戶外運動。', '天气好的时候，很适合做户外运动。', 'Trời đẹp rất hợp để tập thể thao ngoài trời.']),
    word(66, 'vocab2', 37, '人類', '人类', 'rénlèi', ['N'], 'loài người, nhân loại', 'mankind, humans', ['雲端科技改變人類的生活。', '云端科技改变人类的生活。', 'Công nghệ đám mây thay đổi cuộc sống loài người.'], ['保護自然是人類的責任。', '保护自然是人类的责任。', 'Bảo vệ thiên nhiên là trách nhiệm của loài người.']),
    word(67, 'vocab2', 38, '正面', '正面', 'zhèngmiàn', ['Vs'], 'tích cực', 'positive', ['雲端科技給人類帶來正面的影響。', '云端科技给人类带来正面的影响。', 'Công nghệ đám mây mang lại ảnh hưởng tích cực cho loài người.'], ['他對這件事的看法很正面。', '他对这件事的看法很正面。', 'Cách nhìn của anh ấy về việc này rất tích cực.']),
    word(68, 'vocab2', 39, '同時', '同时', 'tóngshí', ['Adv'], 'đồng thời, cùng lúc', 'at the same time', ['同時也帶來了負面的影響。', '同时也带来了负面的影响。', 'Đồng thời cũng mang lại ảnh hưởng tiêu cực.'], ['他一邊工作，同時準備考試。', '他一边工作，同时准备考试。', 'Anh ấy vừa đi làm, đồng thời ôn thi.']),
    word(69, 'vocab2', 40, '負面', '负面', 'fùmiàn', ['Vs'], 'tiêu cực', 'negative', ['同時也帶來了負面的影響。', '同时也带来了负面的影响。', 'Đồng thời cũng mang lại ảnh hưởng tiêu cực.'], ['看太多負面新聞，心情會不好。', '看太多负面新闻，心情会不好。', 'Xem quá nhiều tin tiêu cực thì tâm trạng sẽ tệ.']),
    word(70, 'vocab2', 41, '沉迷', '沉迷', 'chénmí', ['Vs'], 'chìm đắm, mê mải', 'to be obsessed with, to wallow in', ['不要沉迷在網路世界裡。', '不要沉迷在网路世界里。', 'Đừng chìm đắm trong thế giới mạng.'], ['他沉迷線上遊戲，功課退步了。', '他沉迷线上游戏，功课退步了。', 'Cậu ấy mê game online nên học sa sút.'])
  ],

  grammar: [
    {
      id: 'B4-L3-G1', lessonId: L, order: 1, pattern: '何必',
      functionVi: '"何必" là phó từ: người nói thấy việc chủ thể làm là không có lý do, không cần thiết ("việc gì phải…").',
      functionEn: 'The adverb 何必 indicates that the speaker finds no justification for the subject’s course of action.',
      examples: [
        gex('東西丟了可以買新的，你何必那麼難過？', '东西丢了可以买新的，你何必那么难过？', 'You can buy a replacement for what you lost. Why must you be so upset?', 'Đồ mất thì mua cái mới, việc gì bạn phải buồn thế?'),
        gex('外面天氣那麼好應該出去走走，何必在家看電視？', '外面天气那么好应该出去走走，何必在家看电视？', 'We should go out and enjoy the beautiful weather. Why sit at home and watch TV?', 'Trời ngoài kia đẹp thế thì nên ra ngoài đi dạo, việc gì ở nhà xem tivi?'),
        gex('春天天氣已經不冷了，何必穿那麼多？', '春天天气已经不冷了，何必穿那么多？', 'It’s spring already, and it’s warm outside. Must you wear so much?', 'Mùa xuân trời hết lạnh rồi, việc gì mặc nhiều thế?'),
        gex('他何必去打工？他的爸爸給他那麼多錢。', '他何必去打工？他的爸爸给他那么多钱。', 'Does he really have to work part-time? His dad gives him plenty of money.', 'Cậu ấy cần gì đi làm thêm? Bố cậu ấy cho nhiều tiền thế cơ mà.'),
        gex('何必買新的？舊的電腦還可以用啊！', '何必买新的？旧的电脑还可以用啊！', 'Why buy a new one? The old computer still works!', 'Mua cái mới làm gì? Máy tính cũ vẫn dùng được mà!')
      ],
      usageNotesVi: 'Thêm 呢 vào cuối câu thì giọng điệu mềm hơn, đỡ gắt: 只是小感冒，何必看醫生呢？',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G1', 1, '用「何必」完成對話。\nA：你還是要繼續吃藥。\nB：我覺得我的病已經好了，＿＿？', '我覺得我的病已經好了，___？', ['何必繼續吃藥','何必繼續吃藥呢','何必再吃藥','何必再吃藥呢']),
        ex('B4-L3-G1', 2, '用「何必」完成對話。\nA：美真的同學都結婚了，她也應該結束單身生活了吧？\nB：美真經濟獨立，可以把自己的生活安排得很好，＿＿？', '美真經濟獨立，可以把自己的生活安排得很好，___？', ['何必結婚','何必結婚呢','何必急著結婚呢']),
        ex('B4-L3-G1', 3, '用「何必」完成對話。\nA：你去美國以後要常常寫信回家。\nB：打電話比較方便，＿＿？', '打電話比較方便，___？', ['何必寫信','何必寫信呢','何必寫信回家呢']),
        ex('B4-L3-G1', 4, '用「何必」完成對話。\nA：我們坐計程車去餐廳吃飯吧！\nB：＿＿？餐廳離這裡很近，走路去就可以。', '___？餐廳離這裡很近，走路去就可以。', ['何必坐計程車','何必坐計程車呢','何必坐車呢']),
        ex('B4-L3-G1', 5, '用「何必」完成對話。\nA：你今天把事情做完再睡覺。\nB：＿＿？還有很多時間，明天做也可以。', '___？還有很多時間，明天做也可以。', ['何必今天做完','何必今天做完呢','何必那麼急','何必那麼急呢'])
      ]
    },
    {
      id: 'B4-L3-G2', lessonId: L, order: 2, pattern: '不見得',
      functionVi: '"不見得" nghĩa là "chưa chắc, không hẳn": không nhất thiết suy ra được như vậy, hay dùng để phản bác nhận định của người khác.',
      functionEn: '不見得 means “It does not necessarily follow that...”.',
      examples: [
        gex('現在工作不好找，就算念理想的大學，也不見得找得到好工作。', '现在工作不好找，就算念理想的大学，也不见得找得到好工作。', 'Jobs are hard to find right now, even graduates of top schools aren’t guaranteed a good job.', 'Bây giờ khó tìm việc, dù học đại học mơ ước cũng chưa chắc tìm được việc tốt.'),
        gex('學歷高的人不見得都可以當經理。', '学历高的人不见得都可以当经理。', 'Being highly educated doesn’t necessarily mean one will be a manager.', 'Người học vị cao chưa chắc ai cũng làm được giám đốc.'),
        gex('離開家鄉的人不見得都能在節日回家團聚。', '离开家乡的人不见得都能在节日回家团聚。', 'Those who move away from home aren’t necessarily able to come home for the holidays.', 'Người xa quê chưa chắc ai cũng về đoàn tụ được vào ngày lễ.'),
        gex('好吃的東西不見得對身體好。', '好吃的东西不见得对身体好。', 'Tasty food isn’t necessarily healthy food.', 'Đồ ăn ngon chưa chắc đã tốt cho sức khỏe.'),
        gex('有的茶店老闆開茶店不見得是為了賺錢。', '有的茶店老板开茶店不见得是为了赚钱。', 'Tea house owners don’t necessarily open up shops just to make a profit.', 'Có chủ quán trà mở quán chưa hẳn là để kiếm tiền.')
      ],
      usageNotesVi: '1) Không có dạng khẳng định *見得. 2) Đi được với câu phủ định: 今天不見得不會下雪。 3) Đứng trước các phó từ như 都、也、還. 4) Không phải lúc nào cũng thay được cho 不一定: 不見得 chỉ dùng để phản bác một ý kiến đã nêu; trả lời câu hỏi trung lập (他明天來不來？) thì phải dùng 不一定.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G2', 1, '用「不見得」表示不同意。\nA：李先生是形象最好的候選人，可能他的得票率最高。\nB：＿＿。', '___。', ['不見得，形象好的候選人不見得得票率最高','形象最好的候選人，得票率不見得最高','不見得']),
        ex('B4-L3-G2', 2, '用「不見得」表示不同意。\nA：趁百貨公司週年慶的時候買東西可以省錢。\nB：＿＿。', '___。', ['不見得，有時候反而花更多錢','週年慶的時候買東西不見得省錢','不見得']),
        ex('B4-L3-G2', 3, '用「不見得」表示不同意。\nA：用功的學生一定可以得到獎學金。\nB：＿＿。', '___。', ['用功的學生不見得可以得到獎學金','不見得，有的學生很用功也得不到獎學金','不見得']),
        ex('B4-L3-G2', 4, '用「不見得」表示不同意。\nA：會說英文的人一定會教英文！\nB：＿＿。', '___。', ['會說英文的人不見得會教英文','不見得，教英文需要方法','不見得']),
        ex('B4-L3-G2', 5, '用「不見得」表示不同意。\nA：那個明星真漂亮，她一定會紅。\nB：＿＿。', '___。', ['漂亮的明星不見得會紅','不見得，要紅還得有演技','不見得'])
      ]
    },
    {
      id: 'B4-L3-G3', lessonId: L, order: 3, pattern: '嘛',
      functionVi: '"嘛" là trợ từ cuối câu, khẳng định một điều lẽ ra hiển nhiên (với người nói hoặc theo ngữ cảnh): "… mà!", "… chứ!".',
      functionEn: '嘛 is a sentence-final particle that affirms what should be obvious, either to the speaker or from the context.',
      examples: [
        gex('我願意幫你忙，因為我們是好朋友嘛！', '我愿意帮你忙，因为我们是好朋友嘛！', 'Of course I’m willing to help, because we are good friends!', 'Mình sẵn lòng giúp bạn, vì mình là bạn thân mà!'),
        gex('王先生是為了做生意，才不得不喝酒嘛！', '王先生是为了做生意，才不得不喝酒嘛！', 'Mr. Wang only drinks because doing business requires it!', 'Ông Vương vì làm ăn nên mới phải uống rượu mà!'),
        gex('他的叔叔出來競選，是想為大家做事嘛！', '他的叔叔出来竞选，是想为大家做事嘛！', 'His uncle is campaigning, because he has the public’s interest in mind of course!', 'Chú anh ấy ra tranh cử là muốn làm việc cho mọi người mà!'),
        gex('看表演的時候穿著整齊，是為了尊重演出者嘛！', '看表演的时候穿着整齐，是为了尊重演出者嘛！', 'You should look presentable when going to a performance. It shows respect to the performers!', 'Đi xem biểu diễn ăn mặc chỉnh tề là để tôn trọng người diễn mà!'),
        gex('哥哥常常打籃球，是因為他對籃球有興趣嘛！', '哥哥常常打篮球，是因为他对篮球有兴趣嘛！', 'My older brother often plays basketball. It’s just what he loves to do!', 'Anh trai hay chơi bóng rổ là vì anh ấy thích bóng rổ mà!')
      ],
      usageNotesVi: '嘛 cho thấy người nói coi lý do đưa ra là rõ ràng, khỏi phải bàn. Dùng với người trên dễ nghe như trách móc hoặc làm nũng. Khác 吗 (hỏi có/không) dù đọc gần giống.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G3', 1, '用「嘛」回應。\nA：我來台灣三個月了，還看不懂台灣電影。\nB：＿＿！', '___！', ['你才來三個月嘛','才三個月嘛','慢慢來嘛']),
        ex('B4-L3-G3', 2, '用「嘛」回應。\nA：這麼晚了，李先生怎麼還沒來？\nB：＿＿！', '___！', ['路上塞車嘛','他工作忙嘛','現在是下班時間，路上塞車嘛']),
        ex('B4-L3-G3', 3, '用「嘛」回應。\nA：你的手機已經用了很多年了，為什麼不買新手機？\nB：＿＿！', '___！', ['舊的還能用嘛','新手機太貴了嘛','我用慣了嘛']),
        ex('B4-L3-G3', 4, '用「嘛」回應。\nA：她的日本話說得真好。\nB：＿＿！', '___！', ['她在日本住了很多年嘛','她媽媽是日本人嘛']),
        ex('B4-L3-G3', 5, '用「嘛」回應。\nA：為什麼我考試考得不好？\nB：＿＿！', '___！', ['你沒好好準備嘛','因為你不用功嘛','你天天上網玩遊戲嘛'])
      ]
    },
    {
      id: 'B4-L3-G4', lessonId: L, order: 4, pattern: 'V 慣 / V 得慣 / V 不慣',
      functionVi: '"慣" là trợ từ đi sau động từ. V慣、V得慣 nói về việc đã quen và thấy thoải mái (trần thuật trung tính). V不慣 là không quen, thường kèm ý chê, không chấp nhận được.',
      functionEn: 'The verb particle 慣 can be used in various ways and meanings. V 慣 and V 得慣 refer to routine activities that one is used to and feels comfortable with. V 不慣 often carries negative overtones.',
      examples: [
        gex('我從小吃慣了媽媽做的菜，所以吃不慣阿姨做的菜。', '我从小吃惯了妈妈做的菜，所以吃不惯阿姨做的菜。', 'I’ve had mom’s cooking since I was little, so I haven’t been able to get used to that of my auntie.', 'Mình ăn quen cơm mẹ nấu từ nhỏ nên ăn không quen món dì nấu.'),
        gex('他在台灣很多年了，已經用慣了筷子了。', '他在台湾很多年了，已经用惯了筷子了。', 'He’s been in Taiwan many years, so he’s already used to chopsticks.', 'Anh ấy ở Đài Loan nhiều năm, đã dùng quen đũa.'),
        gex('爺爺不喝咖啡，他只喝得慣綠茶。', '爷爷不喝咖啡，他只喝得惯绿茶。', 'Grandpa doesn’t take coffee. He is only accustomed to drinking green tea.', 'Ông không uống cà phê, ông chỉ uống quen trà xanh.'),
        gex('何先生每天騎腳踏車上班，他騎慣了，所以不覺得累。', '何先生每天骑脚踏车上班，他骑惯了，所以不觉得累。', 'Mr. He rides his bike to work every day. He’s gotton used to it, so it doesn’t make him tired.', 'Ngày nào ông Hà cũng đạp xe đi làm, đạp quen rồi nên không thấy mệt.'),
        gex('他聽慣了古典音樂，聽不慣流行音樂。', '他听惯了古典音乐，听不惯流行音乐。', 'He’s used to listening to classical music, and not pop music.', 'Anh ấy nghe quen nhạc cổ điển, không nghe quen nhạc pop.')
      ],
      usageNotesVi: 'V不慣 hay mang sắc thái tiêu cực (人民真看不慣 = dân chúng thật chướng mắt). Riêng 用不慣 thì khá trung tính.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G4', 1, '用「V慣／V得慣／V不慣」完成句子：這種工作很辛苦，他＿＿嗎？', '這種工作很辛苦，他___嗎？', ['做得慣']),
        ex('B4-L3-G4', 2, '用「V慣／V得慣／V不慣」完成句子：那種音樂是我喜歡聽的，我＿＿。', '那種音樂是我喜歡聽的，我___。', ['聽慣了','聽得慣']),
        ex('B4-L3-G4', 3, '用「V慣／V得慣／V不慣」完成句子：我平常不吃辣，你做的菜太辣，我＿＿。', '我平常不吃辣，你做的菜太辣，我___。', ['吃不慣']),
        ex('B4-L3-G4', 4, '用「V慣／V得慣／V不慣」完成句子：那個年輕人對老先生不太客氣，車上的人都＿＿。', '那個年輕人對老先生不太客氣，車上的人都___。', ['看不慣']),
        ex('B4-L3-G4', 5, '用「V慣／V得慣／V不慣」完成句子：歐洲人平常不用筷子吃飯，他們＿＿筷子。', '歐洲人平常不用筷子吃飯，他們___筷子。', ['用不慣'])
      ]
    },
    {
      id: 'B4-L3-G5', lessonId: L, order: 5, pattern: 'V 得動 / V 不動',
      functionVi: '"動" (cử động) làm bổ ngữ cho biết có đủ sức làm vật hoặc bản thân di chuyển hay không: 搬得動 (khiêng nổi), 走不動 (đi không nổi).',
      functionEn: 'When the verb 動 ‘to move’ is used as a verb complement, the construction refers to the (in)ability of moving something.',
      examples: [
        gex('這個小冰箱，妳一個人搬得動嗎？', '这个小冰箱，妳一个人搬得动吗？', 'Are you able to move this small fridge by yourself?', 'Cái tủ lạnh nhỏ này bạn khiêng một mình nổi không?'),
        gex('我們應該趁年輕的時候常去旅行，等老了就玩不動了。', '我们应该趁年轻的时候常去旅行，等老了就玩不动了。', 'We really should go traveling abroad while we are young because we won’t be capable to once we’re too old.', 'Nên tranh thủ lúc trẻ đi du lịch nhiều, đợi già rồi thì chơi không nổi nữa.'),
        gex('那輛汽車壞了，開不動了。', '那辆汽车坏了，开不动了。', 'That car broke down and is not drivable.', 'Chiếc ô tô đó hỏng rồi, không chạy được nữa.'),
        gex('王小姐只是小感冒，明天的現代舞蹈表演她還跳得動吧！', '王小姐只是小感冒，明天的现代舞蹈表演她还跳得动吧！', 'Ms. Wang only has a slight cold. I’m guessing she will still be able to perform in the modern dance show tomorrow!', 'Cô Vương chỉ cảm nhẹ, buổi múa đương đại ngày mai chắc cô ấy vẫn nhảy nổi!'),
        gex('爸爸要帶小妹妹去參觀寺廟，我想路那麼遠，小妹妹恐怕會走不動。', '爸爸要带小妹妹去参观寺庙，我想路那么远，小妹妹恐怕会走不动。', 'Dad wants to take the little girl to see a temple but I don’t think she’ll be able to walk that far down the road.', 'Bố định đưa em gái đi thăm chùa, đường xa thế e là em đi không nổi.')
      ],
      usageNotesVi: '1) 動 chỉ đi với động từ có chuyển động (không nói *笑得動). 2) Chỉ dùng dạng khả năng (拿得動／拿不動), không nói *拿動 hay *沒拿動. 3) 走不動 là mệt quá không bước nổi; 走不了 (liǎo) là không rời đi được. Với hành động không nhấn vào chuyển động thì chỉ dùng V得了／V不了: 這些飲料，我喝不了了。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G5', 1, '用「V得動／V不動」完成句子：桌子那麼大，我一個人怎麼＿＿？', '桌子那麼大，我一個人怎麼___？', ['搬得動']),
        ex('B4-L3-G5', 2, '用「V得動／V不動」完成句子：他已經跑了很久了，他＿＿。', '他已經跑了很久了，他___。', ['跑不動了']),
        ex('B4-L3-G5', 3, '用「V得動／V不動」完成句子：打籃球的時候，阿建受傷了，他恐怕＿＿。', '打籃球的時候，阿建受傷了，他恐怕___。', ['走不動','走不動了','跑不動了']),
        ex('B4-L3-G5', 4, '用「V得動／V不動」完成句子：李太太買那麼多菜，她怎麼＿＿？', '李太太買那麼多菜，她怎麼___？', ['拿得動','提得動']),
        ex('B4-L3-G5', 5, '用「V得動／V不動」完成句子：奶奶＿＿了，我們休息一下吧！', '奶奶___了，我們休息一下吧！', ['走不動'])
      ]
    },
    {
      id: 'B4-L3-G6', lessonId: L, order: 6, pattern: '無形中',
      functionVi: '"無形中" là cụm văn viết, dùng như phó từ: một điều tự nhiên hình thành lúc nào không hay ("vô hình trung, dần dà").',
      functionEn: 'The literary phrase 無形中 is an idiom that refers to the automatic emergence of something without being conscious or aware of it. It acts like an adverb.',
      examples: [
        gex('文麗常看媽媽做菜，無形中對做菜也有了興趣。', '文丽常看妈妈做菜，无形中对做菜也有了兴趣。', 'Wenli always watches her mom preparing food, and subconsciously she too gained an interest.', 'Văn Lệ hay xem mẹ nấu ăn, dần dà cũng thích nấu ăn.'),
        gex('表弟每天上網玩遊戲玩到半夜，無形中身體越來越不健康了。', '表弟每天上网玩游戏玩到半夜，无形中身体越来越不健康了。', 'My cousin plays online games late into the night every day. He hasn’t realized it, but his health has gradually deteriorated.', 'Em họ ngày nào cũng chơi game đến nửa đêm, lúc nào không hay sức khỏe ngày càng kém.'),
        gex('他常看中文書，他的中文能力無形中也提高了。', '他常看中文书，他的中文能力无形中也提高了。', 'After reading so many books, his Chinese naturally improved, although he didn’t realize it at the time.', 'Anh ấy hay đọc sách tiếng Trung, trình độ tiếng Trung cũng tự nhiên tăng lên.'),
        gex('我喜歡看台灣電視新聞，無形中更了解台灣了。', '我喜欢看台湾电视新闻，无形中更了解台湾了。', 'I like watching the news on TV in Taiwan, and without noticing, I’ve come to slowly understand Taiwan as a result.', 'Mình thích xem thời sự Đài Loan, nhờ thế dần dần hiểu Đài Loan hơn.'),
        gex('何先生在日本很多年了，無形中日文越來越流利了。', '何先生在日本很多年了，无形中日文越来越流利了。', 'Mr. He has been in Japan for many years now, and, unbeknownst to him, his Japanese has become quite fluent.', 'Ông Hà ở Nhật nhiều năm, tiếng Nhật tự nhiên ngày càng lưu loát.')
      ],
      usageNotesVi: '無形中 không đi với hành động thể chất cụ thể: không nói *他一邊看電視一邊吃晚飯，無形中把桌上的菜都吃光了。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G6', 1, '用「無形中」完成句子：我們常在一起念書，在一起玩，＿＿。', '我們常在一起念書，在一起玩，___。', ['無形中成了好朋友','無形中變成好朋友了']),
        ex('B4-L3-G6', 2, '用「無形中」完成句子：學校的考試很多，＿＿。', '學校的考試很多，___。', ['無形中給學生很大的壓力','無形中學生的壓力越來越大']),
        ex('B4-L3-G6', 3, '用「無形中」完成句子：孩子天天玩線上遊戲，＿＿。', '孩子天天玩線上遊戲，___。', ['無形中功課退步了','無形中視力變差了']),
        ex('B4-L3-G6', 4, '用「無形中」完成句子：有的父母讓孩子從小就學英文，＿＿。', '有的父母讓孩子從小就學英文，___。', ['無形中孩子的英文越來越好','無形中提高了孩子的英文能力']),
        ex('B4-L3-G6', 5, '用「無形中」完成句子：爺爺退休以後常常去爬山，＿＿。', '爺爺退休以後常常去爬山，___。', ['無形中身體越來越健康了','無形中認識了很多朋友'])
      ]
    },
    {
      id: 'B4-L3-G7', lessonId: L, order: 7, pattern: '此外',
      functionVi: '"此外" là liên từ trang trọng, thêm thông tin sau một ý đã trọn vẹn và làm người nghe chú ý vào thông tin đó ("ngoài ra").',
      functionEn: 'The conjunction 此外 is used to introduce additional information to an already complete idea, thereby drawing attention to said information.',
      examples: [
        gex('按照公司的規定要先給顧客看合約。此外，也應該把重要的事情跟顧客說清楚。', '按照公司的规定要先给顾客看合约。此外，也应该把重要的事情跟顾客说清楚。', 'It’s company policy which states that you first show the client the contract. In addition, the important points should be articulated.', 'Theo quy định công ty phải cho khách xem hợp đồng trước. Ngoài ra cũng nên nói rõ những việc quan trọng với khách.'),
        gex('對藝術有興趣的人可以在「國家戲劇院」欣賞現代舞的表演。此外，也可以去「國家音樂廳」欣賞到各種各樣的音樂。', '对艺术有兴趣的人可以在「国家戏剧院」欣赏现代舞的表演。此外，也可以去「国家音乐厅」欣赏到各种各样的音乐。', 'Those interested in the arts can watch a modern dance performance at the National Performing Arts Center; in addition, they can enjoy all types of music at the National Theatre and Concert Hall.', 'Người thích nghệ thuật có thể xem múa đương đại ở Nhà hát Quốc gia. Ngoài ra còn có thể đến Phòng hòa nhạc Quốc gia thưởng thức đủ loại âm nhạc.'),
        gex('吳寶春當兵的時候，利用時間看電視認字。此外，他為了看懂日文烘焙書，還去學日文。', '吴宝春当兵的时候，利用时间看电视认字。此外，他为了看懂日文烘焙书，还去学日文。', 'During Wu Baochun’s military service, he spent time watching TV to learn characters. In addition, he started studying Japanese in order to understand Japanese books on baking.', 'Hồi đi lính, Ngô Bảo Xuân tranh thủ xem tivi học chữ. Ngoài ra, để đọc được sách làm bánh tiếng Nhật, anh ấy còn học tiếng Nhật.'),
        gex('李教授的頭腦清楚、口才好，在學術界有很高的地位。此外，也常上電視對許多政治改革的議題提出看法。', '李教授的头脑清楚、口才好，在学术界有很高的地位。此外，也常上电视对许多政治改革的议题提出看法。', 'Professor Li is very logical, eloquent, and well renowned in academia; in addition, he can often be seen on TV advising on political reformation.', 'Giáo sư Lý đầu óc mạch lạc, ăn nói giỏi, có địa vị cao trong giới học thuật. Ngoài ra còn hay lên tivi nêu ý kiến về nhiều vấn đề cải cách chính trị.'),
        gex('想轉系的學生得上網填表辦轉系的手續，申請上學期的成績單。此外，還要請教授寫推薦信。', '想转系的学生得上网填表办转系的手续，申请上学期的成绩单。此外，还要请教授写推荐信。', 'Students wanting to change their majors have to go online, fill in the appropriate forms, and submit their most recent transcript. In addition, they need a professor’s recommendation letter.', 'Sinh viên muốn chuyển khoa phải lên mạng điền đơn làm thủ tục, xin bảng điểm học kỳ trước. Ngoài ra còn phải nhờ giáo sư viết thư giới thiệu.')
      ],
      usageNotesVi: '1) Văn phong trang trọng. 2) Có thể mở rộng thành 除此之外. 3) Sau 此外 thường có 也 hoặc 還.',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G7', 1, '在「此外」後面補充：觀光客到台北都喜歡去參觀故宮博物院，到貓空喝茶、上陽明山泡溫泉。此外，＿＿。', '此外，___。', ['他們也喜歡逛夜市','還喜歡去夜市吃小吃']),
        ex('B4-L3-G7', 2, '在「此外」後面補充：叔叔利用假日帶著孩子到農村去接近自然。此外，＿＿。', '此外，___。', ['也讓孩子了解農人的生活','還教孩子認識各種植物']),
        ex('B4-L3-G7', 3, '在「此外」後面補充：那一家有名的中式早餐店賣燒餅、油條和豆漿。此外，＿＿。', '此外，___。', ['也賣飯糰和蛋餅','還賣小籠包']),
        ex('B4-L3-G7', 4, '在「此外」後面補充：聽音樂可以轉換心情。此外，＿＿。', '此外，___。', ['也可以紓解壓力','還能讓人放鬆']),
        ex('B4-L3-G7', 5, '在「此外」後面補充：大多數的家長都規定孩子不可以進入色情、暴力網站。此外，＿＿。', '此外，___。', ['也限制孩子上網的時間','還不讓孩子玩太久線上遊戲'])
      ]
    },
    {
      id: 'B4-L3-G8', lessonId: L, order: 8, pattern: '總而言之',
      functionVi: '"總而言之" nối kết luận với những ý vừa nêu, thường để khép lại lời nói ("tóm lại"). Đây là cách nói trang trọng.',
      functionEn: '總而言之 relates a subsequent statement to previous statements and usually concludes an utterance. It is a formal expression.',
      examples: [
        gex('爺爺已經八十歲了還能打球、游泳、慢跑。總而言之，他很健康。', '爷爷已经八十岁了还能打球、游泳、慢跑。总而言之，他很健康。', 'Grandpa is already 80 years old and he still plays ball, swims, and jogs. To put it simply, he’s in great health.', 'Ông đã tám mươi tuổi mà vẫn chơi bóng, bơi, chạy bộ được. Tóm lại, ông rất khỏe.'),
        gex('外套打八折、鞋子打七折、背包打九折。總而言之，趁百貨公司週年慶的時候買東西，可以省不少錢。', '外套打八折、鞋子打七折、背包打九折。总而言之，趁百货公司周年庆的时候买东西，可以省不少钱。', 'Jackets are 20% off, shoes 30% off, and backpacks 10% off. In short, you could save a lot of money by taking advantage of the department store anniversary sale.', 'Áo khoác giảm 20%, giày giảm 30%, ba lô giảm 10%. Tóm lại, tranh thủ dịp kỷ niệm của trung tâm thương mại mà mua thì tiết kiệm được khối tiền.'),
        gex('奶奶住不慣你家，也住不慣我家、也住不慣表哥家。總而言之，只有她自己的家，她才住得慣。', '奶奶住不惯你家，也住不惯我家、也住不惯表哥家。总而言之，只有她自己的家，她才住得惯。', 'Grandma doesn’t like staying at your place, our cousin’s, or mine. In short, she only feels at home if it’s her own.', 'Bà ở không quen nhà bạn, nhà mình, cũng không quen nhà anh họ. Tóm lại, chỉ ở nhà mình bà mới quen.'),
        gex('他不關心國家、不關心朋友、也不關心家人。總而言之，他只關心自己。', '他不关心国家、不关心朋友、也不关心家人。总而言之，他只关心自己。', 'He doesn’t care about his country, friends, or family. In a word, all he cares about is himself.', 'Anh ta không quan tâm đất nước, bạn bè, cũng chẳng quan tâm người nhà. Tóm lại, anh ta chỉ quan tâm bản thân.'),
        gex('小王很奇怪，他不愛吃橘子、不愛吃鳳梨，也不愛吃芒果。總而言之，他不喜歡吃水果。', '小王很奇怪，他不爱吃橘子、不爱吃凤梨，也不爱吃芒果。总而言之，他不喜欢吃水果。', 'Xiao Wang is strange; he doesn’t like to eat oranges, pineapples, or mangos. In short, he doesn’t like fruit altogether.', 'Tiểu Vương lạ lắm, không thích ăn quýt, không thích ăn dứa, cũng không thích ăn xoài. Tóm lại, cậu ấy không thích ăn trái cây.')
      ],
      usageNotesVi: 'Dùng để chốt kết luận cho những điều vừa nói; sau đó có thể thêm 都 để nhấn mạnh. Dạng rút gọn 總之 rất hay dùng: 總之，我愛台灣美食。',
      relatedPatterns: [],
      exercises: [
        ex('B4-L3-G8', 1, '用「總而言之」下結論：他頭腦好、學歷高、能力強。總而言之，＿＿。', '總而言之，___。', ['他很優秀','他是個很好的人才']),
        ex('B4-L3-G8', 2, '用「總而言之」下結論：大學畢業以後，有的學生要念研究所、有的學生要找工作、有的學生要去外國念書。總而言之，＿＿。', '總而言之，___。', ['每個人的計畫都不一樣','大家都有自己的打算']),
        ex('B4-L3-G8', 3, '用「總而言之」下結論：有的人買電視、有的人買冰箱、有的人買汽車。總而言之，＿＿。', '總而言之，___。', ['每個人的需要都不一樣','大家要買的東西都不一樣']),
        ex('B4-L3-G8', 4, '用「總而言之」下結論：我不喜歡打籃球、不喜歡打棒球、不喜歡打網球。總而言之，＿＿。', '總而言之，___。', ['我不喜歡打球','我對球類運動沒有興趣']),
        ex('B4-L3-G8', 5, '用「總而言之」下結論：麵包貴了、青菜貴了、水果也貴了。總而言之，＿＿。', '總而言之，___。', ['什麼東西都貴了','現在東西越來越貴了'])
      ]
    }
  ],

  workbookExercises: [
    // 作業本 I 聽力測驗 (audio 03-1, 03-2): chưa làm vì chưa có lời thoại
    // 作業本 II 連一連：找出意思相近的詞
    {
      id: 'B4-L3-WB-pairs', lessonId: L, section: 'pairs', type: 'matching',
      prompt: '連一連：找出意思相近的詞 (Nối các từ gần nghĩa)',
      pairs: [
        { left: '取得', right: '拿到' },
        { left: '不見得', right: '不一定' },
        { left: '上癮', right: '沉迷' },
        { left: '划算', right: '便宜' },
        { left: '深夜', right: '半夜' },
        { left: '確實', right: '真的' },
        { left: '宅經濟', right: '網路購物' },
        { left: '即使', right: '就算' }
      ]
    },
    // 作業本 III 完成對話
    {
      id: 'B4-L3-WB-dc-1', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「何必」完成對話。',
      turns: [
        { speaker: 'A', text: '媽，我的舊手機不好看，我想買新的。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L3-G1',
      sampleAnswer: '舊手機還能用，何必買新的呢？'
    },
    {
      id: 'B4-L3-WB-dc-2', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「不見得」完成對話。',
      turns: [
        { speaker: 'A', text: '我覺得吃素的人一定不會胖。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L3-G2',
      sampleAnswer: '不見得，吃素的人吃得太多也會胖。'
    },
    {
      id: 'B4-L3-WB-dc-3', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「嘛」完成對話。',
      turns: [
        { speaker: 'A', text: '聽說她學過鋼琴，也學過小提琴。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L3-G3',
      sampleAnswer: '是啊，她對音樂很有興趣嘛！'
    },
    {
      id: 'B4-L3-WB-dc-4', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「V 不慣」完成對話。',
      turns: [
        { speaker: 'A', text: '為什麼李太太常常罵她的孩子？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L3-G4',
      sampleAnswer: '因為她看不慣孩子整天上網，不念書。'
    },
    {
      id: 'B4-L3-WB-dc-5', lessonId: L, section: 'dialogue', type: 'dialogue-completion',
      prompt: '請用「此外」完成對話。',
      turns: [
        { speaker: 'A', text: '你除了對音樂和舞蹈有興趣以外，你還對什麼有興趣？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: 'B4-L3-G7',
      sampleAnswer: '我對音樂和舞蹈很有興趣。此外，我也喜歡畫畫。'
    },
    // 作業本 IV 閱讀理解 A. 對話閱讀理解
    {
      id: 'B4-L3-WB-read-A1', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'A1',
      prompt: '閱讀理解 A. 對話閱讀理解\n\n王先生：你上次上網買的那雙鞋怎麼樣？你滿意嗎？\n李先生：很合適，而且價錢比百貨公司的便宜。',
      question: '李先生的意思是：',
      options: [{ id: 'a', text: '他不喜歡上網買的鞋。' }, { id: 'b', text: '他覺得他買的鞋很划算。' }, { id: 'c', text: '他覺得百貨公司的鞋便宜。' }],
      correctOptionId: 'b',
      explanationVi: 'Vừa vặn mà lại rẻ hơn ở trung tâm thương mại, tức là mua hời (划算).'
    },
    {
      id: 'B4-L3-WB-read-A2', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'A2',
      prompt: '閱讀理解 A. 對話閱讀理解\n\n王先生：妳要用信用卡付款，還是去超商取貨再付款？\n王太太：雖然信用卡付款很方便，可是聽說信用卡可能會被駭客盜用。',
      question: '根據他們的對話，下面哪一個是對的？',
      options: [{ id: 'a', text: '王太太不想用信用卡付款。' }, { id: 'b', text: '王太太的信用卡被盜用了。' }, { id: 'c', text: '王太太覺得去超商取貨再付款很方便。' }],
      correctOptionId: 'a',
      explanationVi: 'Bà Vương lo thẻ bị tin tặc dùng trộm nên không muốn trả bằng thẻ. Bà chỉ nói trả bằng thẻ tiện, không nói nhận hàng ở cửa hàng tiện lợi là tiện.'
    },
    {
      id: 'B4-L3-WB-read-A3', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'A3',
      prompt: '閱讀理解 A. 對話閱讀理解\n\n小英：我在網路上買了兩件衣服，等了很久才收到。宅配把衣服送來以後，我發現其中一件有一點髒。\n文麗：妳可以自己洗一洗，要不然也可以退換啊！\n小英：謝謝妳幫我想辦法，可是我看可能洗不乾淨，而且賣家在國外，退換要花很多時間。',
      question: '根據她們的對話，下面哪一個是對的？',
      options: [{ id: 'a', text: '小英覺得文麗幫她解決了問題。' }, { id: 'b', text: '文麗認為這樣的問題不難解決。' }, { id: 'c', text: '小英覺得在網路上買東西又快又方便。' }],
      correctOptionId: 'b',
      explanationVi: 'Văn Lệ đưa ra ngay hai cách (tự giặt hoặc đổi trả), còn Tiểu Anh thấy cả hai đều chưa ổn.'
    },
    // 作業本 IV 閱讀理解 B. 篇章閱讀理解
    {
      id: 'B4-L3-WB-read-B1', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B1',
      prompt: '閱讀理解 B. 篇章閱讀理解：根據這篇文章，下面的句子對的選「○」，不對的選「×」。\n\n大文喜歡上網買東西，因為他覺得待在家裡逛虛擬商店買東西比較方便。可是聽說有人喜歡買的商品就會有仿冒品，他怕網路上的圖片跟實際的商品有落差，會買到仿冒品。最近他想買名牌的運動衣，朋友告訴他，以前的仿冒品做得不太好，一看就看得出來；現在的仿冒品做得幾乎和真的完全一樣，如果沒有經驗很難看得出來。拿大文想買的名牌運動衣來說，仿冒品一般做得比較短一點；此外，如果在網路商店的價錢比原價便宜三分之二以上，那一定就是仿冒品了。',
      question: '大文喜歡上網買東西，他覺得圖片和實際商品差不多。',
      options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }],
      correctOptionId: 'b',
      explanationVi: 'Sai (×): anh ấy sợ hình trên mạng chênh lệch so với hàng thật.'
    },
    { id: 'B4-L3-WB-read-B2', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B2', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '大文想買做得和真的名牌運動衣完全一樣的運動衣。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'b', explanationVi: 'Sai (×): anh ấy muốn mua đồ thể thao hàng hiệu thật và sợ mua phải hàng nhái.' },
    { id: 'B4-L3-WB-read-B3', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B3', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '朋友告訴大文，在網路商店有三分之二以上是仿冒品。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'b', explanationVi: 'Sai (×): "三分之二以上" nói về mức giá rẻ hơn giá gốc, không phải tỷ lệ hàng nhái.' },
    { id: 'B4-L3-WB-read-B4', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B4', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '朋友說真的名牌運動衣比仿冒品長一點。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'a', explanationVi: 'Đúng (○): hàng nhái thường may ngắn hơn một chút.' },
    { id: 'B4-L3-WB-read-B5', lessonId: L, section: 'reading', type: 'multiple-choice', numberLabel: 'B5', prompt: '閱讀理解 B. 篇章閱讀理解（同上一篇文章）：對的選「○」，不對的選「×」。', question: '現在的仿冒品比以前的做得好。', options: [{ id: 'a', text: '○ 對' }, { id: 'b', text: '× 不對' }], correctOptionId: 'a', explanationVi: 'Đúng (○): hàng nhái bây giờ làm gần như giống hệt hàng thật.' },
    // 作業本 V 寫作 — chọn một đề
    {
      id: 'B4-L3-WB-comp-1', lessonId: L, section: 'composition', type: 'composition',
      prompt: '寫作 · 主題一',
      topicVi: 'Đề 1: 有人說：「科技進步會給人類帶來正面的影響。」你同意這樣的說法嗎？為什麼？ (Có người nói: "Khoa học kỹ thuật tiến bộ sẽ mang lại ảnh hưởng tích cực cho loài người." Bạn có đồng ý không? Vì sao?) Gợi ý từ vựng: 提供、划算、資訊、任何、縮短、避開、例子、更加、取代、查詢. Gợi ý mẫu câu: 何必、不見得、此外、無形中、總而言之.',
      requiredWords: ['B4-L3-013', 'B4-L3-005', 'B4-L3-014', 'B4-L3-021', 'B4-L3-030', 'B4-L3-043', 'B4-L3-048', 'B4-L3-049', 'B4-L3-033', 'B4-L3-041'],
      requiredPatterns: ['B4-L3-G1', 'B4-L3-G2', 'B4-L3-G7', 'B4-L3-G6', 'B4-L3-G8'],
      minLength: 200,
      maxLength: 300
    },
    {
      id: 'B4-L3-WB-comp-2', lessonId: L, section: 'composition', type: 'composition',
      prompt: '寫作 · 主題二',
      topicVi: 'Đề 2: 大元認為遠距教學很方便，因為不必出門，小林認為到學校去上課比較好，學起來比較快，你同意誰的看法？為什麼？ (Đại Nguyên cho rằng học từ xa tiện vì không phải ra khỏi nhà, Tiểu Lâm cho rằng đến trường học tốt hơn, tiếp thu nhanh hơn. Bạn đồng ý với ai? Vì sao?) Gợi ý từ vựng: 提供、划算、資訊、任何、縮短、避開、例子、更加、取代、查詢. Gợi ý mẫu câu: 何必、不見得、此外、無形中、總而言之.',
      requiredWords: ['B4-L3-013', 'B4-L3-005', 'B4-L3-014', 'B4-L3-021', 'B4-L3-030', 'B4-L3-043', 'B4-L3-048', 'B4-L3-049', 'B4-L3-033', 'B4-L3-041'],
      requiredPatterns: ['B4-L3-G1', 'B4-L3-G2', 'B4-L3-G7', 'B4-L3-G6', 'B4-L3-G8'],
      minLength: 200,
      maxLength: 300
    }
  ]
}
