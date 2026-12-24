// Fixed vocabulary: names, strict definitions, short labels. Nothing here is computed.

// the eight ways of attending; got, does, gives follow the notes on Taiji MBTI
export const RING = ['Se', 'Si', 'Ni', 'Ne', 'Te', 'Ti', 'Fe', 'Fi'];
export const FN = {
  Se: {zh: '外倾感觉', at: '注意落在外物和它的变化上', def: '跟住眼下可辨认的对象和变化，找出实际能处理的一步。', got: '可以直接检查的外物', does: '看清哪一项变了', gives: '能马上动手的选项'},
  Si: {zh: '内倾感觉', at: '注意落在自己的反应上', def: '看线索在自己身上唤起的具体情形，认出它和哪类旧经验相连。', got: '有指向的线索', does: '拿旧情形和眼下的条件对照', gives: '可以比较的经验'},
  Ni: {zh: '内倾直觉', at: '注意落在自己的反应上', def: '看许多线索在自己身上汇成的整体感受，是不是指向同一个走向。', got: '一组反应', does: '留住还说不全的方向，查哪些反应反复指向它', gives: '整体的方向'},
  Ne: {zh: '外倾直觉', at: '注意落在外物和它的变化上', def: '从外物的一条线索打开新的关联，让同一件事有几种看法。', got: '可以延伸的线索', does: '换个关系或解释', gives: '几个不同的候选'},
  Te: {zh: '外倾思考', at: '回头看对象在自己身上引起的反应', def: '把外界引起的反应，变成可以说明、可以核查的判断。', got: '变化引起的反应', does: '找出哪条条件引起它，换条件检验', gives: '能对照事实的判断'},
  Ti: {zh: '内倾思考', at: '注意围着手上的对象', def: '把正在讨论的对象稳住，找出它成立的定义、关系和条件。', got: '想弄清的对象', does: '划清边界，换例子检验', gives: '讲得通的区分'},
  Fe: {zh: '外倾情感', at: '回头看对象在自己身上引起的反应', def: '察觉互动在自己身上引起的反应，认出它的意义，再给出回应。', got: '一句话、一个表情引起的反应', does: '认出重点，请对方确认', gives: '能继续互动的回应'},
  Fi: {zh: '内倾情感', at: '注意围着手上的对象', def: '在当前的对象里认出哪一部分有意义，决定承接什么、保留什么。', got: '已经成形的对象', does: '找到让自己点头或犹豫的一处', gives: '明确的取舍'}};
export const WAY = {S: '感觉', N: '直觉', T: '思考', F: '情感'};
export const TYPE16 = {'Ni-Te': 'INTJ', 'Ni-Fe': 'INFJ', 'Si-Te': 'ISTJ', 'Si-Fe': 'ISFJ', 'Te-Ni': 'ENTJ', 'Fe-Ni': 'ENFJ', 'Te-Si': 'ESTJ', 'Fe-Si': 'ESFJ',
  'Ti-Ne': 'INTP', 'Fi-Ne': 'INFP', 'Ti-Se': 'ISTP', 'Fi-Se': 'ISFP', 'Ne-Ti': 'ENTP', 'Ne-Fi': 'ENFP', 'Se-Ti': 'ESTP', 'Se-Fi': 'ESFP'};

// other names a reader may type
export const AKA = {buddha: ['佛陀', '佛教'], confucius: ['孔夫子', '儒教'], laozi: ['道德经'], sunzi: ['孙子'], epictetus: ['斯多亚', '斯多噶'], nagarjuna: ['中观派'], machiavelli: ['马基雅弗利'], wangfuzhi: ['王船山'], burke: ['伯克'], mill: ['穆勒', '自由主义'], peirce: ['皮尔斯'], witt2: ['维根斯坦'], gadamer: ['加达默尔', '解释学'], popper: ['证伪主义'], beauvoir: ['波伏瓦', '女性主义'], quine: ['奎因'], weil: ['韦伊', '薇伊'], fanon: ['后殖民'], habermas: ['沟通行动'],
  zhouyi: ['易经'], aristotle: ['亚里斯多德'], zeno: ['斯多亚主义', '斯多噶主义', '斯多葛'], hanfei: ['韩非子'], huineng: ['惠能', '禅'], zhuxi: ['朱子', '程颐', '程颢', '宋明理学'], luxiangshan: ['陆象山'], wangyangming: ['王阳明', '心学'], leibniz: ['莱布尼兹'], berkeley: ['巴克莱', '主观唯心主义'], kant: ['先验唯心主义'], hegel: ['绝对唯心主义', '客观唯心主义'], marx: ['唯物主义', '唯物论', '辩证唯物主义'], kierkegaard: ['祁克果', '克尔恺郭尔'], jung: ['荣格心理学'], levinas: ['勒维纳斯'], nishida: ['西田']};

