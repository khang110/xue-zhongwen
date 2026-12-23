import type { Lesson } from '../../../../types/lesson'
import type { GrammarPoint } from '../../../../types/grammar'
import { dailyHelpers } from './helpers'

const L = 'DL-L5'
const { line, word, ex, mc } = dailyHelpers(L)

const grammar: GrammarPoint[] = [
  {
    id: `${L}-G1`,
    lessonId: L,
    order: 1,
    pattern: '我從……開始……（症狀）',
    functionVi: 'Nói với dược sĩ hoặc bác sĩ bạn bị triệu chứng gì và bị từ khi nào. 從……開始 = từ... bắt đầu.',
    examples: [
      {
        traditional: '我從昨天開始喉嚨痛。',
        simplified: '我从昨天开始喉咙痛。',
        pinyin: 'Wǒ cóng zuótiān kāishǐ hóulóng tòng.',
        english: 'My throat has been sore since yesterday.',
        vietnamese: 'Từ hôm qua tôi bị đau họng.'
      },
      {
        traditional: '我從早上開始一直咳嗽。',
        simplified: '我从早上开始一直咳嗽。',
        pinyin: 'Wǒ cóng zǎoshang kāishǐ yìzhí késòu.',
        english: 'I have been coughing since this morning.',
        vietnamese: 'Từ sáng nay tôi ho suốt.'
      },
      {
        traditional: '我從前天晚上開始發燒。',
        simplified: '我从前天晚上开始发烧。',
        pinyin: 'Wǒ cóng qiántiān wǎnshang kāishǐ fāshāo.',
        english: 'I have had a fever since the night before last.',
        vietnamese: 'Từ tối hôm kia tôi bị sốt.'
      },
      {
        traditional: '我從昨天開始全身痠痛。',
        simplified: '我从昨天开始全身酸痛。',
        pinyin: 'Wǒ cóng zuótiān kāishǐ quánshēn suāntòng.',
        english: 'My whole body has been aching since yesterday.',
        vietnamese: 'Từ hôm qua cả người tôi nhức mỏi.'
      }
    ],
    usageNotesVi: '「一直」= liên tục, suốt. Có thể nói gọn「我喉嚨痛」nếu không cần nói thời gian. Các triệu chứng hay gặp: 頭痛, 流鼻水, 拉肚子, 肚子痛, 全身痠痛 (nhức mỏi cả người), 全身沒力氣.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G1`, 1, 'Điền vào chỗ trống để nói bạn bị sốt từ hôm qua.', '我從昨天開始___。', ['發燒', '咳嗽', '頭痛']),
      ex(`${L}-G1`, 2, 'Điền vào chỗ trống để nói bạn đau bụng từ sáng nay.', '我從___開始肚子痛。', ['早上', '今天早上', '昨天'])
    ]
  },
  {
    id: `${L}-G2`,
    lessonId: L,
    order: 2,
    pattern: '有沒有……的藥？／會不會……？',
    functionVi: 'Hỏi dược sĩ có thuốc cho triệu chứng nào đó không, hoặc hỏi thuốc có tác dụng phụ không (ví dụ buồn ngủ).',
    examples: [
      {
        traditional: '有沒有治咳嗽的藥？',
        simplified: '有没有治咳嗽的药？',
        pinyin: 'Yǒu méiyǒu zhì késòu de yào?',
        english: 'Do you have any medicine for coughs?',
        vietnamese: 'Có thuốc trị ho không ạ?'
      },
      {
        traditional: '這個藥吃了會不會想睡？',
        simplified: '这个药吃了会不会想睡？',
        pinyin: 'Zhè gè yào chī le huì bú huì xiǎng shuì?',
        english: 'Will this medicine make me sleepy?',
        vietnamese: 'Thuốc này uống xong có buồn ngủ không?'
      },
      {
        traditional: '有沒有不會想睡的感冒藥？',
        simplified: '有没有不会想睡的感冒药？',
        pinyin: 'Yǒu méiyǒu bú huì xiǎng shuì de gǎnmào yào?',
        english: 'Do you have a cold medicine that does not make me sleepy?',
        vietnamese: 'Có thuốc cảm nào không gây buồn ngủ không?'
      }
    ],
    usageNotesVi: '「治」= trị (治頭痛, 治拉肚子). 「會不會」là dạng hỏi có/không: trả lời 會 / 不會. Dược sĩ cũng hay hỏi lại: 「你有沒有過敏？」(Bạn có dị ứng gì không?).',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G2`, 1, 'Điền vào chỗ trống để hỏi có thuốc trị đau đầu không.', '有沒有治___的藥？', ['頭痛', '頭疼', '發燒']),
      ex(`${L}-G2`, 2, 'Điền vào chỗ trống để hỏi thuốc có làm buồn ngủ không.', '這個藥吃了會不會___？', ['想睡', '想睡覺', '很睏'])
    ]
  },
  {
    id: `${L}-G3`,
    lessonId: L,
    order: 3,
    pattern: '一天……次，（飯前／飯後／睡前）吃',
    functionVi: 'Hiểu và nói cách uống thuốc: một ngày mấy lần, uống trước hay sau bữa ăn, mỗi lần mấy viên. Rất hay gặp trên túi thuốc.',
    examples: [
      {
        traditional: '一天三次，飯後吃。',
        simplified: '一天三次，饭后吃。',
        pinyin: 'Yì tiān sān cì, fàn hòu chī.',
        english: 'Three times a day, after meals.',
        vietnamese: 'Một ngày ba lần, uống sau khi ăn.'
      },
      {
        traditional: '一次兩顆，一天兩次。',
        simplified: '一次两颗，一天两次。',
        pinyin: 'Yí cì liǎng kē, yì tiān liǎng cì.',
        english: 'Two pills each time, twice a day.',
        vietnamese: 'Mỗi lần hai viên, một ngày hai lần.'
      },
      {
        traditional: '咳嗽藥水睡前喝一次。',
        simplified: '咳嗽药水睡前喝一次。',
        pinyin: 'Késòu yàoshuǐ shuì qián hē yí cì.',
        english: 'Take the cough syrup once before bed.',
        vietnamese: 'Siro ho uống một lần trước khi ngủ.'
      }
    ],
    usageNotesVi: '「顆」là lượng từ của viên thuốc; thuốc nước thì nói 「喝」, thuốc viên/nang nói 「吃」. 飯前 = trước ăn, 飯後 = sau ăn (thường sau ăn 30 phút). Nếu quên liều, hãy hỏi lại dược sĩ.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G3`, 1, 'Điền vào chỗ trống: uống sau bữa ăn.', '一天三次，___吃。', ['飯後', '飯後半小時', '吃飯以後']),
      ex(`${L}-G3`, 2, 'Điền vào chỗ trống: mỗi lần một viên.', '一次___顆。', ['一', '1', '兩'])
    ]
  },
  {
    id: `${L}-G4`,
    lessonId: L,
    order: 4,
    pattern: '如果……還沒好，就……',
    functionVi: 'Lời dặn khi bệnh chưa khỏi: nếu... mà vẫn chưa đỡ thì phải làm gì. Cả dược sĩ lẫn bạn đều có thể dùng.',
    examples: [
      {
        traditional: '如果三天後還沒好，就去看醫生。',
        simplified: '如果三天后还没好，就去看医生。',
        pinyin: 'Rúguǒ sān tiān hòu hái méi hǎo, jiù qù kàn yīshēng.',
        english: 'If you are not better after three days, go see a doctor.',
        vietnamese: 'Nếu sau ba ngày vẫn chưa khỏi thì đi khám bác sĩ.'
      },
      {
        traditional: '如果發燒超過三十八度，就要馬上去醫院。',
        simplified: '如果发烧超过三十八度，就要马上去医院。',
        pinyin: 'Rúguǒ fāshāo chāoguò sānshíbā dù, jiù yào mǎshàng qù yīyuàn.',
        english: 'If the fever goes above 38 degrees, go to the hospital right away.',
        vietnamese: 'Nếu sốt trên 38 độ thì phải đến bệnh viện ngay.'
      },
      {
        traditional: '如果吃了藥還不舒服，就再問我。',
        simplified: '如果吃了药还不舒服，就再问我。',
        pinyin: 'Rúguǒ chī le yào hái bù shūfú, jiù zài wèn wǒ.',
        english: 'If you still feel unwell after taking the medicine, ask me again.',
        vietnamese: 'Nếu uống thuốc rồi mà vẫn khó chịu thì hỏi lại tôi.'
      }
    ],
    usageNotesVi: '「如果……就……」= nếu... thì...; đứng sau「如果」thường có「還」(vẫn còn). Lời khuyên quen thuộc: 多喝水、多休息 (uống nhiều nước, nghỉ ngơi nhiều).',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G4`, 1, 'Điền vào chỗ trống: nếu chưa khỏi thì đi khám bác sĩ.', '如果三天後還沒好，就去看___。', ['醫生', '醫院', '大夫']),
      ex(`${L}-G4`, 2, 'Điền vào chỗ trống: nếu sốt thì phải làm gì.', '如果發燒超過三十八度，就要馬上___。', ['去看醫生', '去醫院', '看醫生'])
    ]
  }
]

export const lessonDL5: Lesson = {
  id: L,
  book: 'DL',
  number: 5,
  titleTraditional: '買藥',
  titleSimplified: '买药',
  titlePinyin: 'Mǎi yào',
  titleVi: 'Đi mua thuốc khi bị bệnh',
  status: 'available',
  dialogues: [
    [
      line('', '場景：你感冒了，走進藥局，向藥師說明哪裡不舒服。', '场景：你感冒了，走进药局，向药师说明哪里不舒服。', '', 'Bối cảnh: bạn bị cảm, vào hiệu thuốc và nói với dược sĩ mình khó chịu ở đâu.'),
      line('藥師', '歡迎光臨！請問哪裡不舒服？', '欢迎光临！请问哪里不舒服？', 'Huānyíng guānglín! Qǐngwèn nǎlǐ bù shūfú?', 'Chào mừng quý khách! Xin hỏi bạn thấy khó chịu ở đâu ạ?'),
      line('顧客', '我從昨天開始喉嚨痛，還一直咳嗽。', '我从昨天开始喉咙痛，还一直咳嗽。', 'Wǒ cóng zuótiān kāishǐ hóulóng tòng, hái yìzhí késòu.', 'Từ hôm qua tôi bị đau họng, còn ho suốt nữa.'),
      line('藥師', '有發燒嗎？', '有发烧吗？', 'Yǒu fāshāo ma?', 'Bạn có sốt không?'),
      line('顧客', '有一點，早上量是三十七度八。', '有一点，早上量是三十七度八。', 'Yǒu yìdiǎn, zǎoshang liáng shì sānshíqī dù bā.', 'Hơi sốt, sáng nay đo được 37,8 độ.'),
      line('藥師', '會流鼻水或頭痛嗎？', '会流鼻水或头痛吗？', 'Huì liú bíshuǐ huò tóutòng ma?', 'Bạn có chảy nước mũi hay đau đầu không?'),
      line('顧客', '會流鼻水，頭也有點痛。', '会流鼻水，头也有点痛。', 'Huì liú bíshuǐ, tóu yě yǒudiǎn tòng.', 'Có chảy nước mũi, đầu cũng hơi đau.'),
      line('藥師', '聽起來像是感冒了。有拉肚子嗎？', '听起来像是感冒了。有拉肚子吗？', 'Tīng qǐlái xiàng shì gǎnmào le. Yǒu lā dùzi ma?', 'Nghe có vẻ là cảm rồi. Bạn có bị tiêu chảy không?'),
      line('顧客', '沒有，不過我全身痠痛，一點力氣也沒有。', '没有，不过我全身酸痛，一点力气也没有。', 'Méiyǒu, búguò wǒ quánshēn suāntòng, yìdiǎn lìqi yě méiyǒu.', 'Không, nhưng cả người tôi nhức mỏi, chẳng còn chút sức nào.'),
      line('藥師', '感冒的時候常常會全身痠痛。我幫你拿綜合感冒藥，也可以搭配止痛藥。', '感冒的时候常常会全身酸痛。我帮你拿综合感冒药，也可以搭配止痛药。', 'Gǎnmào de shíhou chángcháng huì quánshēn suāntòng. Wǒ bāng nǐ ná zònghé gǎnmào yào, yě kěyǐ dāpèi zhǐtòngyào.', 'Khi bị cảm thường hay nhức mỏi cả người. Tôi lấy cho bạn thuốc cảm tổng hợp, có thể dùng kèm thuốc giảm đau.')
    ],
    [
      line('', '場景：藥師問過敏的情況，然後推薦感冒藥，並說明怎麼吃。', '场景：药师问过敏的情况，然后推荐感冒药，并说明怎么吃。', '', 'Bối cảnh: dược sĩ hỏi về dị ứng, rồi giới thiệu thuốc cảm và hướng dẫn cách uống.'),
      line('藥師', '你有沒有對什麼藥過敏？', '你有没有对什么药过敏？', 'Nǐ yǒu méiyǒu duì shénme yào guòmǐn?', 'Bạn có dị ứng với loại thuốc nào không?'),
      line('顧客', '沒有，我沒有對藥過敏。', '没有，我没有对药过敏。', 'Méiyǒu, wǒ méiyǒu duì yào guòmǐn.', 'Không, tôi không dị ứng với thuốc nào cả.'),
      line('藥師', '那我幫你拿感冒藥。這是成藥，不用處方箋。', '那我帮你拿感冒药。这是成药，不用处方笺。', 'Nà wǒ bāng nǐ ná gǎnmào yào. Zhè shì chéngyào, bú yòng chǔfāngjiān.', 'Vậy tôi lấy thuốc cảm cho bạn. Đây là thuốc không kê đơn, không cần toa.'),
      line('顧客', '吃了會不會想睡？我下午還要上班。', '吃了会不会想睡？我下午还要上班。', 'Chī le huì bú huì xiǎng shuì? Wǒ xiàwǔ hái yào shàngbān.', 'Uống xong có buồn ngủ không? Chiều nay tôi còn phải đi làm.'),
      line('藥師', '這種藥錠比較不會想睡，但晚上那一種可能會。', '这种药锭比较不会想睡，但晚上那一种可能会。', 'Zhè zhǒng yàodìng bǐjiào bú huì xiǎng shuì, dàn wǎnshang nà yì zhǒng kěnéng huì.', 'Loại viên này ít gây buồn ngủ hơn, nhưng loại uống buổi tối thì có thể.'),
      line('顧客', '那一天要吃幾次？', '那一天要吃几次？', 'Nà yì tiān yào chī jǐ cì?', 'Vậy một ngày uống mấy lần?'),
      line('藥師', '一天三次，飯後吃，一次一顆。睡前可以再喝咳嗽藥水。', '一天三次，饭后吃，一次一颗。睡前可以再喝咳嗽药水。', 'Yì tiān sān cì, fàn hòu chī, yí cì yì kē. Shuì qián kěyǐ zài hē késòu yàoshuǐ.', 'Một ngày ba lần, uống sau ăn, mỗi lần một viên. Trước khi ngủ có thể uống thêm siro ho.'),
      line('顧客', '好，我知道了。', '好，我知道了。', 'Hǎo, wǒ zhīdào le.', 'Vâng, tôi biết rồi.')
    ],
    [
      line('', '場景：顧客到櫃檯結帳，藥師提醒怎麼照顧自己。', '场景：顾客到柜台结账，药师提醒怎么照顾自己。', '', 'Bối cảnh: khách ra quầy thanh toán, dược sĩ dặn dò cách chăm sóc bản thân.'),
      line('藥師', '一共兩百八十元。', '一共两百八十元。', 'Yígòng liǎng bǎi bāshí yuán.', 'Tổng cộng 280 đồng.'),
      line('顧客', '可以用健保卡嗎？', '可以用健保卡吗？', 'Kěyǐ yòng jiànbǎokǎ ma?', 'Có dùng thẻ bảo hiểm y tế được không?'),
      line('藥師', '成藥不能用健保卡，要有醫生開的處方箋才可以。', '成药不能用健保卡，要有医生开的处方笺才可以。', 'Chéngyào bù néng yòng jiànbǎokǎ, yào yǒu yīshēng kāi de chǔfāngjiān cái kěyǐ.', 'Thuốc không kê đơn không dùng được thẻ bảo hiểm, phải có toa bác sĩ kê mới được.'),
      line('顧客', '原來這樣。那我刷卡可以嗎？', '原来这样。那我刷卡可以吗？', 'Yuánlái zhèyàng. Nà wǒ shuākǎ kěyǐ ma?', 'Thì ra là vậy. Vậy tôi quẹt thẻ được không?'),
      line('藥師', '可以。這是你的藥和發票。這幾天要多喝水、多休息。', '可以。这是你的药和发票。这几天要多喝水、多休息。', 'Kěyǐ. Zhè shì nǐ de yào hé fāpiào. Zhè jǐ tiān yào duō hē shuǐ, duō xiūxi.', 'Được ạ. Đây là thuốc và hóa đơn của bạn. Mấy ngày này nên uống nhiều nước, nghỉ ngơi nhiều.'),
      line('顧客', '好，我會注意。', '好，我会注意。', 'Hǎo, wǒ huì zhùyì.', 'Vâng, tôi sẽ chú ý.'),
      line('藥師', '如果吃了三天還沒好，就要去看醫生。', '如果吃了三天还没好，就要去看医生。', 'Rúguǒ chī le sān tiān hái méi hǎo, jiù yào qù kàn yīshēng.', 'Nếu uống ba ngày mà vẫn chưa khỏi thì phải đi khám bác sĩ.'),
      line('顧客', '我知道了，謝謝你。', '我知道了，谢谢你。', 'Wǒ zhīdào le, xièxie nǐ.', 'Tôi biết rồi, cảm ơn bạn.')
    ]
  ],
  phrases: [
    { phraseTraditional: '請問哪裡不舒服？', phraseSimplified: '请问哪里不舒服？', pinyin: 'Qǐngwèn nǎlǐ bù shūfú?', meaningVi: 'Xin hỏi bạn khó chịu ở đâu ạ?' },
    { phraseTraditional: '我喉嚨痛，還一直咳嗽。', phraseSimplified: '我喉咙痛，还一直咳嗽。', pinyin: 'Wǒ hóulóng tòng, hái yìzhí késòu.', meaningVi: 'Tôi đau họng, còn ho suốt.' },
    { phraseTraditional: '我好像感冒了。', phraseSimplified: '我好像感冒了。', pinyin: 'Wǒ hǎoxiàng gǎnmào le.', meaningVi: 'Hình như tôi bị cảm rồi.' },
    { phraseTraditional: '你有沒有對藥過敏？', phraseSimplified: '你有没有对药过敏？', pinyin: 'Nǐ yǒu méiyǒu duì yào guòmǐn?', meaningVi: 'Bạn có dị ứng với thuốc không?' },
    { phraseTraditional: '吃了會不會想睡？', phraseSimplified: '吃了会不会想睡？', pinyin: 'Chī le huì bú huì xiǎng shuì?', meaningVi: 'Uống xong có buồn ngủ không?' },
    { phraseTraditional: '一天三次，飯後吃。', phraseSimplified: '一天三次，饭后吃。', pinyin: 'Yì tiān sān cì, fàn hòu chī.', meaningVi: 'Một ngày ba lần, uống sau ăn.' },
    { phraseTraditional: '不用處方箋。', phraseSimplified: '不用处方笺。', pinyin: 'Bú yòng chǔfāngjiān.', meaningVi: 'Không cần toa thuốc.' },
    { phraseTraditional: '可以用健保卡嗎？', phraseSimplified: '可以用健保卡吗？', pinyin: 'Kěyǐ yòng jiànbǎokǎ ma?', meaningVi: 'Có dùng thẻ bảo hiểm y tế được không?' },
    { phraseTraditional: '多喝水，多休息。', phraseSimplified: '多喝水，多休息。', pinyin: 'Duō hē shuǐ, duō xiūxi.', meaningVi: 'Uống nhiều nước, nghỉ ngơi nhiều.' },
    { phraseTraditional: '如果沒好，就去看醫生。', phraseSimplified: '如果没好，就去看医生。', pinyin: 'Rúguǒ méi hǎo, jiù qù kàn yīshēng.', meaningVi: 'Nếu chưa khỏi thì đi khám bác sĩ.' },
    { phraseTraditional: '我全身痠痛，一點力氣也沒有。', phraseSimplified: '我全身酸痛，一点力气也没有。', pinyin: 'Wǒ quánshēn suāntòng, yìdiǎn lìqi yě méiyǒu.', meaningVi: 'Cả người tôi nhức mỏi, chẳng còn chút sức nào.' }
  ],
  vocab: [
    word(1, '感冒', '感冒', 'gǎnmào', ['V', 'N'], 'cảm cúm, bị cảm', 'to catch a cold; a cold', { traditional: '我昨天感冒了。', simplified: '我昨天感冒了。', vietnamese: 'Hôm qua tôi bị cảm.' }, ['mua-thuoc']),
    word(2, '發燒', '发烧', 'fāshāo', ['V-sep'], 'sốt', 'to have a fever', { traditional: '他發燒了，要多休息。', simplified: '他发烧了，要多休息。', vietnamese: 'Anh ấy bị sốt rồi, cần nghỉ ngơi nhiều.' }, ['mua-thuoc']),
    word(3, '喉嚨', '喉咙', 'hóulóng', ['N'], 'cổ họng', 'throat', { traditional: '我的喉嚨很痛。', simplified: '我的喉咙很痛。', vietnamese: 'Cổ họng tôi rất đau.' }, ['mua-thuoc']),
    word(4, '咳嗽', '咳嗽', 'késòu', ['V'], 'ho', 'to cough', { traditional: '他一直咳嗽，睡不好。', simplified: '他一直咳嗽，睡不好。', vietnamese: 'Anh ấy ho suốt nên ngủ không ngon.' }, ['mua-thuoc']),
    word(5, '流鼻水', '流鼻水', 'liú bíshuǐ', ['V-sep'], 'chảy nước mũi', 'to have a runny nose', { traditional: '天氣變冷，我就會流鼻水。', simplified: '天气变冷，我就会流鼻水。', vietnamese: 'Trời trở lạnh là tôi chảy nước mũi.' }, ['mua-thuoc']),
    word(6, '頭痛', '头痛', 'tóutòng', ['V'], 'đau đầu', 'to have a headache', { traditional: '我今天頭痛，不想出門。', simplified: '我今天头痛，不想出门。', vietnamese: 'Hôm nay tôi đau đầu, không muốn ra ngoài.' }, ['mua-thuoc']),
    word(7, '拉肚子', '拉肚子', 'lā dùzi', ['V-sep'], 'tiêu chảy, đau bụng đi ngoài', 'to have diarrhea', { traditional: '他吃了生魚片以後拉肚子。', simplified: '他吃了生鱼片以后拉肚子。', vietnamese: 'Anh ấy ăn sashimi xong thì bị tiêu chảy.' }, ['mua-thuoc']),
    word(8, '藥局', '药局', 'yàojú', ['N'], 'hiệu thuốc', 'pharmacy', { traditional: '前面有一家藥局。', simplified: '前面有一家药局。', vietnamese: 'Phía trước có một hiệu thuốc.' }, ['mua-thuoc']),
    word(9, '藥妝店', '药妆店', 'yàozhuāngdiàn', ['N'], 'cửa hàng dược mỹ phẩm', 'drugstore (selling cosmetics and OTC goods)', { traditional: '藥妝店也有賣感冒藥。', simplified: '药妆店也有卖感冒药。', vietnamese: 'Cửa hàng dược mỹ phẩm cũng bán thuốc cảm.' }, ['mua-thuoc']),
    word(10, '成藥', '成药', 'chéngyào', ['N'], 'thuốc không kê đơn', 'over-the-counter medicine', { traditional: '這種成藥在藥局就買得到。', simplified: '这种成药在药局就买得到。', vietnamese: 'Loại thuốc không kê đơn này mua ở hiệu thuốc là có.' }, ['mua-thuoc']),
    word(11, '處方箋', '处方笺', 'chǔfāngjiān', ['N'], 'toa thuốc, đơn thuốc', 'prescription', { traditional: '這種藥要有處方箋才能買。', simplified: '这种药要有处方笺才能买。', vietnamese: 'Loại thuốc này phải có toa mới mua được.' }, ['mua-thuoc']),
    word(12, '過敏', '过敏', 'guòmǐn', ['V'], 'dị ứng', 'to be allergic', { traditional: '我對海鮮過敏。', simplified: '我对海鲜过敏。', vietnamese: 'Tôi bị dị ứng hải sản.' }, ['mua-thuoc']),
    word(13, '藥水', '药水', 'yàoshuǐ', ['N'], 'thuốc nước, siro', 'liquid medicine; syrup', { traditional: '小孩子比較喜歡喝藥水。', simplified: '小孩子比较喜欢喝药水。', vietnamese: 'Trẻ nhỏ thường thích uống thuốc nước hơn.' }, ['mua-thuoc']),
    word(14, '藥錠', '药锭', 'yàodìng', ['N'], 'thuốc viên (viên nén)', 'tablet', { traditional: '這種藥錠一次吃一顆。', simplified: '这种药锭一次吃一颗。', vietnamese: 'Loại viên này mỗi lần uống một viên.' }, ['mua-thuoc']),
    word(15, '膠囊', '胶囊', 'jiāonáng', ['N'], 'thuốc viên nang', 'capsule', { traditional: '我不太會吞膠囊。', simplified: '我不太会吞胶囊。', vietnamese: 'Tôi không giỏi nuốt viên nang lắm.' }, ['mua-thuoc']),
    word(16, '飯後', '饭后', 'fànhòu', ['N'], 'sau bữa ăn', 'after meals', { traditional: '這種藥要飯後吃。', simplified: '这种药要饭后吃。', vietnamese: 'Loại thuốc này phải uống sau ăn.' }, ['mua-thuoc']),
    word(17, '健保卡', '健保卡', 'jiànbǎokǎ', ['N'], 'thẻ bảo hiểm y tế (Đài Loan)', 'National Health Insurance card', { traditional: '看醫生要帶健保卡。', simplified: '看医生要带健保卡。', vietnamese: 'Đi khám bác sĩ phải mang thẻ bảo hiểm y tế.' }, ['mua-thuoc']),
    word(18, '休息', '休息', 'xiūxi', ['V'], 'nghỉ ngơi', 'to rest', { traditional: '你生病了，在家休息吧。', simplified: '你生病了，在家休息吧。', vietnamese: 'Bạn bị bệnh rồi, ở nhà nghỉ ngơi đi.' }, ['mua-thuoc']),
    word(19, '醫生', '医生', 'yīshēng', ['N'], 'bác sĩ', 'doctor', { traditional: '我明天要去看醫生。', simplified: '我明天要去看医生。', vietnamese: 'Ngày mai tôi sẽ đi khám bác sĩ.' }, ['mua-thuoc']),
    word(20, '全身', '全身', 'quánshēn', ['N'], 'cả người, toàn thân', 'whole body', { traditional: '我今天全身都不舒服。', simplified: '我今天全身都不舒服。', vietnamese: 'Hôm nay cả người tôi đều khó chịu.' }, ['mua-thuoc']),
    word(21, '痠痛', '酸痛', 'suāntòng', ['Vs'], 'nhức mỏi, đau nhức', 'sore, aching', { traditional: '運動以後，我的腿很痠痛。', simplified: '运动以后，我的腿很酸痛。', vietnamese: 'Sau khi tập thể dục, chân tôi rất nhức mỏi.' }, ['mua-thuoc'])
  ],
  grammar,
  workbookExercises: [
    mc(1, '藥師問：「請問哪裡不舒服？」你頭痛，可以說：', ['我要買塑膠袋。', '我頭痛，還有一點發燒。', '一天三次，飯後吃。'], 'b', 'Dược sĩ hỏi "khó chịu ở đâu?" nên mô tả triệu chứng: 我頭痛，還有一點發燒。'),
    mc(2, '「我從昨天開始喉嚨痛」的意思是：', ['Từ hôm qua tôi bị đau họng.', 'Ngày mai tôi sẽ đau họng.', 'Tôi bị dị ứng từ hôm qua.'], 'a', '從昨天開始 = từ hôm qua bắt đầu; 喉嚨痛 = đau họng.'),
    mc(3, '藥師問：「你有沒有對什麼藥過敏？」如果沒有，可以回答：', ['沒有，我沒有對藥過敏。', '有，一天三次。', '不用處方箋。'], 'a', '過敏 = dị ứng. Câu hỏi là "có dị ứng thuốc nào không?" nên trả lời 沒有。'),
    mc(4, '你下午還要上班，不想吃了很想睡的藥。你應該問：', ['可以用健保卡嗎？', '吃了會不會想睡？', '一次要吃幾顆？'], 'b', '會不會想睡 = có buồn ngủ không; hỏi trước để tránh buồn ngủ khi đi làm.'),
    mc(5, '「一天三次，飯後吃」的意思是：', ['Một ngày ba lần, uống trước ăn.', 'Một ngày ba lần, uống sau ăn.', 'Ba ngày một lần, uống sau ăn.'], 'b', '一天三次 = một ngày ba lần; 飯後 = sau bữa ăn.'),
    mc(6, '想買不用醫生開藥單的感冒藥，應該找：', ['處方箋', '成藥', '膠囊'], 'b', '成藥 = thuốc không kê đơn, không cần 處方箋 (toa thuốc).'),
    mc(7, '成藥可以用健保卡買嗎？', ['可以，每次都可以。', '不可以，要有處方箋才可以用健保卡。', '只有晚上可以。'], 'b', 'Thuốc không kê đơn thường phải tự trả tiền; thẻ 健保卡 dùng khi có toa bác sĩ.'),
    mc(8, '藥師說：「如果吃了三天還沒好，就要去看醫生。」意思是：', ['Uống ba ngày mà chưa khỏi thì phải đi khám bác sĩ.', 'Uống ba ngày là khỏi hẳn.', 'Chỉ cần uống thuốc ba lần.'], 'a', '如果……還沒好，就…… = nếu... vẫn chưa khỏi thì...'),
    mc(9, '你感冒了，覺得全身都不舒服，可以對藥師說：', ['我想要一個塑膠袋。', '我要預約剪頭髮。', '我全身痠痛，一點力氣也沒有。'], 'c', '全身痠痛 = nhức mỏi cả người; 一點力氣也沒有 = chẳng còn chút sức nào. Hai đáp án còn lại là câu dùng ở siêu thị và tiệm cắt tóc.'),
    {
      id: `${L}-WB-dc-1`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Bạn vào hiệu thuốc, dược sĩ hỏi bạn khó chịu ở đâu. Hãy nói triệu chứng và thời gian bị (dùng 我從……開始……).',
      turns: [
        { speaker: 'A', text: '歡迎光臨！請問哪裡不舒服？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G1`,
      sampleAnswer: '我從昨天開始喉嚨痛，還一直咳嗽。'
    },
    {
      id: `${L}-WB-dc-2`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Dược sĩ đưa thuốc cho bạn. Hãy hỏi thuốc có làm buồn ngủ không (dùng 會不會……).',
      turns: [
        { speaker: 'A', text: '這是你的感冒藥，一天三次，飯後吃。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G2`,
      sampleAnswer: '好的，謝謝。這個藥吃了會不會想睡？'
    }
  ]
}
