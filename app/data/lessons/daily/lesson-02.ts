import type { Lesson } from '../../../../types/lesson'
import type { GrammarPoint } from '../../../../types/grammar'
import { dailyHelpers } from './helpers'

const L = 'DL-L2'
const { line, word, ex, mc } = dailyHelpers(L)

const grammar: GrammarPoint[] = [
  {
    id: `${L}-G1`,
    lessonId: L,
    order: 1,
    pattern: '請問……在哪一區？',
    functionVi: 'Hỏi nhân viên một món đồ nằm ở khu nào, kệ nào trong siêu thị.',
    examples: [
      {
        traditional: '請問牛奶在哪一區？',
        simplified: '请问牛奶在哪一区？',
        pinyin: 'Qǐngwèn niúnǎi zài nǎ yì qū?',
        english: 'Excuse me, which section is the milk in?',
        vietnamese: 'Cho hỏi sữa ở khu nào ạ?'
      },
      {
        traditional: '請問泡麵在哪一個走道？',
        simplified: '请问泡面在哪一个走道？',
        pinyin: 'Qǐngwèn pàomiàn zài nǎ yí gè zǒudào?',
        english: 'Excuse me, which aisle are the instant noodles in?',
        vietnamese: 'Cho hỏi mì gói ở lối đi nào ạ?'
      },
      {
        traditional: '不好意思，請問衛生紙在哪裡？',
        simplified: '不好意思，请问卫生纸在哪里？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn wèishēngzhǐ zài nǎlǐ?',
        english: 'Sorry, where is the toilet paper?',
        vietnamese: 'Xin lỗi, cho hỏi giấy vệ sinh ở đâu ạ?'
      }
    ],
    usageNotesVi: 'Mở đầu bằng 不好意思 hoặc 請問 cho lịch sự. Có thể thay 哪一區 bằng 哪裡 hoặc 哪個走道. Nhân viên thường đáp: 在第幾走道 / 在……旁邊 / 在最後面的架子上.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G1`, 1, 'Điền vào chỗ trống để hỏi vị trí của sữa chua.', '請問優格___？', ['在哪一區', '在哪裡', '在哪個走道']),
      ex(`${L}-G1`, 2, 'Điền vào chỗ trống để hỏi vị trí của nước tương.', '不好意思，請問醬油在___？', ['哪一區', '哪裡', '哪個走道'])
    ]
  },
  {
    id: `${L}-G2`,
    lessonId: L,
    order: 2,
    pattern: '……有沒有特價／買一送一？',
    functionVi: 'Hỏi một món hàng có đang khuyến mãi (giảm giá, mua một tặng một) hay không.',
    examples: [
      {
        traditional: '請問這個餅乾有沒有特價？',
        simplified: '请问这个饼干有没有特价？',
        pinyin: 'Qǐngwèn zhège bǐnggān yǒu méiyǒu tèjià?',
        english: 'Excuse me, is this cookie on sale?',
        vietnamese: 'Cho hỏi bánh quy này có đang giảm giá không ạ?'
      },
      {
        traditional: '這款洗髮精現在有買一送一嗎？',
        simplified: '这款洗发精现在有买一送一吗？',
        pinyin: 'Zhè kuǎn xǐfàjīng xiànzài yǒu mǎi yī sòng yī ma?',
        english: 'Is there a buy-one-get-one-free deal on this shampoo now?',
        vietnamese: 'Dầu gội này hiện có mua một tặng một không ạ?'
      }
    ],
    usageNotesVi: 'Có thể dùng "有沒有……？" hoặc "有……嗎？" đều tự nhiên. Khi giá được giảm theo phần trăm, người Đài nói 打九折 (giảm 10%), 打八折 (giảm 20%): số càng nhỏ càng rẻ.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G2`, 1, 'Điền vào chỗ trống để hỏi món này có khuyến mãi không.', '請問這瓶果汁有___特價？', ['沒有']),
      ex(`${L}-G2`, 2, 'Điền vào chỗ trống để hỏi có mua một tặng một không.', '這包衛生紙現在有買一送一___？', ['嗎'])
    ]
  },
  {
    id: `${L}-G3`,
    lessonId: L,
    order: 3,
    pattern: '可以……嗎？',
    functionVi: 'Xin phép hoặc hỏi xem mình có thể làm một việc gì đó không, ví dụ khi thanh toán.',
    examples: [
      {
        traditional: '可以刷卡嗎？',
        simplified: '可以刷卡吗？',
        pinyin: 'Kěyǐ shuākǎ ma?',
        english: 'Can I pay by card?',
        vietnamese: 'Tôi quẹt thẻ được không ạ?'
      },
      {
        traditional: '可以用自助結帳嗎？',
        simplified: '可以用自助结账吗？',
        pinyin: 'Kěyǐ yòng zìzhù jiézhàng ma?',
        english: 'Can I use the self-checkout?',
        vietnamese: 'Tôi dùng máy tự thanh toán được không ạ?'
      },
      {
        traditional: '可以幫我存載具嗎？',
        simplified: '可以帮我存载具吗？',
        pinyin: 'Kěyǐ bāng wǒ cún zàijù ma?',
        english: 'Could you save the receipt to my carrier for me?',
        vietnamese: 'Bạn lưu hóa đơn vào mã điện thoại giúp tôi được không?'
      }
    ],
    usageNotesVi: 'Thêm 請問 phía trước nghe lịch sự hơn. Câu trả lời thường là 可以 / 可以喔 hoặc 不好意思，不行 / 只能……. Ở Đài Loan, một số cửa hàng chỉ nhận tiền mặt hoặc có mức tối thiểu khi quẹt thẻ.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G3`, 1, 'Điền vào chỗ trống để hỏi có trả bằng tiền mặt được không.', '可以___嗎？', ['付現金', '用現金']),
      ex(`${L}-G3`, 2, 'Điền vào chỗ trống để hỏi có quẹt thẻ được không.', '可以___嗎？', ['刷卡'])
    ]
  },
  {
    id: `${L}-G4`,
    lessonId: L,
    order: 4,
    pattern: '不用……，我有帶……',
    functionVi: 'Từ chối lịch sự một thứ nhân viên đề nghị (túi nilon, ống hút...) và nói lý do mình đã có sẵn.',
    examples: [
      {
        traditional: '不用塑膠袋，我有帶環保袋。',
        simplified: '不用塑胶袋，我有带环保袋。',
        pinyin: 'Bù yòng sùjiāodài, wǒ yǒu dài huánbǎodài.',
        english: "No plastic bag needed, I brought my own bag.",
        vietnamese: 'Không cần túi nilon, tôi có mang túi vải rồi.'
      },
      {
        traditional: '不用收據，我有載具。',
        simplified: '不用收据，我有载具。',
        pinyin: 'Bù yòng shōujù, wǒ yǒu zàijù.',
        english: "I don't need a receipt, I have a carrier.",
        vietnamese: 'Không cần phiếu in đâu, tôi có mã điện thoại rồi.'
      }
    ],
    usageNotesVi: 'Có thể rút gọn thành 不用了，謝謝。 Khi muốn nhận thì nói 要，謝謝 hoặc 麻煩給我一個袋子. Ở Đài Loan túi nilon thường tính tiền nên nhiều người tự mang túi vải.',
    relatedPatterns: [],
    exercises: [
      ex(`${L}-G4`, 1, 'Điền vào chỗ trống để từ chối túi nilon.', '不用塑膠袋，我___環保袋。', ['有帶', '自己帶了']),
      ex(`${L}-G4`, 2, 'Điền vào chỗ trống để từ chối ống hút.', '___吸管，謝謝。', ['不用', '我不用'])
    ]
  }
]

