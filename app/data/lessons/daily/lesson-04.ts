import type { Lesson } from '../../../../types/lesson'
import type { GrammarPoint } from '../../../../types/grammar'
import { dailyHelpers } from './helpers'

const L = 'DL-L4'
const { line, word, ex, mc } = dailyHelpers(L)

const grammar: GrammarPoint[] = [
  {
    id: `${L}-G1`,
    lessonId: L,
    order: 1,
    pattern: '我要一杯＋飲料，＋甜度＋冰塊',
    functionVi: 'Cách gọi một ly trà sữa đầy đủ: tên đồ uống, độ ngọt, rồi lượng đá. Nói gọn theo thứ tự này là nhân viên hiểu ngay.',
    examples: [
      {
        traditional: '我要一杯綠茶，微糖去冰。',
        simplified: '我要一杯绿茶，微糖去冰。',
        pinyin: 'Wǒ yào yì bēi lǜchá, wēitáng qùbīng.',
        english: 'I would like a green tea, light sugar, no ice.',
        vietnamese: 'Cho tôi một ly trà xanh, ít đường, không đá.'
      },
      {
        traditional: '我要一杯烏龍奶茶，無糖少冰。',
        simplified: '我要一杯乌龙奶茶，无糖少冰。',
        pinyin: 'Wǒ yào yì bēi wūlóng nǎichá, wútáng shǎobīng.',
        english: 'I would like an oolong milk tea, no sugar, less ice.',
        vietnamese: 'Cho tôi một ly trà ô long sữa, không đường, ít đá.'
      },
      {
        traditional: '我要一杯紅茶，半糖正常冰。',
        simplified: '我要一杯红茶，半糖正常冰。',
        pinyin: 'Wǒ yào yì bēi hóngchá, bàntáng zhèngcháng bīng.',
        english: 'I would like a black tea, half sugar, regular ice.',
        vietnamese: 'Cho tôi một ly hồng trà, nửa đường, đá bình thường.'
      }
    ],
    usageNotesVi:
      'Độ ngọt thường gặp: 全糖 (100%), 少糖 (70%), 半糖 (50%), 微糖 (30%), 無糖 (0%). Lượng đá: 正常冰, 少冰, 微冰, 去冰. Muốn lịch sự hơn có thể nói 我想要一杯…，麻煩你。Ở Đài Loan, quầy thường hỏi 甜度冰塊 ngay sau khi bạn chọn đồ uống.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G1`, 1, 'Điền độ ngọt để gọi trà không đường.', '我要一杯紅茶，___糖少冰。', ['無', '无']),
      ex(`${L}-G1`, 2, 'Điền để gọi ly không đá.', '我要一杯奶茶，半糖___冰。', ['去', '少'])
    ]
  },
  {
    id: `${L}-G2`,
    lessonId: L,
    order: 2,
    pattern: '可以＋V＋…嗎？',
    functionVi: 'Hỏi xin phép hoặc nhờ thay đổi món một cách lịch sự, ví dụ thêm topping, đổi nguyên liệu, hoặc hỏi cách thanh toán.',
    examples: [
      {
        traditional: '可以加珍珠嗎？',
        simplified: '可以加珍珠吗？',
        pinyin: 'Kěyǐ jiā zhēnzhū ma?',
        english: 'Can I add tapioca pearls?',
        vietnamese: 'Cho thêm trân châu được không?'
      },
      {
        traditional: '可以換成鮮奶嗎？',
        simplified: '可以换成鲜奶吗？',
        pinyin: 'Kěyǐ huàn chéng xiānnǎi ma?',
        english: 'Can I change it to fresh milk?',
        vietnamese: 'Đổi sang sữa tươi được không?'
      },
      {
        traditional: '可以掃碼付款嗎？',
        simplified: '可以扫码付款吗？',
        pinyin: 'Kěyǐ sǎomǎ fùkuǎn ma?',
        english: 'Can I pay by scanning a code?',
        vietnamese: 'Quét mã để thanh toán được không?'
      }
    ],
    usageNotesVi:
      'Thêm 請問 phía trước cho lịch sự hơn: 請問可以加珍珠嗎？Nếu bị từ chối, nhân viên thường nói 不好意思，這個不能加, bạn đáp 沒關係 là ổn. Ở Đài Loan thêm topping gọi là 加料, thường tính thêm tiền.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G2`, 1, 'Điền từ để hỏi xin phép.', '請問___加珍珠嗎？', ['可以']),
      ex(`${L}-G2`, 2, 'Điền động từ nghĩa là "đổi".', '可以___成鮮奶嗎？', ['換', '换'])
    ]
  },
  {
    id: `${L}-G3`,
    lessonId: L,
    order: 3,
    pattern: '我點的是A，不是B',
    functionVi: 'Dùng khi đồ uống nhận được không đúng với món đã gọi: nói rõ món mình gọi (A) và món bị làm sai (B), một cách nhẹ nhàng.',
    examples: [
      {
        traditional: '我點的是無糖，不是半糖。',
        simplified: '我点的是无糖，不是半糖。',
        pinyin: 'Wǒ diǎn de shì wútáng, bú shì bàntáng.',
        english: 'What I ordered was no sugar, not half sugar.',
        vietnamese: 'Tôi gọi không đường, không phải nửa đường.'
      },
      {
        traditional: '我點的是綠茶，不是紅茶。',
        simplified: '我点的是绿茶，不是红茶。',
        pinyin: 'Wǒ diǎn de shì lǜchá, bú shì hóngchá.',
        english: 'What I ordered was green tea, not black tea.',
        vietnamese: 'Tôi gọi trà xanh, không phải hồng trà.'
      },
      {
        traditional: '我點的是大杯，不是中杯。',
        simplified: '我点的是大杯，不是中杯。',
        pinyin: 'Wǒ diǎn de shì dà bēi, bú shì zhōng bēi.',
        english: 'What I ordered was a large, not a medium.',
        vietnamese: 'Tôi gọi ly lớn, không phải ly vừa.'
      }
    ],
    usageNotesVi:
      'Mở đầu bằng 不好意思 hoặc 請問 để tránh nghe như trách móc: 不好意思，我點的是…。Có thể rút gọn thành 我點的不是這個 (món tôi gọi không phải cái này). Nhân viên thường đáp 抱歉，馬上幫你換 / 重做.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G3`, 1, 'Điền động từ "là".', '我點的___綠茶，不是紅茶。', ['是']),
      ex(`${L}-G3`, 2, 'Điền từ phủ định.', '我點的是大杯，___是中杯。', ['不'])
    ]
  },
  {
    id: `${L}-G4`,
    lessonId: L,
    order: 4,
    pattern: '可以幫我＋V…嗎？／麻煩你幫我＋V…',
    functionVi: 'Nhờ nhân viên làm lại hoặc làm thêm việc gì đó cho mình. Câu đầu là dạng hỏi, câu sau là dạng nhờ lịch sự.',
    examples: [
      {
        traditional: '可以幫我重做一杯嗎？',
        simplified: '可以帮我重做一杯吗？',
        pinyin: 'Kěyǐ bāng wǒ chóng zuò yì bēi ma?',
        english: 'Could you remake one for me?',
        vietnamese: 'Có thể làm lại giúp tôi một ly được không?'
      },
      {
        traditional: '麻煩你幫我加一份珍珠。',
        simplified: '麻烦你帮我加一份珍珠。',
        pinyin: 'Máfan nǐ bāng wǒ jiā yí fèn zhēnzhū.',
        english: 'Could you please add a portion of pearls for me?',
        vietnamese: 'Phiền bạn thêm giúp tôi một phần trân châu.'
      },
      {
        traditional: '麻煩你幫我換一支吸管。',
        simplified: '麻烦你帮我换一支吸管。',
        pinyin: 'Máfan nǐ bāng wǒ huàn yì zhī xīguǎn.',
        english: 'Could you please change the straw for me?',
        vietnamese: 'Phiền bạn đổi giúp tôi một ống hút khác.'
      }
    ],
    usageNotesVi:
      '麻煩你 nghe nhẹ nhàng và thân thiện hơn so với nói thẳng 我要. Cuối câu thêm 謝謝 là đủ lịch sự. Ở Đài Loan, ống hút thường đếm bằng 支 hoặc 根; ống to cho trân châu gọi là 粗吸管.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G4`, 1, 'Điền động từ để nhờ giúp.', '不好意思，可以___我重做嗎？', ['幫', '帮']),
      ex(`${L}-G4`, 2, 'Điền động từ "đổi" hoặc "lấy".', '麻煩你幫我___一支吸管。', ['換', '换', '拿'])
    ]
  }
]

