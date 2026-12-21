import type { Lesson } from '../../../../types/lesson'
import type { GrammarPoint } from '../../../../types/grammar'
import { dailyHelpers } from './helpers'

const L = 'DL-L1'
const { line, word, ex, mc } = dailyHelpers(L)

const grammar: GrammarPoint[] = [
  {
    id: `${L}-G1`,
    lessonId: L,
    order: 1,
    pattern: '我想要……，可以嗎？',
    functionVi: 'Nói điều mình muốn làm hoặc muốn nhận một cách lịch sự, rồi hỏi nhẹ xem đối phương có đồng ý không. Dùng khi nói kiểu tóc muốn cắt, dịch vụ muốn dùng.',
    examples: [
      {
        traditional: '我想要剪短一點，可以嗎？',
        simplified: '我想要剪短一点，可以吗？',
        pinyin: 'Wǒ xiǎngyào jiǎn duǎn yìdiǎn, kěyǐ ma?',
        english: 'I would like it cut a bit shorter. Is that okay?',
        vietnamese: 'Tôi muốn cắt ngắn hơn một chút, được không ạ?'
      },
      {
        traditional: '我想要染咖啡色，可以嗎？',
        simplified: '我想要染咖啡色，可以吗？',
        pinyin: 'Wǒ xiǎngyào rǎn kāfēisè, kěyǐ ma?',
        english: 'I would like to dye it brown. Is that okay?',
        vietnamese: 'Tôi muốn nhuộm màu nâu cà phê, được không ạ?'
      },
      {
        traditional: '我想要預約明天下午，可以嗎？',
        simplified: '我想要预约明天下午，可以吗？',
        pinyin: 'Wǒ xiǎngyào yùyuē míngtiān xiàwǔ, kěyǐ ma?',
        english: 'I would like to book tomorrow afternoon. Is that okay?',
        vietnamese: 'Tôi muốn đặt lịch chiều mai, được không ạ?'
      }
    ],
    usageNotesVi: '「想」và「想要」đều dùng được trong đời thường; thêm「可以嗎？」làm câu nghe mềm và lịch sự hơn. Người Đài Loan cũng hay nói「我要……」nhưng nghe thẳng hơn.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G1`, 1, 'Điền vào chỗ trống để nói bạn muốn cắt tóc ngắn hơn.', '我想要把頭髮___，可以嗎？', ['剪短', '剪短一點', '剪短一些']),
      ex(`${L}-G1`, 2, 'Điền vào chỗ trống để nói bạn muốn làm tóc.', '我想要___，可以嗎？', ['染髮', '燙髮', '護髮'])
    ]
  },
  {
    id: `${L}-G2`,
    lessonId: L,
    order: 2,
    pattern: '可以幫我……嗎？／幫我……一下',
    functionVi: 'Nhờ người phục vụ làm giúp một việc cụ thể (sửa mái, sấy tóc, đổi nhiệt độ nước...). 幫我 = giúp tôi.',
    examples: [
      {
        traditional: '可以幫我修一下瀏海嗎？',
        simplified: '可以帮我修一下刘海吗？',
        pinyin: 'Kěyǐ bāng wǒ xiū yíxià liúhǎi ma?',
        english: 'Could you trim my bangs a little?',
        vietnamese: 'Anh có thể tỉa giúp tôi mái tóc một chút được không?'
      },
      {
        traditional: '幫我吹整一下，謝謝。',
        simplified: '帮我吹整一下，谢谢。',
        pinyin: 'Bāng wǒ chuīzhěng yíxià, xièxie.',
        english: 'Please blow-dry and style it for me, thank you.',
        vietnamese: 'Làm ơn sấy và tạo kiểu giúp tôi một chút, cảm ơn.'
      },
      {
        traditional: '可以幫我把水調涼一點嗎？',
        simplified: '可以帮我把水调凉一点吗？',
        pinyin: 'Kěyǐ bāng wǒ bǎ shuǐ tiáo liáng yìdiǎn ma?',
        english: 'Could you make the water a little cooler for me?',
        vietnamese: 'Anh có thể chỉnh nước mát hơn một chút giúp tôi không?'
      }
    ],
    usageNotesVi: '「一下」làm yêu cầu nhẹ nhàng, nghe bớt như ra lệnh. Có thể nói gọn「幫我……」khi đã thân quen, hoặc thêm「麻煩」(làm phiền) cho lịch sự: 麻煩幫我……。',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G2`, 1, 'Điền vào chỗ trống để nhờ sấy tóc.', '可以幫我___一下嗎？', ['吹整', '吹頭髮', '吹乾']),
      ex(`${L}-G2`, 2, 'Điền vào chỗ trống để nhờ tỉa mái.', '可以幫我___一下嗎？', ['修瀏海', '修劉海', '修一修瀏海'])
    ]
  },
  {
    id: `${L}-G3`,
    lessonId: L,
    order: 3,
    pattern: '……一點／不要太……',
    functionVi: 'Điều chỉnh mức độ: 「Adj + 一點」= hơi... hơn một chút; 「不要太 + Adj」= đừng quá... Rất hay dùng khi nói độ dài tóc, độ ngắn của mái, nhiệt độ nước.',
    examples: [
      {
        traditional: '請剪短一點，但是不要太短。',
        simplified: '请剪短一点，但是不要太短。',
        pinyin: 'Qǐng jiǎn duǎn yìdiǎn, dànshì bù yào tài duǎn.',
        english: 'Please cut it a bit shorter, but not too short.',
        vietnamese: 'Xin cắt ngắn hơn một chút, nhưng đừng quá ngắn.'
      },
      {
        traditional: '顏色不要太深。',
        simplified: '颜色不要太深。',
        pinyin: 'Yánsè bù yào tài shēn.',
        english: "Don't make the color too dark.",
        vietnamese: 'Màu đừng đậm quá.'
      },
      {
        traditional: '水可以涼一點嗎？',
        simplified: '水可以凉一点吗？',
        pinyin: 'Shuǐ kěyǐ liáng yìdiǎn ma?',
        english: 'Can the water be a bit cooler?',
        vietnamese: 'Nước có thể mát hơn một chút không?'
      }
    ],
    usageNotesVi: '「一點」đứng sau tính từ/động từ kết quả (剪短一點, 修齊一點). 「不要太」thường đi với tính từ để nói giới hạn. Người Đài Loan cũng hay nói「一點點」(chút xíu thôi) để rất nhẹ.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G3`, 1, 'Điền vào chỗ trống: tóc cắt ngắn hơn một chút.', '請幫我剪短___。', ['一點', '一點點', '一些']),
      ex(`${L}-G3`, 2, 'Điền vào chỗ trống: mái đừng quá ngắn.', '瀏海不要太___。', ['短', '長', '薄'])
    ]
  },
  {
    id: `${L}-G4`,
    lessonId: L,
    order: 4,
    pattern: '請問您有……嗎？／要不要……？',
    functionVi: 'Mẫu của người phục vụ: hỏi khách có (đặt lịch, thẻ hội viên...) không, hoặc gợi ý dịch vụ thêm. Hiểu để trả lời đúng khi ở tiệm.',
    examples: [
      {
        traditional: '請問您有預約嗎？',
        simplified: '请问您有预约吗？',
        pinyin: 'Qǐngwèn nín yǒu yùyuē ma?',
        english: 'Do you have an appointment?',
        vietnamese: 'Xin hỏi quý khách có đặt lịch trước không ạ?'
      },
      {
        traditional: '請問您有會員嗎？',
        simplified: '请问您有会员吗？',
        pinyin: 'Qǐngwèn nín yǒu huìyuán ma?',
        english: 'Are you a member?',
        vietnamese: 'Xin hỏi quý khách có thẻ hội viên không ạ?'
      },
      {
        traditional: '要不要順便護髮？',
        simplified: '要不要顺便护发？',
        pinyin: 'Yào bù yào shùnbiàn hùfà?',
        english: 'Would you like a hair treatment as well?',
        vietnamese: 'Chị có muốn nhân tiện ủ dưỡng tóc luôn không?'
      }
    ],
    usageNotesVi: 'Trả lời: 有 / 沒有 (hoặc 還沒有), 要 / 不用了 (không cần, cảm ơn). 「不用了，謝謝」là cách từ chối lịch sự rất tự nhiên ở Đài Loan.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G4`, 1, 'Điền vào chỗ trống để hỏi khách có đặt lịch không.', '請問您有___嗎？', ['預約', '會員', '訂位']),
      ex(`${L}-G4`, 2, 'Điền vào chỗ trống để gợi ý khách gội đầu.', '要不要先___？', ['洗頭', '洗個頭', '洗頭髮'])
    ]
  }
]