export const lessonDL2: Lesson = {
  id: L,
  book: 'DL',
  number: 2,
  titleTraditional: '逛超市',
  titleSimplified: '逛超市',
  titlePinyin: 'Guàng chāoshì',
  titleVi: 'Đi siêu thị',
  status: 'available',

  dialogues: [
    [
      line('', '場景：客人在超市裡找洗髮精和衛生紙，向店員問路。', '场景：客人在超市里找洗发精和卫生纸，向店员问路。', '', 'Bối cảnh: khách đang tìm dầu gội và giấy vệ sinh trong siêu thị, hỏi nhân viên chỉ đường.'),
      line('客人', '不好意思，請問洗髮精在哪一區？', '不好意思，请问洗发精在哪一区？', 'Bù hǎoyìsi, qǐngwèn xǐfàjīng zài nǎ yì qū?', 'Xin lỗi, cho hỏi dầu gội ở khu nào ạ?'),
      line('店員', '在第五走道，沐浴乳的旁邊。', '在第五走道，沐浴乳的旁边。', 'Zài dì wǔ zǒudào, mùyùrǔ de pángbiān.', 'Ở lối đi số 5, bên cạnh sữa tắm.'),
      line('客人', '那衛生紙呢？我剛才找了一圈，都沒看到。', '那卫生纸呢？我刚才找了一圈，都没看到。', 'Nà wèishēngzhǐ ne? Wǒ gāngcái zhǎo le yì quān, dōu méi kàndào.', 'Thế còn giấy vệ sinh? Nãy giờ tôi tìm một vòng mà không thấy.'),
      line('店員', '衛生紙在最後面的架子上。不過這個牌子賣完了。', '卫生纸在最后面的架子上。不过这个牌子卖完了。', 'Wèishēngzhǐ zài zuì hòumiàn de jiàzi shàng. Bùguò zhège páizi mài wán le.', 'Giấy vệ sinh ở kệ cuối cùng. Nhưng nhãn hiệu này bán hết rồi.'),
      line('客人', '賣完了啊？那還會再補貨嗎？', '卖完了啊？那还会再补货吗？', 'Mài wán le a? Nà hái huì zài bǔhuò ma?', 'Hết hàng rồi sao? Vậy có nhập thêm nữa không?'),
      line('店員', '下午會補貨。你也可以先看看別的牌子。', '下午会补货。你也可以先看看别的牌子。', 'Xiàwǔ huì bǔhuò. Nǐ yě kěyǐ xiān kànkan bié de páizi.', 'Chiều sẽ nhập hàng. Bạn cũng có thể xem thử nhãn khác trước.'),
      line('客人', '好，謝謝你。', '好，谢谢你。', 'Hǎo, xièxie nǐ.', 'Vâng, cảm ơn bạn.'),
      line('店員', '不客氣。', '不客气。', 'Bù kèqi.', 'Không có gì.')
    ],
    [
      line('', '場景：客人在特價區問牛奶的優惠和保存期限。', '场景：客人在特价区问牛奶的优惠和保存期限。', '', 'Bối cảnh: khách ở khu khuyến mãi, hỏi về ưu đãi và hạn sử dụng của sữa.'),
      line('客人', '請問這個牛奶現在有特價嗎？', '请问这个牛奶现在有特价吗？', 'Qǐngwèn zhège niúnǎi xiànzài yǒu tèjià ma?', 'Cho hỏi sữa này hiện có giảm giá không ạ?'),
      line('店員', '有，這一款買一送一，只到這個週末。', '有，这一款买一送一，只到这个周末。', 'Yǒu, zhè yì kuǎn mǎi yī sòng yī, zhǐ dào zhège zhōumò.', 'Có, loại này mua một tặng một, chỉ đến cuối tuần này thôi.'),
      line('客人', '那保存期限到什麼時候？', '那保存期限到什么时候？', 'Nà bǎocún qíxiàn dào shénme shíhou?', 'Vậy hạn sử dụng đến khi nào?'),
      line('店員', '到下個月十五號，很新鮮。', '到下个月十五号，很新鲜。', 'Dào xià ge yuè shíwǔ hào, hěn xīnxiān.', 'Đến ngày 15 tháng sau, rất tươi.'),
      line('客人', '如果我有會員卡，會比較便宜嗎？', '如果我有会员卡，会比较便宜吗？', 'Rúguǒ wǒ yǒu huìyuánkǎ, huì bǐjiào piányi ma?', 'Nếu tôi có thẻ thành viên thì có rẻ hơn không?'),
      line('店員', '會，會員可以再打九折。', '会，会员可以再打九折。', 'Huì, huìyuán kěyǐ zài dǎ jiǔ zhé.', 'Có, thành viên được giảm thêm 10%.'),
      line('客人', '太好了，那我拿兩瓶。', '太好了，那我拿两瓶。', 'Tài hǎo le, nà wǒ ná liǎng píng.', 'Tuyệt quá, vậy tôi lấy hai chai.'),
      line('店員', '好的，結帳的時候記得出示會員卡喔。', '好的，结账的时候记得出示会员卡喔。', 'Hǎo de, jiézhàng de shíhou jìde chūshì huìyuánkǎ o.', 'Vâng, lúc tính tiền nhớ đưa thẻ thành viên nhé.')
    ],
    [
      line('', '場景：客人在櫃檯結帳，選擇付款方式和處理發票。', '场景：客人在柜台结账，选择付款方式和处理发票。', '', 'Bối cảnh: khách thanh toán ở quầy, chọn cách trả tiền và xử lý hóa đơn.'),
      line('收銀員', '您好，需要塑膠袋嗎？一個一塊錢。', '您好，需要塑胶袋吗？一个一块钱。', 'Nín hǎo, xūyào sùjiāodài ma? Yī gè yī kuài qián.', 'Chào bạn, bạn cần túi nilon không? Một cái một đồng.'),
      line('客人', '不用，我有帶環保袋。', '不用，我有带环保袋。', 'Bù yòng, wǒ yǒu dài huánbǎodài.', 'Không cần, tôi có mang túi vải.'),
      line('收銀員', '好的，一共四百二十元。你要刷卡還是付現金？', '好的，一共四百二十元。你要刷卡还是付现金？', 'Hǎo de, yīgòng sìbǎi èrshí yuán. Nǐ yào shuākǎ háishi fù xiànjīn?', 'Vâng, tổng cộng 420 đồng. Bạn quẹt thẻ hay trả tiền mặt?'),
      line('客人', '刷卡，可以嗎？', '刷卡，可以吗？', 'Shuākǎ, kěyǐ ma?', 'Quẹt thẻ, được không ạ?'),
      line('收銀員', '可以。發票要存載具嗎？', '可以。发票要存载具吗？', 'Kěyǐ. Fāpiào yào cún zàijù ma?', 'Được. Hóa đơn có cần lưu vào mã điện thoại không?'),
      line('客人', '要，我的載具是手機條碼。', '要，我的载具是手机条码。', 'Yào, wǒ de zàijù shì shǒujī tiáomǎ.', 'Có, mã lưu hóa đơn của tôi là mã vạch trên điện thoại.'),
      line('收銀員', '好，已經幫你存好了。請在這裡簽名。', '好，已经帮你存好了。请在这里签名。', 'Hǎo, yǐjīng bāng nǐ cún hǎo le. Qǐng zài zhèlǐ qiānmíng.', 'Vâng, đã lưu giúp bạn rồi. Xin ký tên ở đây.'),
      line('客人', '好了。謝謝。', '好了。谢谢。', 'Hǎo le. Xièxie.', 'Xong rồi. Cảm ơn.')
    ]
  ],

  phrases: [
    { phraseTraditional: '不好意思，請問……在哪一區？', phraseSimplified: '不好意思，请问……在哪一区？', pinyin: 'Bù hǎoyìsi, qǐngwèn ... zài nǎ yì qū?', meaningVi: 'Xin lỗi, cho hỏi ... ở khu nào ạ?' },
    { phraseTraditional: '這個賣完了。', phraseSimplified: '这个卖完了。', pinyin: 'Zhège mài wán le.', meaningVi: 'Món này bán hết rồi.' },
    { phraseTraditional: '還會再補貨嗎？', phraseSimplified: '还会再补货吗？', pinyin: 'Hái huì zài bǔhuò ma?', meaningVi: 'Có nhập thêm hàng nữa không?' },
    { phraseTraditional: '請問有沒有特價？', phraseSimplified: '请问有没有特价？', pinyin: 'Qǐngwèn yǒu méiyǒu tèjià?', meaningVi: 'Cho hỏi có khuyến mãi không?' },
    { phraseTraditional: '買一送一', phraseSimplified: '买一送一', pinyin: 'mǎi yī sòng yī', meaningVi: 'Mua một tặng một.' },
    { phraseTraditional: '保存期限到什麼時候？', phraseSimplified: '保存期限到什么时候？', pinyin: 'Bǎocún qíxiàn dào shénme shíhou?', meaningVi: 'Hạn sử dụng đến khi nào?' },
    { phraseTraditional: '我有會員卡。', phraseSimplified: '我有会员卡。', pinyin: 'Wǒ yǒu huìyuánkǎ.', meaningVi: 'Tôi có thẻ thành viên.' },
    { phraseTraditional: '不用塑膠袋，謝謝。', phraseSimplified: '不用塑胶袋，谢谢。', pinyin: 'Bù yòng sùjiāodài, xièxie.', meaningVi: 'Không cần túi nilon, cảm ơn.' },
    { phraseTraditional: '發票存載具。', phraseSimplified: '发票存载具。', pinyin: 'Fāpiào cún zàijù.', meaningVi: 'Lưu hóa đơn vào mã điện thoại.' },
    { phraseTraditional: '可以刷卡嗎？', phraseSimplified: '可以刷卡吗？', pinyin: 'Kěyǐ shuākǎ ma?', meaningVi: 'Quẹt thẻ được không ạ?' }
  ],

  vocab: [
    word(1, '走道', '走道', 'zǒudào', ['N'], 'lối đi (giữa các kệ)', 'aisle', { traditional: '洗髮精在第三走道。', simplified: '洗发精在第三走道。', vietnamese: 'Dầu gội ở lối đi số 3.' }, ['sieu-thi']),
    word(2, '架子', '架子', 'jiàzi', ['N'], 'cái kệ, giá để hàng', 'shelf', { traditional: '餅乾在最上面的架子上。', simplified: '饼干在最上面的架子上。', vietnamese: 'Bánh quy ở trên kệ cao nhất.' }, ['sieu-thi']),
    word(3, '賣完', '卖完', 'mài wán', ['V'], 'bán hết, hết hàng', 'to be sold out', { traditional: '這種麵包早上就賣完了。', simplified: '这种面包早上就卖完了。', vietnamese: 'Loại bánh mì này buổi sáng đã bán hết.' }, ['sieu-thi']),
    word(4, '補貨', '补货', 'bǔhuò', ['V-sep'], 'nhập thêm hàng, bổ sung hàng', 'to restock', { traditional: '店員正在幫牛奶補貨。', simplified: '店员正在帮牛奶补货。', vietnamese: 'Nhân viên đang bổ sung sữa lên kệ.' }, ['sieu-thi']),
    word(5, '特價', '特价', 'tèjià', ['N'], 'giá đặc biệt, khuyến mãi', 'special price, on sale', { traditional: '今天蘋果特價，很便宜。', simplified: '今天苹果特价，很便宜。', vietnamese: 'Hôm nay táo giảm giá, rất rẻ.' }, ['sieu-thi']),
    word(6, '買一送一', '买一送一', 'mǎi yī sòng yī', ['Other'], 'mua một tặng một', 'buy one get one free', { traditional: '這個週末飲料買一送一。', simplified: '这个周末饮料买一送一。', vietnamese: 'Cuối tuần này nước uống mua một tặng một.' }, ['sieu-thi']),
    word(7, '會員卡', '会员卡', 'huìyuánkǎ', ['N'], 'thẻ thành viên', 'membership card', { traditional: '我忘了帶會員卡。', simplified: '我忘了带会员卡。', vietnamese: 'Tôi quên mang thẻ thành viên.' }, ['sieu-thi']),
    word(8, '打折', '打折', 'dǎ zhé', ['V-sep'], 'giảm giá', 'to give a discount', { traditional: '這家店週年慶全部打折。', simplified: '这家店周年庆全部打折。', vietnamese: 'Cửa hàng này giảm giá toàn bộ vào dịp kỷ niệm.' }, ['sieu-thi']),
    word(9, '保存期限', '保存期限', 'bǎocún qíxiàn', ['N'], 'hạn sử dụng', 'shelf life, expiry date', { traditional: '買牛奶以前要先看保存期限。', simplified: '买牛奶以前要先看保存期限。', vietnamese: 'Trước khi mua sữa phải xem hạn sử dụng.' }, ['sieu-thi']),
    word(10, '新鮮', '新鲜', 'xīnxiān', ['Vs'], 'tươi', 'fresh', { traditional: '這些蔬菜很新鮮。', simplified: '这些蔬菜很新鲜。', vietnamese: 'Những loại rau này rất tươi.' }, ['sieu-thi']),
    word(11, '便宜', '便宜', 'piányi', ['Vs'], 'rẻ', 'cheap', { traditional: '這家超市的水果比較便宜。', simplified: '这家超市的水果比较便宜。', vietnamese: 'Trái cây ở siêu thị này tương đối rẻ.' }, ['sieu-thi']),
    word(12, '推車', '推车', 'tuīchē', ['N'], 'xe đẩy hàng', 'shopping cart', { traditional: '我去拿推車，你在這裡等我。', simplified: '我去拿推车，你在这里等我。', vietnamese: 'Tôi đi lấy xe đẩy, bạn chờ tôi ở đây.' }, ['sieu-thi']),
    word(13, '結帳', '结账', 'jiézhàng', ['V-sep'], 'thanh toán, tính tiền', 'to check out, to pay', { traditional: '我們去櫃檯結帳吧。', simplified: '我们去柜台结账吧。', vietnamese: 'Chúng ta ra quầy thanh toán thôi.' }, ['sieu-thi']),
    word(14, '自助結帳', '自助结账', 'zìzhù jiézhàng', ['Other'], 'tự thanh toán (máy tự động)', 'self-checkout', { traditional: '人很多的時候，我常用自助結帳。', simplified: '人很多的时候，我常用自助结账。', vietnamese: 'Khi đông người, tôi thường dùng máy tự thanh toán.' }, ['sieu-thi']),
    word(15, '塑膠袋', '塑胶袋', 'sùjiāodài', ['N'], 'túi nilon', 'plastic bag', { traditional: '超市的塑膠袋要另外收錢。', simplified: '超市的塑胶袋要另外收钱。', vietnamese: 'Túi nilon ở siêu thị phải trả tiền riêng.' }, ['sieu-thi']),
    word(16, '環保袋', '环保袋', 'huánbǎodài', ['N'], 'túi vải thân thiện môi trường', 'reusable bag', { traditional: '我每次買東西都帶環保袋。', simplified: '我每次买东西都带环保袋。', vietnamese: 'Lần nào đi mua đồ tôi cũng mang túi vải.' }, ['sieu-thi']),
    word(17, '發票', '发票', 'fāpiào', ['N'], 'hóa đơn', 'receipt, uniform invoice', { traditional: '請收好你的發票。', simplified: '请收好你的发票。', vietnamese: 'Xin hãy giữ kỹ hóa đơn của bạn.' }, ['sieu-thi']),
    word(18, '載具', '载具', 'zàijù', ['N'], 'mã lưu hóa đơn điện tử (mã vạch điện thoại)', 'e-invoice carrier', { traditional: '我把發票存在手機載具裡。', simplified: '我把发票存在手机载具里。', vietnamese: 'Tôi lưu hóa đơn vào mã trên điện thoại.' }, ['sieu-thi']),
    word(19, '刷卡', '刷卡', 'shuākǎ', ['V-sep'], 'quẹt thẻ', 'to pay by card', { traditional: '這家店可以刷卡。', simplified: '这家店可以刷卡。', vietnamese: 'Cửa hàng này quẹt thẻ được.' }, ['sieu-thi']),
    word(20, '現金', '现金', 'xiànjīn', ['N'], 'tiền mặt', 'cash', { traditional: '我身上沒有現金。', simplified: '我身上没有现金。', vietnamese: 'Trên người tôi không có tiền mặt.' }, ['sieu-thi'])
  ],

  grammar,

  workbookExercises: [
    mc(1, '店員說「這個牌子賣完了」，意思是什麼？', ['這個牌子很便宜', '這個牌子現在沒有貨了', '這個牌子很好吃'], 'b', '賣完了 = đã bán hết, không còn hàng.'),
    mc(2, '「這款牛奶買一送一」的意思是？', ['買一瓶，再多拿一瓶', '買一瓶，送一塊錢', '買一個，送給朋友'], 'a', '買一送一 = mua một tặng một, nhận được hai món nhưng chỉ trả tiền một.'),
    mc(3, '你想知道食物可以放到什麼時候，要看哪裡？', ['發票', '會員卡', '保存期限'], 'c', 'Hạn sử dụng ghi ở 保存期限 (hoặc 有效期限) trên bao bì.'),
    mc(4, '店員問你「發票要存載具嗎？」，他想知道什麼？', ['要不要把發票存進手機條碼', '要不要買塑膠袋', '要不要刷卡'], 'a', '存載具 = lưu hóa đơn điện tử vào mã vạch điện thoại để tiện đối chiếu và dự thưởng.'),
    mc(5, '你不想買塑膠袋，可以怎麼說比較自然？', ['請給我十個塑膠袋。', '不用塑膠袋，我有帶環保袋。', '我要刷卡，謝謝。'], 'b', 'Từ chối túi nilon: 不用塑膠袋，我有帶環保袋.'),
    mc(6, '「會員可以再打九折」是什麼意思？', ['付原價的百分之九十', '要多付九塊錢', '只要付九塊錢'], 'a', '打九折 = trả 90% giá gốc, tức giảm 10%.'),
    mc(7, '你想自己用機器掃條碼、付錢，要說什麼？', ['我想補貨。', '我想買一送一。', '我想用自助結帳。'], 'c', '自助結帳 là máy tự thanh toán, khách tự quét và trả tiền.'),
    {
      id: `${L}-WB-dc-1`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Bạn đang tìm mì gói. Hãy hỏi nhân viên mì gói ở khu nào.',
      turns: [
        { speaker: 'A', text: '您好，需要幫忙嗎？', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G1`,
      sampleAnswer: '不好意思，請問泡麵在哪一區？'
    },
    {
      id: `${L}-WB-dc-2`,
      lessonId: L,
      section: 'dialogue',
      type: 'dialogue-completion',
      prompt: 'Thu ngân báo tổng tiền. Hãy hỏi xem bạn có quẹt thẻ được không.',
      turns: [
        { speaker: 'A', text: '您好，一共三百五十元。', isBlank: false },
        { speaker: 'B', text: '', isBlank: true }
      ],
      requiredPattern: `${L}-G3`,
      sampleAnswer: '可以刷卡嗎？'
    }
  ]
}