export const lessonDL4: Lesson = {
  id: L,
  book: 'DL',
  number: 4,
  titleTraditional: '買手搖飲',
  titleSimplified: '买手摇饮',
  titlePinyin: 'Mǎi shǒuyáoyǐn',
  titleVi: 'Mua trà sữa',
  status: 'available',

  dialogues: [
    [
      line('', '場景：在手搖飲店點一杯珍珠奶茶', '场景：在手摇饮店点一杯珍珠奶茶', '', 'Bối cảnh: gọi một ly trà sữa trân châu ở quán trà sữa'),
      line('店員', '歡迎光臨！請問要喝什麼？', '欢迎光临！请问要喝什么？', 'Huānyíng guānglín! Qǐngwèn yào hē shénme?', 'Xin chào quý khách! Bạn muốn uống gì ạ?'),
      line('客人', '我要一杯珍珠奶茶，大杯的。', '我要一杯珍珠奶茶，大杯的。', 'Wǒ yào yì bēi zhēnzhū nǎichá, dà bēi de.', 'Cho tôi một ly trà sữa trân châu, ly lớn.'),
      line('店員', '好的。甜度和冰塊呢？', '好的。甜度和冰块呢？', 'Hǎo de. Tiándù hé bīngkuài ne?', 'Vâng. Còn độ ngọt và đá thì sao ạ?'),
      line('客人', '半糖少冰，謝謝。', '半糖少冰，谢谢。', 'Bàntáng shǎobīng, xièxie.', 'Nửa đường, ít đá, cảm ơn.'),
      line('店員', '要加料嗎？可以加仙草或椰果。', '要加料吗？可以加仙草或椰果。', 'Yào jiā liào ma? Kěyǐ jiā xiāncǎo huò yēguǒ.', 'Bạn có muốn thêm topping không? Có thể thêm sương sáo hoặc thạch dừa.'),
      line('客人', '不用加料，有珍珠就夠了。', '不用加料，有珍珠就够了。', 'Búyòng jiā liào, yǒu zhēnzhū jiù gòu le.', 'Không cần thêm đâu, có trân châu là đủ rồi.'),
      line('店員', '好，大杯珍珠奶茶半糖少冰，六十五元。', '好，大杯珍珠奶茶半糖少冰，六十五元。', 'Hǎo, dà bēi zhēnzhū nǎichá bàntáng shǎobīng, liùshíwǔ yuán.', 'Vâng, một ly lớn trà sữa trân châu nửa đường ít đá, 65 đồng.')
    ],
    [
      line('', '場景：問招牌和新品，也問優惠', '场景：问招牌和新品，也问优惠', '', 'Bối cảnh: hỏi món đặc trưng, món mới và khuyến mãi'),
      line('客人', '請問你們的招牌是什麼？', '请问你们的招牌是什么？', 'Qǐngwèn nǐmen de zhāopái shì shénme?', 'Cho hỏi món đặc trưng của quán là gì vậy?'),
      line('店員', '我們的招牌是黑糖珍珠鮮奶，很多人都喜歡。', '我们的招牌是黑糖珍珠鲜奶，很多人都喜欢。', 'Wǒmen de zhāopái shì hēitáng zhēnzhū xiānnǎi, hěn duō rén dōu xǐhuān.', 'Món đặc trưng của quán là sữa tươi trân châu đường đen, rất nhiều người thích.'),
      line('客人', '有新品嗎？', '有新品吗？', 'Yǒu xīnpǐn ma?', 'Có món mới không?'),
      line('店員', '有，這個月的新品是芒果綠茶，現在第二杯半價。', '有，这个月的新品是芒果绿茶，现在第二杯半价。', 'Yǒu, zhège yuè de xīnpǐn shì mángguǒ lǜchá, xiànzài dì-èr bēi bànjià.', 'Có, món mới tháng này là trà xanh xoài, hiện giờ ly thứ hai được nửa giá.'),
      line('客人', '那我要黑糖珍珠鮮奶和芒果綠茶，各一杯。', '那我要黑糖珍珠鲜奶和芒果绿茶，各一杯。', 'Nà wǒ yào hēitáng zhēnzhū xiānnǎi hé mángguǒ lǜchá, gè yì bēi.', 'Vậy tôi lấy sữa tươi trân châu đường đen và trà xanh xoài, mỗi loại một ly.'),
      line('店員', '你有集點卡嗎？集滿十點可以換一杯。', '你有集点卡吗？集满十点可以换一杯。', 'Nǐ yǒu jídiǎn kǎ ma? Jí mǎn shí diǎn kěyǐ huàn yì bēi.', 'Bạn có thẻ tích điểm không? Tích đủ 10 điểm là đổi được một ly.'),
      line('客人', '有，我用手機集點。', '有，我用手机集点。', 'Yǒu, wǒ yòng shǒujī jí diǎn.', 'Có, tôi tích điểm bằng điện thoại.'),
      line('店員', '好的。下次你也可以用外送平台訂喔。', '好的。下次你也可以用外送平台订喔。', 'Hǎo de. Xiàcì nǐ yě kěyǐ yòng wàisòng píngtái dìng ō.', 'Vâng. Lần sau bạn cũng có thể đặt qua nền tảng giao hàng nhé.')
    ],
    [
      line('', '場景：取餐時發現飲料做錯了', '场景：取餐时发现饮料做错了', '', 'Bối cảnh: lúc nhận đồ uống thì phát hiện bị làm sai'),
      line('店員', '先生，你的飲料好了，一共三杯。', '先生，你的饮料好了，一共三杯。', 'Xiānshēng, nǐ de yǐnliào hǎo le, yígòng sān bēi.', 'Anh ơi, đồ uống của anh xong rồi, tổng cộng ba ly.'),
      line('客人', '我數一下……只有兩杯，還有一杯呢？', '我数一下……只有两杯，还有一杯呢？', 'Wǒ shǔ yíxià... zhǐyǒu liǎng bēi, hái yǒu yì bēi ne?', 'Để tôi đếm thử... chỉ có hai ly, còn một ly nữa đâu rồi?'),
      line('店員', '不好意思，第三杯還在做，請稍等。', '不好意思，第三杯还在做，请稍等。', 'Bù hǎoyìsi, dì-sān bēi hái zài zuò, qǐng shāoděng.', 'Xin lỗi, ly thứ ba vẫn đang làm, anh vui lòng đợi một chút.'),
      line('客人', '另外，這杯我點無糖，可是喝起來很甜。', '另外，这杯我点无糖，可是喝起来很甜。', 'Lìngwài, zhè bēi wǒ diǎn wútáng, kěshì hē qǐlái hěn tián.', 'Ngoài ra, ly này tôi gọi không đường nhưng uống lại rất ngọt.'),
      line('店員', '抱歉，我們做錯了，馬上幫你重做。吸管要粗的嗎？', '抱歉，我们做错了，马上帮你重做。吸管要粗的吗？', 'Bàoqiàn, wǒmen zuò cuò le, mǎshàng bāng nǐ chóng zuò. Xīguǎn yào cū de ma?', 'Xin lỗi, chúng tôi làm sai rồi, sẽ làm lại ngay cho anh. Anh dùng ống hút to không?'),
      line('客人', '要，謝謝。對了，我是掃碼付款的，有成功嗎？', '要，谢谢。对了，我是扫码付款的，有成功吗？', 'Yào, xièxie. Duìle, wǒ shì sǎomǎ fùkuǎn de, yǒu chénggōng ma?', 'Có, cảm ơn. À mà, tôi thanh toán bằng quét mã, có thành công không?'),
      line('店員', '有，付款成功了。讓你久等了，不好意思。', '有，付款成功了。让你久等了，不好意思。', 'Yǒu, fùkuǎn chénggōng le. Ràng nǐ jiǔ děng le, bù hǎoyìsi.', 'Có, thanh toán thành công rồi. Để anh đợi lâu, xin lỗi anh.')
    ]
  ],

  phrases: [
    { phraseTraditional: '我要一杯……', phraseSimplified: '我要一杯……', pinyin: 'Wǒ yào yì bēi...', meaningVi: 'Cho tôi một ly...' },
    { phraseTraditional: '半糖少冰', phraseSimplified: '半糖少冰', pinyin: 'Bàntáng shǎobīng', meaningVi: 'Nửa đường, ít đá' },
    { phraseTraditional: '可以加珍珠嗎？', phraseSimplified: '可以加珍珠吗？', pinyin: 'Kěyǐ jiā zhēnzhū ma?', meaningVi: 'Thêm trân châu được không?' },
    { phraseTraditional: '請問你們的招牌是什麼？', phraseSimplified: '请问你们的招牌是什么？', pinyin: 'Qǐngwèn nǐmen de zhāopái shì shénme?', meaningVi: 'Cho hỏi món đặc trưng của quán là gì?' },
    { phraseTraditional: '第二杯半價', phraseSimplified: '第二杯半价', pinyin: 'Dì-èr bēi bànjià', meaningVi: 'Ly thứ hai nửa giá' },
    { phraseTraditional: '可以掃碼付款嗎？', phraseSimplified: '可以扫码付款吗？', pinyin: 'Kěyǐ sǎomǎ fùkuǎn ma?', meaningVi: 'Quét mã thanh toán được không?' },
    { phraseTraditional: '我點的不是這個', phraseSimplified: '我点的不是这个', pinyin: 'Wǒ diǎn de bú shì zhège', meaningVi: 'Món tôi gọi không phải cái này' },
    { phraseTraditional: '可以幫我重做嗎？', phraseSimplified: '可以帮我重做吗？', pinyin: 'Kěyǐ bāng wǒ chóng zuò ma?', meaningVi: 'Làm lại giúp tôi được không?' },
    { phraseTraditional: '麻煩你給我一支吸管', phraseSimplified: '麻烦你给我一支吸管', pinyin: 'Máfan nǐ gěi wǒ yì zhī xīguǎn', meaningVi: 'Phiền bạn cho tôi một ống hút' }
  ],

  vocab: [
    word(1, '手搖飲', '手摇饮', 'shǒuyáoyǐn', ['N'], 'trà sữa / đồ uống pha tại quán (kiểu Đài Loan)', 'hand-shaken drink; bubble tea shop drink',
      { traditional: '我每個星期都喝手搖飲。', simplified: '我每个星期都喝手摇饮。', vietnamese: 'Tuần nào tôi cũng uống trà sữa.' }, ['tra-sua']),
    word(2, '杯', '杯', 'bēi', ['M'], 'ly, cốc', 'cup (measure word)',
      { traditional: '請給我兩杯綠茶。', simplified: '请给我两杯绿茶。', vietnamese: 'Cho tôi hai ly trà xanh.' }, ['tra-sua']),
    word(3, '珍珠', '珍珠', 'zhēnzhū', ['N'], 'trân châu', 'tapioca pearls; boba',
      { traditional: '我喜歡很多珍珠的奶茶。', simplified: '我喜欢很多珍珠的奶茶。', vietnamese: 'Tôi thích trà sữa nhiều trân châu.' }, ['tra-sua']),
    word(4, '奶茶', '奶茶', 'nǎichá', ['N'], 'trà sữa', 'milk tea',
      { traditional: '這家的奶茶很香。', simplified: '这家的奶茶很香。', vietnamese: 'Trà sữa của quán này rất thơm.' }, ['tra-sua']),
    word(5, '甜度', '甜度', 'tiándù', ['N'], 'độ ngọt', 'sweetness level',
      { traditional: '你的甜度要多少？', simplified: '你的甜度要多少？', vietnamese: 'Bạn muốn độ ngọt bao nhiêu?' }, ['tra-sua']),
    word(6, '半糖', '半糖', 'bàntáng', ['N'], 'nửa đường (50%)', 'half sugar',
      { traditional: '我平常喝半糖。', simplified: '我平常喝半糖。', vietnamese: 'Tôi thường uống nửa đường.' }, ['tra-sua']),
    word(7, '無糖', '无糖', 'wútáng', ['N'], 'không đường', 'no sugar',
      { traditional: '我想喝無糖的綠茶。', simplified: '我想喝无糖的绿茶。', vietnamese: 'Tôi muốn uống trà xanh không đường.' }, ['tra-sua']),
    word(8, '冰塊', '冰块', 'bīngkuài', ['N'], 'đá viên', 'ice cubes',
      { traditional: '冰塊太多了，我不喜歡。', simplified: '冰块太多了，我不喜欢。', vietnamese: 'Nhiều đá quá, tôi không thích.' }, ['tra-sua']),
    word(9, '去冰', '去冰', 'qùbīng', ['V-sep'], 'không đá', 'no ice',
      { traditional: '冬天我都點去冰。', simplified: '冬天我都点去冰。', vietnamese: 'Mùa đông tôi toàn gọi không đá.' }, ['tra-sua']),
    word(10, '少冰', '少冰', 'shǎobīng', ['V-sep'], 'ít đá', 'less ice',
      { traditional: '請幫我少冰。', simplified: '请帮我少冰。', vietnamese: 'Làm giúp tôi ít đá nhé.' }, ['tra-sua']),
    word(11, '加料', '加料', 'jiāliào', ['V-sep'], 'thêm topping', 'to add toppings',
      { traditional: '加料要多加十元。', simplified: '加料要多加十元。', vietnamese: 'Thêm topping thì phải trả thêm 10 đồng.' }, ['tra-sua']),
    word(12, '招牌', '招牌', 'zhāopái', ['N'], 'món đặc trưng của quán', 'signature item',
      { traditional: '這家店的招牌是什麼？', simplified: '这家店的招牌是什么？', vietnamese: 'Món đặc trưng của quán này là gì?' }, ['tra-sua']),
    word(13, '新品', '新品', 'xīnpǐn', ['N'], 'món mới', 'new product',
      { traditional: '這個月有三個新品。', simplified: '这个月有三个新品。', vietnamese: 'Tháng này có ba món mới.' }, ['tra-sua']),
    word(14, '半價', '半价', 'bànjià', ['N'], 'nửa giá', 'half price',
      { traditional: '第二杯半價，我們一起買吧。', simplified: '第二杯半价，我们一起买吧。', vietnamese: 'Ly thứ hai nửa giá, mình mua chung đi.' }, ['tra-sua']),
    word(15, '集點', '集点', 'jídiǎn', ['V-sep'], 'tích điểm', 'to collect loyalty points',
      { traditional: '我想用手機集點。', simplified: '我想用手机集点。', vietnamese: 'Tôi muốn tích điểm bằng điện thoại.' }, ['tra-sua']),
    word(16, '外送', '外送', 'wàisòng', ['V'], 'giao hàng tận nơi', 'delivery',
      { traditional: '下雨天我常常叫外送。', simplified: '下雨天我常常叫外送。', vietnamese: 'Ngày mưa tôi thường gọi giao hàng.' }, ['tra-sua']),
    word(17, '重做', '重做', 'chóngzuò', ['V'], 'làm lại', 'to remake',
      { traditional: '這杯做錯了，請重做。', simplified: '这杯做错了，请重做。', vietnamese: 'Ly này làm sai rồi, xin làm lại.' }, ['tra-sua']),
    word(18, '吸管', '吸管', 'xīguǎn', ['N'], 'ống hút', 'straw',
      { traditional: '珍珠奶茶要用粗吸管。', simplified: '珍珠奶茶要用粗吸管。', vietnamese: 'Trà sữa trân châu phải dùng ống hút to.' }, ['tra-sua']),
    word(19, '掃碼付款', '扫码付款', 'sǎomǎ fùkuǎn', ['V'], 'quét mã thanh toán', 'to pay by scanning a QR code',
      { traditional: '很多店都可以掃碼付款。', simplified: '很多店都可以扫码付款。', vietnamese: 'Nhiều quán có thể quét mã để thanh toán.' }, ['tra-sua']),
    word(20, '發票', '发票', 'fāpiào', ['N'], 'hóa đơn (thống nhất)', 'receipt; uniform invoice',
      { traditional: '請問要發票嗎？', simplified: '请问要发票吗？', vietnamese: 'Bạn có lấy hóa đơn không?' }, ['tra-sua'])
  ],

  grammar,

  workbookExercises: [
    mc(1, '「少冰」是什麼意思？', ['Ít đá', 'Không đá', 'Nhiều đá'], 'a', '少冰 là ít đá; 去冰 mới là không đá.'),
    mc(2, 'Bạn không muốn đường, nên nói:', ['全糖', '半糖', '無糖'], 'c', '無糖 là không đường; 全糖 là ngọt hoàn toàn, 半糖 là 50%.'),
    mc(3, 'Nhân viên hỏi「要加料嗎？」, bạn muốn thêm trân châu, đáp:', ['不用加料', '加珍珠，謝謝', '少冰'], 'b', '加珍珠，謝謝 trả lời đúng ý thêm topping; 不用加料 là từ chối.'),
    mc(4, 'Muốn biết món bán chạy nhất của quán, bạn hỏi:', ['你們的招牌是什麼？', '可以外送嗎？', '要發票嗎？'], 'a', '招牌 là món đặc trưng của quán.'),
    mc(5, '「第二杯半價」nghĩa là gì?', ['Ly thứ hai miễn phí', 'Ly thứ hai chỉ còn nửa giá', 'Cả hai ly giảm nửa giá'], 'b', '第二杯半價 là chỉ ly thứ hai được giảm một nửa.'),
    mc(6, 'Đồ uống làm sai, bạn có thể nói:', ['請幫我重做一杯。', '請給我發票。', '我要外送。'], 'a', '重做 là làm lại; 請幫我重做 là cách nhờ lịch sự.'),
    mc(7, 'Bạn muốn hỏi có quét mã thanh toán được không:', ['我要外帶。', '我要集點。', '可以掃碼付款嗎？'], 'c', '掃碼付款 là thanh toán bằng quét mã QR.'),
    mc(8, '「集點」nghĩa là gì?', ['Giảm giá', 'Tích điểm', 'Giao hàng'], 'b', '集點 là tích điểm; 外送 mới là giao hàng.'),
    {
      id: `${L}-WB-dc-1`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Hoàn thành câu trả lời: gọi một ly trà sữa, kèm độ ngọt và lượng đá.',
      turns: [
        { speaker: 'A', text: '歡迎光臨！請問要喝什麼？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G1`,
      sampleAnswer: '我要一杯珍珠奶茶，半糖少冰。'
    },
    {
      id: `${L}-WB-dc-2`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Hoàn thành câu trả lời: bạn gọi trà xanh nhưng nhận nhầm hồng trà, hãy nói nhẹ nhàng.',
      turns: [
        { speaker: 'A', text: '您好，這是你的紅茶。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G3`,
      sampleAnswer: '不好意思，我點的是綠茶，不是紅茶。'
    }
  ]
}
