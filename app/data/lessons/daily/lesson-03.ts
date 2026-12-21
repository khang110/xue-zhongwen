import type { Lesson } from '../../../../types/lesson'
import { dailyHelpers } from './helpers'

const L = 'DL-L3'
const { line, word, ex, mc } = dailyHelpers(L)

export const lessonDL3: Lesson = {
  id: L,
  book: 'DL',
  number: 3,
  titleTraditional: '在餐廳',
  titleSimplified: '在餐厅',
  titlePinyin: 'Zài cāntīng',
  titleVi: 'Ở quán ăn',
  status: 'available',

  dialogues: [
    [
      line('', '場景：王先生和朋友到餐廳吃飯，先訂了位。', '场景：王先生和朋友到餐厅吃饭，先订了位。', '', 'Bối cảnh: anh Vương cùng bạn đến quán ăn, đã đặt chỗ trước.'),
      line('店員', '歡迎光臨！請問幾位？', '欢迎光临！请问几位？', 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', 'Xin chào quý khách! Cho hỏi mấy người ạ?'),
      line('客人', '四位。我有訂位，姓王。', '四位。我有订位，姓王。', 'Sì wèi. Wǒ yǒu dìngwèi, xìng Wáng.', 'Bốn người. Tôi có đặt chỗ, họ Vương.'),
      line('店員', '好的，我找一下。王先生，六點，四位，對嗎？', '好的，我找一下。王先生，六点，四位，对吗？', 'Hǎo de, wǒ zhǎo yíxià. Wáng xiānshēng, liù diǎn, sì wèi, duì ma?', 'Vâng, để tôi tìm. Anh Vương, sáu giờ, bốn người, đúng không ạ?'),
      line('客人', '對。可是我們早到了十分鐘，可以先進去嗎？', '对。可是我们早到了十分钟，可以先进去吗？', 'Duì. Kěshì wǒmen zǎo dào le shí fēnzhōng, kěyǐ xiān jìnqù ma?', 'Đúng. Nhưng chúng tôi đến sớm mười phút, vào trước được không?'),
      line('店員', '不好意思，位子還沒空出來，要請您稍等一下。', '不好意思，位子还没空出来，要请您稍等一下。', 'Bù hǎoyìsi, wèizi hái méi kòng chūlái, yào qǐng nín shāo děng yíxià.', 'Xin lỗi, bàn chưa trống, phiền anh chờ một chút.'),
      line('客人', '沒問題。大概要等多久？', '没问题。大概要等多久？', 'Méi wèntí. Dàgài yào děng duōjiǔ?', 'Không sao. Khoảng bao lâu thì được?'),
      line('店員', '大概五分鐘。位子好了，我會叫您。', '大概五分钟。位子好了，我会叫您。', 'Dàgài wǔ fēnzhōng. Wèizi hǎo le, wǒ huì jiào nín.', 'Khoảng năm phút. Khi bàn sẵn sàng tôi sẽ gọi anh.')
    ],
    [
      line('', '場景：大家坐好以後，開始點餐。有一位朋友吃素，另一位對花生過敏。', '场景：大家坐好以后，开始点餐。有一位朋友吃素，另一位对花生过敏。', '', 'Bối cảnh: mọi người ngồi xong thì gọi món. Một bạn ăn chay, một bạn dị ứng đậu phộng.'),
      line('店員', '這是菜單。請問要先點飲料嗎？', '这是菜单。请问要先点饮料吗？', 'Zhè shì càidān. Qǐngwèn yào xiān diǎn yǐnliào ma?', 'Đây là thực đơn. Quý khách muốn gọi đồ uống trước không?'),
      line('客人', '好，我們要四杯冰紅茶。請問有什麼推薦的嗎？', '好，我们要四杯冰红茶。请问有什么推荐的吗？', 'Hǎo, wǒmen yào sì bēi bīng hóngchá. Qǐngwèn yǒu shénme tuījiàn de ma?', 'Được, chúng tôi lấy bốn ly hồng trà đá. Có món nào bạn gợi ý không?'),
      line('店員', '我們的招牌菜是牛肉麵，也有很多人點三杯雞。', '我们的招牌菜是牛肉面，也有很多人点三杯鸡。', 'Wǒmen de zhāopáicài shì niúròumiàn, yě yǒu hěn duō rén diǎn sān bēi jī.', 'Món đặc trưng của quán là mì bò, cũng có nhiều người gọi gà tam bôi.'),
      line('客人', '好，那就來一份牛肉麵。請問可以不要辣嗎？', '好，那就来一份牛肉面。请问可以不要辣吗？', 'Hǎo, nà jiù lái yí fèn niúròumiàn. Qǐngwèn kěyǐ bú yào là ma?', 'Được, vậy cho một phần mì bò. Có thể không cay được không?'),
      line('店員', '可以，我請廚房做不辣的。', '可以，我请厨房做不辣的。', 'Kěyǐ, wǒ qǐng chúfáng zuò bú là de.', 'Được, tôi sẽ nhờ nhà bếp làm loại không cay.'),
      line('客人', '還有，我朋友吃素，他對花生過敏，這道菜有放花生嗎？', '还有，我朋友吃素，他对花生过敏，这道菜有放花生吗？', 'Háiyǒu, wǒ péngyou chīsù, tā duì huāshēng guòmǐn, zhè dào cài yǒu fàng huāshēng ma?', 'Còn nữa, bạn tôi ăn chay và dị ứng đậu phộng, món này có bỏ đậu phộng không?'),
      line('店員', '這道有，我幫他換成素食的炒青菜，沒有花生。', '这道有，我帮他换成素食的炒青菜，没有花生。', 'Zhè dào yǒu, wǒ bāng tā huàn chéng sùshí de chǎo qīngcài, méiyǒu huāshēng.', 'Món này có, tôi đổi giúp bạn ấy sang rau xào chay, không có đậu phộng.')
    ],
    [
      line('', '場景：吃完飯，大家準備結帳，還有一些菜沒吃完。', '场景：吃完饭，大家准备结账，还有一些菜没吃完。', '', 'Bối cảnh: ăn xong, mọi người chuẩn bị thanh toán, còn thừa một ít món.'),
      line('客人', '不好意思，麻煩買單。', '不好意思，麻烦买单。', 'Bù hǎoyìsi, máfan mǎidān.', 'Xin lỗi, cho tôi thanh toán.'),
      line('店員', '好的，請問要一起結帳嗎？', '好的，请问要一起结账吗？', 'Hǎo de, qǐngwèn yào yìqǐ jiézhàng ma?', 'Vâng, quý khách thanh toán chung ạ?'),
      line('客人', '我們想分開付，可以嗎？', '我们想分开付，可以吗？', 'Wǒmen xiǎng fēnkāi fù, kěyǐ ma?', 'Chúng tôi muốn trả riêng, được không?'),
      line('店員', '可以。一共是一千二，要加一成服務費。', '可以。一共是一千二，要加一成服务费。', 'Kěyǐ. Yígòng shì yì qiān èr, yào jiā yì chéng fúwùfèi.', 'Được. Tổng cộng 1.200, cộng thêm 10% phí phục vụ.'),
      line('客人', '好。對了，這盤菜還剩很多，可以幫我打包嗎？', '好。对了，这盘菜还剩很多，可以帮我打包吗？', 'Hǎo. Duì le, zhè pán cài hái shèng hěn duō, kěyǐ bāng wǒ dǎbāo ma?', 'Được. À này, đĩa này còn thừa nhiều, đóng gói giúp tôi được không?'),
      line('店員', '沒問題，我幫您裝起來。請問發票要打統編嗎？', '没问题，我帮您装起来。请问发票要打统编吗？', 'Méi wèntí, wǒ bāng nín zhuāng qǐlái. Qǐngwèn fāpiào yào dǎ tǒngbiān ma?', 'Không sao, tôi gói lại giúp. Hóa đơn có cần ghi mã số thuế không ạ?'),
      line('客人', '不用，謝謝。', '不用，谢谢。', 'Búyòng, xièxie.', 'Không cần, cảm ơn.')
    ]
  ],

  phrases: [
    { phraseTraditional: '請問幾位？', phraseSimplified: '请问几位？', pinyin: 'Qǐngwèn jǐ wèi?', meaningVi: 'Cho hỏi mấy người ạ? (nhân viên hỏi khi đón khách)' },
    { phraseTraditional: '我有訂位', phraseSimplified: '我有订位', pinyin: 'Wǒ yǒu dìngwèi', meaningVi: 'Tôi có đặt chỗ rồi' },
    { phraseTraditional: '需要等位嗎？', phraseSimplified: '需要等位吗？', pinyin: 'Xūyào děngwèi ma?', meaningVi: 'Có cần chờ bàn không?' },
    { phraseTraditional: '有什麼推薦的嗎？', phraseSimplified: '有什么推荐的吗？', pinyin: 'Yǒu shénme tuījiàn de ma?', meaningVi: 'Có món nào bạn gợi ý không?' },
    { phraseTraditional: '可以不要辣嗎？', phraseSimplified: '可以不要辣吗？', pinyin: 'Kěyǐ bú yào là ma?', meaningVi: 'Có thể không cay được không?' },
    { phraseTraditional: '我吃素', phraseSimplified: '我吃素', pinyin: 'Wǒ chīsù', meaningVi: 'Tôi ăn chay' },
    { phraseTraditional: '我對花生過敏', phraseSimplified: '我对花生过敏', pinyin: 'Wǒ duì huāshēng guòmǐn', meaningVi: 'Tôi dị ứng đậu phộng' },
    { phraseTraditional: '我想加點一份…', phraseSimplified: '我想加点一份…', pinyin: 'Wǒ xiǎng jiādiǎn yí fèn…', meaningVi: 'Tôi muốn gọi thêm một phần…' },
    { phraseTraditional: '麻煩買單', phraseSimplified: '麻烦买单', pinyin: 'Máfan mǎidān', meaningVi: 'Phiền cho tôi thanh toán' },
    { phraseTraditional: '可以幫我打包嗎？', phraseSimplified: '可以帮我打包吗？', pinyin: 'Kěyǐ bāng wǒ dǎbāo ma?', meaningVi: 'Đóng gói giúp tôi được không?' }
  ],

  vocab: [
    word(1, '菜單', '菜单', 'càidān', ['N'], 'thực đơn', 'menu',
      { traditional: '請給我菜單。', simplified: '请给我菜单。', pinyin: 'Qǐng gěi wǒ càidān.', vietnamese: 'Cho tôi xin thực đơn.' }, ['quan-an']),
    word(2, '訂位', '订位', 'dìngwèi', ['V-sep'], 'đặt chỗ', 'to reserve a table',
      { traditional: '週末要先訂位。', simplified: '周末要先订位。', pinyin: 'Zhōumò yào xiān dìngwèi.', vietnamese: 'Cuối tuần phải đặt chỗ trước.' }, ['quan-an']),
    word(3, '候位', '候位', 'hòuwèi', ['V-sep'], 'chờ bàn', 'to wait for a table',
      { traditional: '現在要候位嗎？', simplified: '现在要候位吗？', pinyin: 'Xiànzài yào hòuwèi ma?', vietnamese: 'Bây giờ có phải chờ bàn không?' }, ['quan-an']),
    word(4, '位子', '位子', 'wèizi', ['N'], 'chỗ ngồi, bàn', 'seat; table',
      { traditional: '我們想坐靠窗的位子。', simplified: '我们想坐靠窗的位子。', pinyin: 'Wǒmen xiǎng zuò kào chuāng de wèizi.', vietnamese: 'Chúng tôi muốn ngồi chỗ cạnh cửa sổ.' }, ['quan-an']),
    word(5, '點餐', '点餐', 'diǎncān', ['V-sep'], 'gọi món', 'to order food',
      { traditional: '我們可以點餐了嗎？', simplified: '我们可以点餐了吗？', pinyin: 'Wǒmen kěyǐ diǎncān le ma?', vietnamese: 'Chúng tôi gọi món được chưa?' }, ['quan-an']),
    word(6, '推薦', '推荐', 'tuījiàn', ['V'], 'gợi ý, giới thiệu', 'to recommend',
      { traditional: '你可以推薦一道菜嗎？', simplified: '你可以推荐一道菜吗？', pinyin: 'Nǐ kěyǐ tuījiàn yí dào cài ma?', vietnamese: 'Bạn gợi ý giúp một món được không?' }, ['quan-an']),
    word(7, '招牌菜', '招牌菜', 'zhāopáicài', ['N'], 'món đặc trưng của quán', 'signature dish',
      { traditional: '這家店的招牌菜很有名。', simplified: '这家店的招牌菜很有名。', pinyin: 'Zhè jiā diàn de zhāopáicài hěn yǒumíng.', vietnamese: 'Món đặc trưng của quán này rất nổi tiếng.' }, ['quan-an']),
    word(8, '辣', '辣', 'là', ['Vs'], 'cay', 'spicy',
      { traditional: '這道菜太辣了。', simplified: '这道菜太辣了。', pinyin: 'Zhè dào cài tài là le.', vietnamese: 'Món này cay quá.' }, ['quan-an']),
    word(9, '素食', '素食', 'sùshí', ['N'], 'đồ ăn chay', 'vegetarian food',
      { traditional: '請問有素食嗎？', simplified: '请问有素食吗？', pinyin: 'Qǐngwèn yǒu sùshí ma?', vietnamese: 'Cho hỏi có đồ ăn chay không?' }, ['quan-an']),
    word(10, '過敏', '过敏', 'guòmǐn', ['Vi'], 'dị ứng', 'to be allergic',
      { traditional: '我對海鮮過敏。', simplified: '我对海鲜过敏。', pinyin: 'Wǒ duì hǎixiān guòmǐn.', vietnamese: 'Tôi dị ứng hải sản.' }, ['quan-an']),
    word(11, '加點', '加点', 'jiādiǎn', ['V'], 'gọi thêm', 'to order more',
      { traditional: '我想加點一碗湯。', simplified: '我想加点一碗汤。', pinyin: 'Wǒ xiǎng jiādiǎn yì wǎn tāng.', vietnamese: 'Tôi muốn gọi thêm một bát canh.' }, ['quan-an']),
    word(12, '內用', '内用', 'nèiyòng', ['V'], 'ăn tại quán', 'to dine in',
      { traditional: '請問內用還是外帶？', simplified: '请问内用还是外带？', pinyin: 'Qǐngwèn nèiyòng háishi wàidài?', vietnamese: 'Cho hỏi ăn tại quán hay mang đi?' }, ['quan-an']),
    word(13, '外帶', '外带', 'wàidài', ['V'], 'mang đi', 'takeout',
      { traditional: '我要外帶兩個便當。', simplified: '我要外带两个便当。', pinyin: 'Wǒ yào wàidài liǎng ge biàndāng.', vietnamese: 'Tôi muốn mang đi hai hộp cơm.' }, ['quan-an']),
    word(14, '買單', '买单', 'mǎidān', ['V-sep'], 'thanh toán (gọi tính tiền)', 'to ask for the bill / pay',
      { traditional: '不好意思，我要買單。', simplified: '不好意思，我要买单。', pinyin: 'Bù hǎoyìsi, wǒ yào mǎidān.', vietnamese: 'Xin lỗi, tôi muốn thanh toán.' }, ['quan-an']),
    word(15, '結帳', '结账', 'jiézhàng', ['V-sep'], 'tính tiền, thanh toán', 'to check out; to pay the bill',
      { traditional: '請到櫃檯結帳。', simplified: '请到柜台结账。', pinyin: 'Qǐng dào guìtái jiézhàng.', vietnamese: 'Mời ra quầy thanh toán.' }, ['quan-an']),
    word(16, '分開', '分开', 'fēnkāi', ['V'], 'tách ra, trả riêng', 'to separate',
      { traditional: '我們分開結帳。', simplified: '我们分开结账。', pinyin: 'Wǒmen fēnkāi jiézhàng.', vietnamese: 'Chúng tôi thanh toán riêng.' }, ['quan-an']),
    word(17, '打包', '打包', 'dǎbāo', ['V-sep'], 'gói mang về (đồ ăn thừa)', 'to pack leftovers to go',
      { traditional: '剩下的菜可以打包。', simplified: '剩下的菜可以打包。', pinyin: 'Shèngxià de cài kěyǐ dǎbāo.', vietnamese: 'Món còn thừa có thể gói mang về.' }, ['quan-an']),
    word(18, '剩', '剩', 'shèng', ['V'], 'còn thừa, còn lại', 'to be left over',
      { traditional: '還剩一點飯。', simplified: '还剩一点饭。', pinyin: 'Hái shèng yìdiǎn fàn.', vietnamese: 'Còn thừa một ít cơm.' }, ['quan-an']),
    word(19, '服務費', '服务费', 'fúwùfèi', ['N'], 'phí phục vụ', 'service charge',
      { traditional: '這裡要加一成服務費。', simplified: '这里要加一成服务费。', pinyin: 'Zhèlǐ yào jiā yì chéng fúwùfèi.', vietnamese: 'Ở đây cộng thêm 10% phí phục vụ.' }, ['quan-an']),
    word(20, '發票', '发票', 'fāpiào', ['N'], 'hóa đơn (đỏ/điện tử)', 'receipt; uniform invoice',
      { traditional: '請收好您的發票。', simplified: '请收好您的发票。', pinyin: 'Qǐng shōu hǎo nín de fāpiào.', vietnamese: 'Xin giữ kỹ hóa đơn của quý khách.' }, ['quan-an'])
  ],

  grammar: [
    {
      id: `${L}-G1`,
      lessonId: L,
      order: 1,
      pattern: '我想訂…位，可以嗎？／我有訂位',
      functionVi: 'Đặt chỗ trước hoặc báo với nhân viên rằng mình đã đặt chỗ khi đến quán.',
      examples: [
        { traditional: '我想訂明天晚上六點，四位，可以嗎？', simplified: '我想订明天晚上六点，四位，可以吗？', pinyin: 'Wǒ xiǎng dìng míngtiān wǎnshang liù diǎn, sì wèi, kěyǐ ma?', english: 'I would like to book a table for four tomorrow at six, is that OK?', vietnamese: 'Tôi muốn đặt bàn bốn người lúc sáu giờ tối mai, được không?' },
        { traditional: '我有訂位，姓陳。', simplified: '我有订位，姓陈。', pinyin: 'Wǒ yǒu dìngwèi, xìng Chén.', english: 'I have a reservation under Chen.', vietnamese: 'Tôi có đặt chỗ, họ Trần.' }
      ],
      usageNotesVi: 'Ở Đài Loan khi đặt chỗ thường nói số người + giờ + tên (họ). Nhân viên hay hỏi 「幾位」(mấy người) khi đón khách; trả lời gọn: 「兩位」「四位」. Nếu hết chỗ họ sẽ nói 「要候位」 (phải chờ).',
      relatedPatterns: [],
      exercises: [
        ex(`${L}-G1`, 1, 'Điền vào chỗ trống để đặt bàn.', '我想訂後天中午十二點，三___，可以嗎？', ['位']),
        ex(`${L}-G1`, 2, 'Điền vào chỗ trống để báo đã đặt chỗ.', '我有___，姓林。', ['訂位', '訂'])
      ]
    },
    {
      id: `${L}-G2`,
      lessonId: L,
      order: 2,
      pattern: '可以不要…嗎？／請不要放…',
      functionVi: 'Yêu cầu bỏ bớt một thứ khỏi món ăn (cay, hành, ngò, v.v.) theo khẩu vị hoặc sở thích.',
      examples: [
        { traditional: '可以不要辣嗎？', simplified: '可以不要辣吗？', pinyin: 'Kěyǐ bú yào là ma?', english: 'Can you make it not spicy?', vietnamese: 'Có thể không cay được không?' },
        { traditional: '請不要放香菜。', simplified: '请不要放香菜。', pinyin: 'Qǐng bú yào fàng xiāngcài.', english: 'Please do not put in cilantro.', vietnamese: 'Xin đừng bỏ ngò.' },
        { traditional: '麵可以不要加蔥嗎？', simplified: '面可以不要加葱吗？', pinyin: 'Miàn kěyǐ bú yào jiā cōng ma?', english: 'Can the noodles come without scallions?', vietnamese: 'Mì có thể không bỏ hành được không?' }
      ],
      usageNotesVi: 'Có thể nói gọn 「不要辣」「不要香菜」 khi gọi món. Thêm 「麻煩」 hoặc 「謝謝」 cho lịch sự. Muốn cay ít nói 「小辣」, vừa 「中辣」.',
      relatedPatterns: [],
      exercises: [
        ex(`${L}-G2`, 1, 'Điền vào chỗ trống: yêu cầu không cay.', '請問可以不要___嗎？', ['辣']),
        ex(`${L}-G2`, 2, 'Điền vào chỗ trống: xin đừng bỏ hành.', '請___放蔥，謝謝。', ['不要'])
      ]
    },
    {
      id: `${L}-G3`,
      lessonId: L,
      order: 3,
      pattern: '我對…過敏／我吃素',
      functionVi: 'Báo với quán về dị ứng thực phẩm hoặc chế độ ăn chay để được tư vấn món phù hợp.',
      examples: [
        { traditional: '我對蝦子過敏，請不要放蝦。', simplified: '我对虾子过敏，请不要放虾。', pinyin: 'Wǒ duì xiāzi guòmǐn, qǐng bú yào fàng xiā.', english: 'I am allergic to shrimp, please do not add shrimp.', vietnamese: 'Tôi dị ứng tôm, xin đừng bỏ tôm.' },
        { traditional: '我吃素，有素食的菜嗎？', simplified: '我吃素，有素食的菜吗？', pinyin: 'Wǒ chīsù, yǒu sùshí de cài ma?', english: 'I am vegetarian, do you have vegetarian dishes?', vietnamese: 'Tôi ăn chay, có món chay không?' }
      ],
      usageNotesVi: 'Trong cấu trúc 「對…過敏」 nhớ dùng 「對」. Ở Đài Loan nhiều người ăn chay cả trứng-sữa (蛋奶素) hoặc thuần chay (全素); có thể hỏi thêm 「有蛋奶嗎？」 hoặc 「有五辛嗎？」(có hành tỏi không).',
      relatedPatterns: [],
      exercises: [
        ex(`${L}-G3`, 1, 'Điền vào chỗ trống: dị ứng đậu phộng.', '我對花生___。', ['過敏']),
        ex(`${L}-G3`, 2, 'Điền vào chỗ trống: dị ứng sữa.', '我___牛奶過敏。', ['對'])
      ]
    },
    {
      id: `${L}-G4`,
      lessonId: L,
      order: 4,
      pattern: '可以幫我＋V＋嗎？／麻煩…',
      functionVi: 'Nhờ nhân viên làm giúp một việc: đóng gói, tính tiền riêng, thêm món, mang thêm chén đũa.',
      examples: [
        { traditional: '可以幫我打包嗎？', simplified: '可以帮我打包吗？', pinyin: 'Kěyǐ bāng wǒ dǎbāo ma?', english: 'Can you pack this up for me?', vietnamese: 'Đóng gói giúp tôi được không?' },
        { traditional: '麻煩幫我們分開結帳。', simplified: '麻烦帮我们分开结账。', pinyin: 'Máfan bāng wǒmen fēnkāi jiézhàng.', english: 'Could you please split the bill for us?', vietnamese: 'Phiền tính tiền riêng giúp chúng tôi.' },
        { traditional: '可以幫我加點一盤青菜嗎？', simplified: '可以帮我加点一盘青菜吗？', pinyin: 'Kěyǐ bāng wǒ jiādiǎn yì pán qīngcài ma?', english: 'Can you add a plate of greens for me?', vietnamese: 'Gọi thêm giúp tôi một đĩa rau được không?' }
      ],
      usageNotesVi: '「麻煩」 + hành động là cách nhờ lịch sự, ngắn gọn rất hay dùng ở Đài Loan (vd 「麻煩買單」). Thêm 「謝謝」 sau khi được giúp. Quán thường cộng 「服務費」 10% (加一成) nên có thể nghe 「加一」.',
      relatedPatterns: [],
      exercises: [
        ex(`${L}-G4`, 1, 'Điền vào chỗ trống: nhờ đóng gói.', '可以___我打包嗎？', ['幫']),
        ex(`${L}-G4`, 2, 'Điền vào chỗ trống: nhờ thanh toán.', '不好意思，___買單。', ['麻煩'])
      ]
    }
  ],

  workbookExercises: [
    mc(1, 'Nhân viên đón bạn ở cửa và hỏi: 「請問幾位？」 Bạn đi một mình, nên trả lời thế nào?',
      ['兩位', '一位', '三位'], 'b', '「幾位」 hỏi số người; đi một mình thì đáp 「一位」.'),
    mc(2, 'Bạn đã đặt bàn từ trước. Câu nào phù hợp để nói khi vào quán?',
      ['我有訂位，姓李。', '我想買單。', '我要打包。'], 'a', '「我有訂位」 nghĩa là tôi đã đặt chỗ; hai câu còn lại dùng khi thanh toán hoặc gói đồ mang về.'),
    mc(3, 'Bạn không ăn được cay. Cách nói tự nhiên khi gọi món là gì?',
      ['可以不要辣嗎？', '我要加點辣。', '我想打包。'], 'a', '「不要辣」 nghĩa là không cay; 「加點」 là gọi thêm.'),
    mc(4, 'Chọn từ đúng: 我___花生過敏。',
      ['跟', '對', '給'], 'b', 'Cấu trúc đúng là 「對 + thực phẩm + 過敏」.'),
    mc(5, 'Ăn xong còn thừa món, bạn muốn mang về. Nói câu nào?',
      ['可以幫我打包嗎？', '請問幾位？', '請給我菜單。'], 'a', '「打包」 là gói đồ ăn thừa mang về.'),
    mc(6, '「服務費」 ở nhiều quán Đài Loan thường là bao nhiêu?',
      ['5%', '10%（加一成）', '30%'], 'b', 'Quán có phục vụ thường cộng 「一成」, tức 10% (cũng hay nói 「加一」).'),
    mc(7, 'Bạn đi cùng bạn bè và muốn mỗi người trả phần của mình. Nói thế nào?',
      ['我們想分開付。', '我們想訂位。', '我們想外帶。'], 'a', '「分開付／分開結帳」 là trả riêng, tính tiền riêng.'),
    {
      id: `${L}-WB-dc-1`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Bạn đến quán ăn mà không đặt trước. Hãy trả lời nhân viên và hỏi xem có bàn không (dùng mẫu câu đặt chỗ/hỏi bàn).',
      turns: [
        { speaker: 'A', text: '歡迎光臨！請問幾位？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G1`,
      sampleAnswer: '三位。我們沒有訂位，請問有位子嗎？'
    },
    {
      id: `${L}-WB-dc-2`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Bạn dị ứng đậu phộng và không ăn cay. Hãy nói với nhân viên khi gọi món (dùng mẫu câu yêu cầu không bỏ/không cay).',
      turns: [
        { speaker: 'A', text: '請問要點什麼？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G2`,
      sampleAnswer: '我要一份牛肉麵，可以不要辣嗎？我對花生過敏，請不要放花生。'
    }
  ]
}