export const lessonDL1: Lesson = {
  id: L,
  book: 'DL',
  number: 1,
  titleTraditional: '剪頭髮',
  titleSimplified: '剪头发',
  titlePinyin: 'Jiǎn tóufa',
  titleVi: 'Đi cắt tóc',
  status: 'available',
  dialogues: [
    [
      line('', '場景：顧客走進髮廊，向設計師說明想剪什麼樣子。', '场景：顾客走进发廊，向设计师说明想剪什么样子。', '', 'Bối cảnh: khách vào tiệm tóc, nói với nhà tạo mẫu về kiểu muốn cắt.'),
      line('設計師', '歡迎光臨！請問您有預約嗎？', '欢迎光临！请问您有预约吗？', 'Huānyíng guānglín! Qǐngwèn nín yǒu yùyuē ma?', 'Chào mừng quý khách! Xin hỏi chị có đặt lịch trước không ạ?'),
      line('顧客', '有，我昨天用手機預約了，姓王。', '有，我昨天用手机预约了，姓王。', 'Yǒu, wǒ zuótiān yòng shǒujī yùyuē le, xìng Wáng.', 'Có, hôm qua tôi đặt bằng điện thoại rồi, họ Vương.'),
      line('設計師', '王小姐，請坐。今天想怎麼剪？', '王小姐，请坐。今天想怎么剪？', 'Wáng xiǎojiě, qǐng zuò. Jīntiān xiǎng zěnme jiǎn?', 'Chị Vương, mời ngồi. Hôm nay chị muốn cắt thế nào ạ?'),
      line('顧客', '我想把頭髮剪短一點，大概到肩膀這裡。', '我想把头发剪短一点，大概到肩膀这里。', 'Wǒ xiǎng bǎ tóufa jiǎn duǎn yìdiǎn, dàgài dào jiānbǎng zhèlǐ.', 'Tôi muốn cắt tóc ngắn hơn một chút, khoảng tới vai chỗ này.'),
      line('設計師', '瀏海要留嗎？還是要剪齊一點？', '刘海要留吗？还是要剪齐一点？', 'Liúhǎi yào liú ma? Háishi yào jiǎn qí yìdiǎn?', 'Chị có giữ mái không? Hay cắt bằng hơn một chút?'),
      line('顧客', '瀏海幫我修短一點，但是不要太短。', '刘海帮我修短一点，但是不要太短。', 'Liúhǎi bāng wǒ xiū duǎn yìdiǎn, dànshì bù yào tài duǎn.', 'Mái giúp tôi tỉa ngắn hơn một chút, nhưng đừng quá ngắn.'),
      line('設計師', '好的。要不要打層次？這樣比較輕盈。', '好的。要不要打层次？这样比较轻盈。', 'Hǎo de. Yào bù yào dǎ céngcì? Zhèyàng bǐjiào qīngyíng.', 'Vâng. Chị có muốn cắt layer không? Như vậy tóc nhẹ hơn.'),
      line('顧客', '好啊，就照你的建議。', '好啊，就照你的建议。', 'Hǎo a, jiù zhào nǐ de jiànyì.', 'Được ạ, cứ theo gợi ý của anh.')
    ],
    [
      line('', '場景：剪髮之前，設計師問顧客要不要洗頭、護髮、染髮或燙髮。', '场景：剪发之前，设计师问顾客要不要洗头、护发、染发或烫发。', '', 'Bối cảnh: trước khi cắt, nhà tạo mẫu hỏi khách có muốn gội, ủ tóc, nhuộm hay uốn không.'),
      line('設計師', '先去洗頭吧，水溫可以嗎？', '先去洗头吧，水温可以吗？', 'Xiān qù xǐtóu ba, shuǐwēn kěyǐ ma?', 'Mình đi gội đầu trước nhé, nhiệt độ nước được không ạ?'),
      line('顧客', '有點燙，可以調涼一點嗎？', '有点烫，可以调凉一点吗？', 'Yǒudiǎn tàng, kěyǐ tiáo liáng yìdiǎn ma?', 'Hơi nóng, có thể chỉnh mát hơn một chút không?'),
      line('設計師', '沒問題。您的髮尾有點乾，要不要順便護髮？', '没问题。您的发尾有点干，要不要顺便护发？', 'Méi wèntí. Nín de fàwěi yǒudiǎn gān, yào bù yào shùnbiàn hùfà?', 'Không vấn đề. Đuôi tóc của chị hơi khô, có muốn nhân tiện ủ tóc luôn không?'),
      line('顧客', '護髮多少錢？', '护发多少钱？', 'Hùfà duōshao qián?', 'Ủ tóc bao nhiêu tiền?'),
      line('設計師', '一次八百元。如果加染髮，我幫您算便宜一點。', '一次八百元。如果加染发，我帮您算便宜一点。', 'Yī cì bā bǎi yuán. Rúguǒ jiā rǎnfà, wǒ bāng nín suàn piányi yìdiǎn.', 'Một lần 800 đồng. Nếu thêm nhuộm tóc, tôi tính rẻ hơn cho chị.'),
      line('顧客', '我今天不染，也不燙，只想剪跟護髮。', '我今天不染，也不烫，只想剪跟护发。', 'Wǒ jīntiān bù rǎn, yě bù tàng, zhǐ xiǎng jiǎn gēn hùfà.', 'Hôm nay tôi không nhuộm, cũng không uốn, chỉ muốn cắt và ủ tóc.'),
      line('設計師', '好，那我們先洗頭，再開始剪。', '好，那我们先洗头，再开始剪。', 'Hǎo, nà wǒmen xiān xǐtóu, zài kāishǐ jiǎn.', 'Vâng, vậy mình gội đầu trước rồi mới bắt đầu cắt.'),
      line('顧客', '剪完可以幫我吹整一下嗎？', '剪完可以帮我吹整一下吗？', 'Jiǎn wán kěyǐ bāng wǒ chuīzhěng yīxià ma?', 'Cắt xong có thể sấy và tạo kiểu giúp tôi một chút không?')
    ],
    [
      line('', '場景：剪完頭髮，顧客照鏡子，然後到櫃檯結帳。', '场景：剪完头发，顾客照镜子，然后到柜台结账。', '', 'Bối cảnh: cắt xong, khách soi gương rồi ra quầy thanh toán.'),
      line('設計師', '您看一下，長度滿意嗎？', '您看一下，长度满意吗？', 'Nín kàn yīxià, chángdù mǎnyì ma?', 'Chị xem thử, độ dài có hài lòng không ạ?'),
      line('顧客', '很滿意！瀏海剛剛好，謝謝。', '很满意！刘海刚刚好，谢谢。', 'Hěn mǎnyì! Liúhǎi gānggāng hǎo, xièxie.', 'Rất hài lòng! Mái vừa vặn, cảm ơn anh.'),
      line('設計師', '不客氣。請到櫃檯結帳，一共是一千兩百元。', '不客气。请到柜台结账，一共是一千两百元。', 'Bù kèqi. Qǐng dào guìtái jiézhàng, yígòng shì yì qiān liǎng bǎi yuán.', 'Không có gì. Mời chị ra quầy thanh toán, tổng cộng 1.200 đồng.'),
      line('顧客', '可以刷卡嗎？', '可以刷卡吗？', 'Kěyǐ shuākǎ ma?', 'Có thể quẹt thẻ không?'),
      line('設計師', '可以。請問您有會員嗎？有的話可以打九折。', '可以。请问您有会员吗？有的话可以打九折。', 'Kěyǐ. Qǐngwèn nín yǒu huìyuán ma? Yǒu de huà kěyǐ dǎ jiǔ zhé.', 'Được ạ. Xin hỏi chị có thẻ hội viên không? Nếu có thì được giảm 10%.'),
      line('顧客', '我還沒有，可以現在辦嗎？', '我还没有，可以现在办吗？', 'Wǒ hái méiyǒu, kěyǐ xiànzài bàn ma?', 'Tôi chưa có, làm ngay bây giờ được không?'),
      line('設計師', '可以，馬上就好。要不要順便預約下個月？', '可以，马上就好。要不要顺便预约下个月？', 'Kěyǐ, mǎshàng jiù hǎo. Yào bù yào shùnbiàn yùyuē xià gè yuè?', 'Được ạ, xong ngay thôi. Chị có muốn nhân tiện đặt lịch tháng sau luôn không?'),
      line('顧客', '好，下個月同一天下午兩點，可以嗎？', '好，下个月同一天下午两点，可以吗？', 'Hǎo, xià gè yuè tóng yì tiān xiàwǔ liǎng diǎn, kěyǐ ma?', 'Vâng, chiều 2 giờ cùng ngày tháng sau, được không?')
    ]
  ],
  phrases: [
    { phraseTraditional: '請問您有預約嗎？', phraseSimplified: '请问您有预约吗？', pinyin: 'Qǐngwèn nín yǒu yùyuē ma?', meaningVi: 'Xin hỏi quý khách có đặt lịch trước không ạ?' },
    { phraseTraditional: '今天想怎麼剪？', phraseSimplified: '今天想怎么剪？', pinyin: 'Jīntiān xiǎng zěnme jiǎn?', meaningVi: 'Hôm nay muốn cắt thế nào ạ?' },
    { phraseTraditional: '剪短一點', phraseSimplified: '剪短一点', pinyin: 'jiǎn duǎn yìdiǎn', meaningVi: 'cắt ngắn hơn một chút' },
    { phraseTraditional: '瀏海修一下', phraseSimplified: '刘海修一下', pinyin: 'liúhǎi xiū yīxià', meaningVi: 'tỉa mái một chút' },
    { phraseTraditional: '就照你的建議', phraseSimplified: '就照你的建议', pinyin: 'jiù zhào nǐ de jiànyì', meaningVi: 'cứ theo gợi ý của anh/chị' },
    { phraseTraditional: '水溫可以嗎？', phraseSimplified: '水温可以吗？', pinyin: 'Shuǐwēn kěyǐ ma?', meaningVi: 'Nhiệt độ nước được không ạ?' },
    { phraseTraditional: '不用了，謝謝。', phraseSimplified: '不用了，谢谢。', pinyin: 'Bù yòng le, xièxie.', meaningVi: 'Không cần đâu, cảm ơn.' },
    { phraseTraditional: '長度滿意嗎？', phraseSimplified: '长度满意吗？', pinyin: 'Chángdù mǎnyì ma?', meaningVi: 'Độ dài có hài lòng không ạ?' },
    { phraseTraditional: '可以刷卡嗎？', phraseSimplified: '可以刷卡吗？', pinyin: 'Kěyǐ shuākǎ ma?', meaningVi: 'Có thể quẹt thẻ không?' },
    { phraseTraditional: '我想預約下次。', phraseSimplified: '我想预约下次。', pinyin: 'Wǒ xiǎng yùyuē xià cì.', meaningVi: 'Tôi muốn đặt lịch lần sau.' }
  ],
  vocab: [
    word(1, '剪頭髮', '剪头发', 'jiǎn tóufa', ['V-sep'], 'cắt tóc', 'to get a haircut', { traditional: '我想去剪頭髮。', simplified: '我想去剪头发。', vietnamese: 'Tôi muốn đi cắt tóc.' }, ['cat-toc']),
    word(2, '瀏海', '刘海', 'liúhǎi', ['N'], 'mái tóc (tóc mái)', 'bangs; fringe', { traditional: '我的瀏海太長了。', simplified: '我的刘海太长了。', vietnamese: 'Mái của tôi dài quá rồi.' }, ['cat-toc']),
    word(3, '層次', '层次', 'céngcì', ['N'], 'layer (tóc tỉa tầng)', 'layers (in a haircut)', { traditional: '我想要有一點層次。', simplified: '我想要有一点层次。', vietnamese: 'Tôi muốn có một chút layer.' }, ['cat-toc']),
    word(4, '髮尾', '发尾', 'fàwěi', ['N'], 'đuôi tóc, phần ngọn tóc', 'hair ends', { traditional: '我的髮尾很乾。', simplified: '我的发尾很干。', vietnamese: 'Đuôi tóc của tôi rất khô.' }, ['cat-toc']),
    word(5, '洗頭', '洗头', 'xǐtóu', ['V-sep'], 'gội đầu', 'to wash one\'s hair', { traditional: '剪之前先洗頭。', simplified: '剪之前先洗头。', vietnamese: 'Trước khi cắt thì gội đầu trước.' }, ['cat-toc']),
    word(6, '染髮', '染发', 'rǎnfà', ['V-sep'], 'nhuộm tóc', 'to dye hair', { traditional: '我想染髮，換一個新造型。', simplified: '我想染发，换一个新造型。', vietnamese: 'Tôi muốn nhuộm tóc, đổi kiểu mới.' }, ['cat-toc']),
    word(7, '燙髮', '烫发', 'tàngfà', ['V-sep'], 'uốn tóc', 'to perm hair', { traditional: '她上個月去燙髮了。', simplified: '她上个月去烫发了。', vietnamese: 'Tháng trước cô ấy đi uốn tóc.' }, ['cat-toc']),
    word(8, '護髮', '护发', 'hùfà', ['V-sep'], 'ủ tóc, dưỡng tóc', 'hair treatment', { traditional: '染髮以後最好護髮。', simplified: '染发以后最好护发。', vietnamese: 'Nhuộm tóc xong tốt nhất nên ủ tóc.' }, ['cat-toc']),
    word(9, '吹整', '吹整', 'chuīzhěng', ['V'], 'sấy và tạo kiểu', 'to blow-dry and style', { traditional: '請幫我吹整一下。', simplified: '请帮我吹整一下。', vietnamese: 'Làm ơn sấy và tạo kiểu giúp tôi.' }, ['cat-toc']),
    word(10, '設計師', '设计师', 'shèjìshī', ['N'], 'nhà tạo mẫu tóc (stylist)', 'stylist; designer', { traditional: '我的設計師很會剪頭髮。', simplified: '我的设计师很会剪头发。', vietnamese: 'Nhà tạo mẫu của tôi cắt tóc rất giỏi.' }, ['cat-toc']),
    word(11, '預約', '预约', 'yùyuē', ['V', 'N'], 'đặt lịch, hẹn trước', 'to make an appointment', { traditional: '我已經預約了今天下午。', simplified: '我已经预约了今天下午。', vietnamese: 'Tôi đã đặt lịch chiều nay rồi.' }, ['cat-toc']),
    word(12, '順便', '顺便', 'shùnbiàn', ['Adv'], 'nhân tiện', 'while at it; in passing', { traditional: '我們順便去買咖啡吧。', simplified: '我们顺便去买咖啡吧。', vietnamese: 'Mình nhân tiện đi mua cà phê nhé.' }, ['cat-toc']),
    word(13, '滿意', '满意', 'mǎnyì', ['Vs'], 'hài lòng', 'satisfied', { traditional: '我對這個髮型很滿意。', simplified: '我对这个发型很满意。', vietnamese: 'Tôi rất hài lòng với kiểu tóc này.' }, ['cat-toc']),
    word(14, '會員', '会员', 'huìyuán', ['N'], 'hội viên, thành viên', 'member', { traditional: '會員可以打九折。', simplified: '会员可以打九折。', vietnamese: 'Hội viên được giảm 10%.' }, ['cat-toc']),
    word(15, '結帳', '结账', 'jiézhàng', ['V-sep'], 'thanh toán, tính tiền', 'to pay the bill', { traditional: '請到櫃檯結帳。', simplified: '请到柜台结账。', vietnamese: 'Mời ra quầy thanh toán.' }, ['cat-toc']),
    word(16, '刷卡', '刷卡', 'shuākǎ', ['V-sep'], 'quẹt thẻ', 'to pay by card', { traditional: '這裡可以刷卡嗎？', simplified: '这里可以刷卡吗？', vietnamese: 'Ở đây có quẹt thẻ được không?' }, ['cat-toc']),
    word(17, '打折', '打折', 'dǎzhé', ['V-sep'], 'giảm giá', 'to give a discount', { traditional: '這個月全部打八折。', simplified: '这个月全部打八折。', vietnamese: 'Tháng này tất cả giảm 20%.' }, ['cat-toc']),
    word(18, '長度', '长度', 'chángdù', ['N'], 'độ dài', 'length', { traditional: '這個長度剛剛好。', simplified: '这个长度刚刚好。', vietnamese: 'Độ dài này vừa vặn.' }, ['cat-toc'])
  ],
  grammar,
  workbookExercises: [
    mc(1, '設計師問：「請問您有預約嗎？」如果你已經預約了，可以說：', ['有，我昨天預約了。', '不用了，謝謝。', '我想剪短一點。'], 'a', 'Câu hỏi là "Có đặt lịch trước không?" nên trả lời 有，我昨天預約了。'),
    mc(2, '你想把頭髮剪短，但不想太短。哪一句最合適？', ['請剪短一點，但是不要太短。', '請剪長一點，不要太短。', '我想要染髮，不要太短。'], 'a', '剪短一點 = cắt ngắn hơn một chút; 不要太短 = đừng quá ngắn.'),
    mc(3, '洗頭的水太燙，你可以說：', ['水可以涼一點嗎？', '水可以燙一點嗎？', '請幫我剪瀏海。'], 'a', 'Nước nóng thì xin chỉnh mát hơn: 涼一點.'),
    mc(4, '設計師說：「要不要順便護髮？」你不想護髮，可以說：', ['好，我想護髮。', '不用了，謝謝。', '我已經預約了。'], 'b', '不用了，謝謝 là cách từ chối lịch sự khi không cần dịch vụ thêm.'),
    mc(5, '「燙髮」的意思是：', ['nhuộm tóc', 'gội đầu', 'uốn tóc'], 'c', '燙髮 = uốn tóc; 染髮 = nhuộm tóc; 洗頭 = gội đầu.'),
    mc(6, '結帳的時候，櫃檯問：「請問您有會員嗎？」這句話的意思是：', ['Chị có đặt lịch trước không?', 'Chị có thẻ hội viên không?', 'Chị có muốn ủ tóc không?'], 'b', '會員 = hội viên; có thẻ hội viên thường được giảm giá (打折).'),
    mc(7, '想問店員能不能刷卡，應該說：', ['可以刷卡嗎？', '可以結帳嗎？', '可以預約嗎？'], 'a', '刷卡 = quẹt thẻ. 可以刷卡嗎？ = Có quẹt thẻ được không?'),
    {
      id: `${L}-WB-dc-1`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Bạn vào tiệm tóc. Hãy nói với nhà tạo mẫu về kiểu tóc bạn muốn (dùng 我想要……，可以嗎？).',
      turns: [
        { speaker: 'A', text: '王小姐，今天想怎麼剪？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G1`,
      sampleAnswer: '我想要把頭髮剪短一點，可以嗎？'
    },
    {
      id: `${L}-WB-dc-2`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Cắt xong, bạn muốn nhờ nhà tạo mẫu sấy tóc giúp (dùng 可以幫我……嗎？).',
      turns: [
        { speaker: 'A', text: '頭髮剪好了，您看一下，滿意嗎？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G2`,
      sampleAnswer: '很滿意，可以幫我吹整一下嗎？'
    }
  ]
}