// three ways of typing a founder; key is the field in systems.json, code the name used in the analysis
export const LENS = {type: {code: 'doctrine', no: '甲', zh: '看着学说判', tag: '看学说'}, typeKnown: {code: 'strong', no: '乙', zh: '读生平，认出了人', tag: '认出了人'}, typeBlind: {code: 'weak', no: '丙', zh: '读生平，多半没认出人', tag: '多半没认出'}};

// the fourteen disputes: name, left pole and its definition, right pole and its definition (coding/axes.md)
export const DISPUTE = [
  ['心与物', '心为本', '心、意识或精神是最根本的实在', '物为本', '物质或自然是最根本的实在'],
  ['一与多', '归于一', '实在说到底是一', '本来多元', '实在本来就是多，不能归成一'],
  ['定与变', '本质不变', '真实的是不变的实体或本质', '变化与关系', '真实的是变化、过程和关系，没有东西有固定的本性'],
  ['普遍与个别', '普遍在先', '普遍的理或共相在先', '个别在先', '只有个别的东西真实，或者个别的在先'],
  ['先天与经验', '理性与本心', '知识来自理性、天赋的原则或内心', '感官经验', '知识来自感官和观察'],
  ['论证与体证', '靠论证', '通向真理的路是论证和分析', '靠体证', '通向真理的路是修行、静观、亲身经历或信仰'],
  ['可说与不可说', '说得清', '最高的真理能用话说清楚', '说不清', '最高的真理超出语言'],
  ['有我与无我', '有我', '有一个真实的、个体的我', '无我', '个体的我是幻觉，或者应当化掉'],
  ['自由与必然', '人自由', '人是根本自由的', '一切必然', '一切都被决定，或者是命定的'],
  ['天定与人定', '价值天定', '价值是客观的，来自天、自然、神或理性', '价值人定', '价值是人或习俗定出来的'],
  ['理与情', '以理为主', '应当由理性或原则做主', '以情为主', '情感、欲望或本心才是向导'],
  ['个人与群体', '个人优先', '个人在先', '群体优先', '关系、共同体或社会在先'],
  ['世界与自己', '改变世界', '去改造社会或自然', '改变自己', '改变自己和内心，或者退出来'],
  ['彼岸与此世', '有彼岸', '这个世界之外，还有超越的实在', '只有此世', '只有这个世界']];

// the three root questions; the first pole has the negative score
export const ROOT = [
  {no: '一问', q: '根在哪里', L: '彼处', R: '此处'},
  {no: '二问', q: '凭什么知道', L: '说理', R: '亲证'},
  {no: '三问', q: '我是什么', L: '独立', R: '一体'}];
// the four tests a doctrine must pass before it may be called a slice: key, name, what is asked (coding/truth_guide.md)
export const TEST = [['facts', '合得上事实', '和已经查明的事实对得上。'], ['objections', '经得起反驳', '最强的反驳推不翻它，只划出它管不到的地方。'], ['convergence', '别处也有人走到', '没有往来的人，自己也想到了它。'], ['check', '谁都能查', '不必先信哪个权威，自己就能试。']];
// the six lines, bottom to top: [question, solid, broken]
export const LINES = [['在观察，还是在判断', '判断', '观察'], ['用哪一种办法', '直觉或思考', '感觉或情感'], ['注意落在哪里', '向外', '向内'], ['根在哪里', '彼处', '此处'], ['凭什么知道', '说理', '亲证'], ['我是什么', '独立', '一体']];

export const TRAD = {GR: '希腊罗马', CH: '中世纪基督教', IS: '伊斯兰与犹太', EU: '欧陆', EN: '英美', CN: '中国', IN: '印度', BU: '佛教', OT: '其他地区'};
export const LANE = [[['CN'], '中国'], [['IN', 'BU'], '印度'], [['OT'], '非洲与其他'], [['GR', 'CH', 'IS', 'EU'], '希腊、伊斯兰、欧陆'], [['EN'], '英美']];
export const ERA = ['前 200 年以前', '前 200 到 600', '600 到 1400', '1400 到 1780', '1780 到 1900', '1900 以后'];

// the eight factors: key, name, definition, names of the levels (null when they come from elsewhere)
export const FACTOR = [
  ['tradition', '传统', '学说归在哪一支传统里', Object.values(TRAD)],
  ['turning', '转折', '有没有皈依、顿悟或启示这样的经历', ['没有记录', '有过一次', '被当作学说的来源']],
  ['role', '身份', '主要靠什么过活', ['教士僧侣', '官员或政治人物', '教师学者', '靠产业或资助', '医生和科学家', '工匠、流亡者或写作者']],
  ['training', '训练', '立说以前，主要学的是什么', ['数学和逻辑', '科学和医学', '经典和文献', '修行', '法政和军事', '文艺']],
  ['era', '时代', '三十五岁那年，落在哪一段', ERA],
  ['hardship', '苦难', '有没有重大的丧失、疾病、监禁或流放', ['没有记录', '有过', '重到塑造了一生']],
  ['attention', '看法', '最常用的是八种看法里的哪一种', RING],
  ['condition', '处境', '所处的社会是什么状态', ['安稳', '战乱或崩坏', '剧变', '被征服或迫害']]];
// four cuts behind a way of attending, first name for the value 1
export const CUT4 = [['判断', '观察'], ['直觉', '感觉'], ['思考', '情感'], ['向外', '向内']];
export const HOLD = [['nothing', '什么都不固定'], ['tradition', '传统'], ['era', '时代'], ['role', '身份'], ['training', '训练'], ['turning', '转折'], ['all seven', '七个全固定']];

// short names for tight places, broken where a reader would pause
export const CUT = {ptahhotep: '玛阿特|伦理', zarathustra: '琐罗亚|斯德教', yajnavalkya: '梵我|一如', thales: '米利都|自然哲学', pythagoras: '毕达哥|拉斯', heraclitus: '流变说', parmenides: '爱利亚|存在论', protagoras: '智者派|相对主义',
  socrates: '苏格拉底|诘问法', plato: '柏拉图|理念论', aristotle: '亚里士|多德', zhuangzi: '庄子|齐物|逍遥', pyrrho: '皮浪|怀疑主义', epicurus: '伊壁|鸠鲁', zeno: '斯多葛|主义', xunzi: '性恶|礼法论', zouyan: '阴阳|五行家', wangchong: '疾虚妄',
  epictetus: '罗马|斯多葛', plotinus: '新柏拉图|主义', wangbi: '玄学|贵无', augustine: '奥古|斯丁', shankara: '不二|吠檀多', farabi: '法拉比|政治哲学', ashari: '艾什|尔里派', avicenna: '阿维|森纳', ramanuja: '限定|不二论', anselm: '本体论|论证',
  ghazali: '体证|神学', averroes: '阿威|罗伊', maimonides: '理性|神学', luxiangshan: '陆九渊|心学', ibnarabi: '存在|单一论', aquinas: '托马斯|主义', eckhart: '埃克哈特|神秘主义', scotus: '司各脱|主义', ockham: '奥卡姆|唯名论', ibnkhaldun: '历史|社会科学',
  tsongkhapa: '格鲁派|中观', machiavelli: '政治|现实主义', montaigne: '蒙田|怀疑论', bacon: '培根|归纳法', hobbes: '机械|唯物论', descartes: '笛卡尔|理性主义', pascal: '心之|逻辑', spinoza: '斯宾|诺莎', locke: '洛克|经验论', berkeley: '主观|唯心论',
  reid: '常识|实在论', hume: '休谟|经验论', rousseau: '自然与|公意', smith: '道德|情感论', holbach: '法国|唯物论', kant: '先验|唯心论', daizhen: '戴震|新义理', norinaga: '国学|物哀', hegel: '绝对|唯心论', schopenhauer: '意志与|表象', feuerbach: '人本|唯物论',
  mill: '密尔|自由主义', kierkegaard: '信仰的|一跃', marx: '历史|唯物主义', spencer: '社会|进化论', tolstoy: '托尔斯泰|主义', dilthey: '生命|诠释学', peirce: '实用主义|符号学', james: '彻底|经验论', kropotkin: '无政府|共产主义', nietzsche: '权力意志|超人',
  bergson: '生命哲学|绵延', gandhi: '非暴力', nishida: '纯粹|经验', russell: '逻辑|原子论', scheler: '价值|现象学', jung: '分析|心理学', heidegger: '基础|存在论', witt1: '前期|维特根|斯坦', witt2: '后期|维特根|斯坦', carnap: '逻辑|实证主义', krishnamurti: '无选择|的觉察',
  gadamer: '哲学|诠释学', popper: '批判|理性主义', levinas: '他者|伦理学', arendt: '行动与|政治', merleau: '身体|现象学', beauvoir: '存在主义|女性主义', quine: '自然主义|整体论', weil: '专注与|苦难', mou: '道德|形而上学', austin: '日常|语言哲学', fanon: '去殖民|思想',
  foucault: '知识与|权力', habermas: '交往|行动理论', nozick: '自由意志|主义'};

// number and short title of every statement, in reading order
export const UNIT = {a1: ['公设一', '有人说出'], a2: ['公设二', '从某处看见'], d1: ['定义一', '切片'], d2: ['定义二', '注意'], d3: ['定义三', '三次二分'], p1: ['命题一', '恰好八种'], d4: ['定义四', '八种看法'], d5: ['定义五', '判定看法'], p2: ['命题二', '都能追到看法'],
  d6: ['定义六', '争论'], d7: ['定义七', '根本问题'], p3: ['命题三', '至少三问'], d8: ['定义八', '立场'], p4: ['命题四', '八方有人'], p5: ['命题五', '两边都有切片'],
  d9: ['定义九', '六画'], d10: ['定义十', '八个因素'], d11: ['定义十一', '说明了多少'], d12: ['定义十二', '运气线'], p6: ['命题六', '推不出立场'], p7: ['命题七', '一根线索'], p8: ['命题八', '传统说明最多'], p9: ['命题九', '八种都有切片'],
  d13: ['定义十三', '查不到往来'], p10: ['命题十', '想到一处'], p11: ['命题十一', '一块见全部'], p12: ['命题十二', '图也在某处']};
// what each statement rests on; the thread and the net at the end are drawn from this
export const PREMISE = {a1: [], a2: [], d1: ['a2'], d2: [], d3: ['d2'], p1: ['d2', 'd3'], d4: ['d3', 'p1'], d5: ['a1', 'd4'], p2: ['a1', 'd5', 'p1'],
  d6: [], d7: ['d6'], p3: ['d6', 'd7'], d8: ['d7', 'p3'], p4: ['d1', 'd8'], p5: ['d1', 'd6'],
  d9: ['d3', 'd5', 'd8'], d10: ['d5'], d11: ['d6', 'd10'], d12: ['d5', 'd8'], p6: ['d5', 'd8', 'd11', 'd12'], p7: ['d5', 'p3', 'd10', 'd12'], p8: ['d10', 'd11'], p9: ['d1', 'd5', 'd12'],
  d13: ['d6'], p10: ['d1', 'd8', 'd13'], p11: ['a2', 'd8'], p12: ['a2', 'd1', 'd8', 'd9', 'p6']};
// how firm each proposition is
export const FIRM = {p1: '证', p2: '观', p3: '据', p4: '据', p5: '据', p6: '否', p7: '疑', p8: '据', p9: '据', p10: '据', p11: '观', p12: '证'};
export const FIRMZH = {证: '由公设和定义推出', 据: '这批数据支持', 疑: '只是一条线索', 否: '原来的猜想没有得到支持', 观: '一种看图的办法'};
