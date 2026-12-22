const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const chart={一般:[[],['岩石','钢'],['幽灵']],火:[['草','冰','虫','钢'],['火','水','岩石','龙']],水:[['火','地面','岩石'],['水','草','龙']],电:[['水','飞行'],['电','草','龙'],['地面']],草:[['水','地面','岩石'],['火','草','毒','飞行','虫','龙','钢']],冰:[['草','地面','飞行','龙'],['火','水','冰','钢']],格斗:[['一般','冰','岩石','恶','钢'],['毒','飞行','超能力','虫','妖精'],['幽灵']],毒:[['草','妖精'],['毒','地面','岩石','幽灵'],['钢']],地面:[['火','电','毒','岩石','钢'],['草','虫'],['飞行']],飞行:[['草','格斗','虫'],['电','岩石','钢']],超能力:[['格斗','毒'],['超能力','钢'],['恶']],虫:[['草','超能力','恶'],['火','格斗','毒','飞行','幽灵','钢','妖精']],岩石:[['火','冰','飞行','虫'],['格斗','地面','钢']],幽灵:[['超能力','幽灵'],['恶'],['一般']],龙:[['龙'],['钢'],['妖精']],恶:[['超能力','幽灵'],['格斗','恶','妖精']],钢:[['冰','岩石','妖精'],['火','水','电','钢']],妖精:[['格斗','龙','恶'],['火','毒','钢']]};
// Base stats: HP, Attack, Defense, Sp. Attack, Sp. Defense, Speed. Standard forms.
const rows=`3 妙蛙花 草/毒 80,82,83,100,100,80
6 喷火龙 火/飞行 78,84,78,109,85,100
9 水箭龟 水 79,83,100,85,105,78
25 皮卡丘 电 35,55,40,50,50,90
26 雷丘 电 60,90,55,90,80,110
38 九尾 火 73,76,75,81,100,100
59 风速狗 火 90,110,80,100,80,95
65 胡地 超能力 55,50,45,135,95,120
68 怪力 格斗 90,130,80,65,85,55
73 毒刺水母 水/毒 80,70,65,80,120,100
76 隆隆岩 岩石/地面 80,120,130,55,65,45
91 刺甲贝 水/冰 50,95,180,85,45,70
94 耿鬼 幽灵/毒 60,65,60,130,75,110
95 大岩蛇 岩石/地面 35,45,160,30,45,70
103 椰蛋树 草/超能力 95,95,85,125,75,55
112 钻角犀兽 地面/岩石 105,130,120,45,45,40
113 吉利蛋 一般 250,5,5,35,105,50
123 飞天螳螂 虫/飞行 70,110,80,55,80,105
130 暴鲤龙 水/飞行 95,125,79,60,100,81
131 拉普拉斯 水/冰 130,85,80,85,95,60
133 伊布 一般 55,55,50,45,65,55
134 水伊布 水 130,65,60,110,95,65
135 雷伊布 电 65,65,60,110,95,130
136 火伊布 火 65,130,60,95,110,65
143 卡比兽 一般 160,110,65,65,110,30
144 急冻鸟 冰/飞行 90,85,100,95,125,85
145 闪电鸟 电/飞行 90,90,85,125,90,100
146 火焰鸟 火/飞行 90,100,90,125,85,90
149 快龙 龙/飞行 91,134,95,100,100,80
150 超梦 超能力 106,110,90,154,90,130
151 梦幻 超能力 100,100,100,100,100,100
196 太阳伊布 超能力 65,65,60,130,95,110
197 月亮伊布 恶 95,65,110,60,130,65
208 大钢蛇 钢/地面 75,85,200,55,65,30
212 巨钳螳螂 虫/钢 70,130,100,55,80,65
214 赫拉克罗斯 虫/格斗 80,125,75,40,95,85
230 刺龙王 水/龙 75,95,95,95,95,85
248 班基拉斯 岩石/恶 100,134,110,95,100,61
254 蜥蜴王 草 70,85,65,105,85,120
257 火焰鸡 火/格斗 80,120,70,110,70,80
260 巨沼怪 水/地面 100,110,90,85,90,60
282 沙奈朵 超能力/妖精 68,65,65,125,115,80
306 波士可多拉 钢/岩石 70,110,180,60,60,50
330 沙漠蜻蜓 地面/龙 80,100,80,80,80,100
350 美纳斯 水 95,60,79,100,125,81
359 阿勃梭鲁 恶 65,130,60,75,60,75
373 暴飞龙 龙/飞行 95,135,80,110,80,100
376 巨金怪 钢/超能力 80,135,130,95,90,70
384 烈空坐 龙/飞行 105,150,90,150,90,95
392 烈焰猴 火/格斗 76,104,71,104,71,108
395 帝王拿波 水/钢 84,86,88,111,101,60
407 罗丝雷朵 草/毒 60,70,65,125,105,90
445 烈咬陆鲨 龙/地面 108,130,95,80,85,102
448 路卡利欧 格斗/钢 70,110,70,115,70,90
461 玛狃拉 恶/冰 70,120,65,45,85,125
468 波克基斯 妖精/飞行 85,50,95,120,115,80
479 洛托姆 电/幽灵 50,50,77,95,77,91
530 龙头地鼠 地面/钢 110,135,60,50,65,88
571 索罗亚克 恶 60,105,60,120,60,105
635 三首恶龙 恶/龙 92,105,90,125,90,98
637 火神蛾 虫/火 85,60,65,135,105,100
658 甲贺忍蛙 水/恶 72,95,67,103,71,122
700 仙子伊布 妖精 95,65,65,110,130,60
778 谜拟Ｑ 幽灵/妖精 55,90,80,50,105,96
812 轰擂金刚猩 草 100,125,90,60,70,85
815 闪焰王牌 火 80,116,75,65,75,119
818 千面避役 水 70,85,65,125,65,120
823 钢铠鸦 飞行/钢 98,87,105,53,85,67
849 颤弦蝾螈 电/毒 75,98,70,114,70,75
887 多龙巴鲁托 龙/幽灵 88,120,75,100,75,142
888 苍响 妖精 92,120,115,80,115,138
889 藏玛然特 格斗 92,120,115,80,115,138
906 新叶喵 草 40,61,54,45,45,65
907 蒂蕾喵 草 61,80,63,60,63,83
908 魔幻假面喵 草/恶 76,110,70,81,70,123
909 呆火鳄 火 67,45,59,63,40,36
910 炙烫鳄 火 81,55,78,90,58,49
911 骨纹巨声鳄 火/幽灵 104,75,100,110,75,66
912 润水鸭 水 55,65,45,50,45,50
913 涌跃鸭 水 70,85,65,65,60,65
914 狂欢浪舞鸭 水/格斗 85,120,80,85,75,85
915 爱吃豚 一般 54,45,40,35,45,35
916 飘香豚 一般 110,100,75,59,80,65
917 团珠蛛 虫 35,41,45,29,40,20
918 操陷蛛 虫 60,79,92,52,86,35
919 豆蟋蟀 虫 33,46,40,21,25,45
920 烈腿蝗 虫/恶 71,102,78,52,55,92
921 布拨 电 45,50,20,40,25,60
922 布土拨 电/格斗 60,75,40,50,40,85
923 巴布土拨 电/格斗 70,115,70,70,60,105
924 一对鼠 一般 50,50,45,40,45,75
925 一家鼠 一般 74,75,70,65,75,111
926 狗仔包 妖精 37,55,70,30,55,65
927 麻花犬 妖精 57,80,115,50,80,95
928 迷你芙 草/一般 41,35,45,58,51,30
929 奥利纽 草/一般 52,53,60,78,78,33
930 奥利瓦 草/一般 78,69,90,125,109,39
931 怒鹦哥 一般/飞行 82,96,51,45,51,92
932 盐石宝 岩石 55,55,75,35,35,25
933 盐石垒 岩石 60,60,100,35,65,35
934 盐石巨灵 岩石 100,100,130,45,90,35
935 炭小侍 火 40,50,40,50,40,35
936 红莲铠骑 火/超能力 85,60,100,125,80,75
937 苍炎刃鬼 火/幽灵 75,125,80,60,100,85
938 光蚪仔 电 61,31,41,59,35,45
939 电肚蛙 电 109,64,91,103,83,45
940 电海燕 电/飞行 40,40,35,55,40,70
941 大电海燕 电/飞行 70,70,60,105,60,125
942 偶叫獒 恶 60,78,60,40,51,51
943 獒教父 恶 80,120,90,60,70,85
944 滋汁鼹 毒/一般 40,65,35,40,35,75
945 涂标客 毒/一般 63,95,65,80,72,110
946 纳噬草 草/幽灵 40,65,30,45,35,60
947 怖纳噬草 草/幽灵 55,115,70,80,70,90
948 原野水母 地面/草 40,40,35,50,100,70
949 陆地水母 地面/草 80,70,65,80,120,100
950 毛崖蟹 岩石 70,100,115,35,55,75
951 热辣娃 草 50,62,40,62,40,50
952 狠辣椒 草/火 65,108,65,108,65,75
953 虫滚泥 虫 41,50,60,31,58,30
954 虫甲圣 虫/超能力 75,50,85,115,100,45
955 飘飘雏 超能力 30,35,30,55,30,75
956 超能艳鸵 超能力 95,60,60,101,60,105
957 小锻匠 妖精/钢 50,45,45,35,64,58
958 巧锻匠 妖精/钢 65,55,55,45,82,78
959 巨锻匠 妖精/钢 85,75,77,70,105,94
960 海地鼠 水 10,55,25,35,25,95
961 三海地鼠 水 35,100,50,50,70,120
962 下石鸟 飞行/恶 70,103,85,60,85,82
963 波普海豚 水 70,45,40,45,40,75
964 海豚侠 水 100,70,72,53,62,100
965 噗隆隆 钢/毒 45,70,63,30,45,47
966 普隆隆姆 钢/毒 80,119,90,54,67,90
967 摩托蜥 龙/一般 70,95,65,85,65,121
968 拖拖蚓 钢 70,85,145,60,55,65
969 晶光芽 岩石/毒 48,35,42,105,60,60
970 晶光花 岩石/毒 83,55,90,130,81,86
971 墓仔狗 幽灵 50,61,60,30,55,34
972 墓扬犬 幽灵 72,101,100,50,97,68
973 缠红鹤 飞行/格斗 82,115,74,75,64,90
974 走鲸 冰 108,68,45,30,40,43
975 浩大鲸 冰 170,113,65,45,55,73
976 轻身鳕 水/超能力 90,102,73,78,65,70
977 吃吼霸 水 150,100,115,65,65,35
978 米立龙 龙/水 68,50,60,120,95,82
979 弃世猴 格斗/幽灵 110,115,80,50,90,90
980 土王 毒/地面 130,75,60,45,100,20
981 奇麒麟 一般/超能力 120,90,70,110,70,60
982 土龙节节 一般 125,100,80,85,75,55
983 仆斩将军 恶/钢 100,135,120,60,85,50
984 雄伟牙 地面/格斗 115,131,131,53,53,87
985 吼叫尾 妖精/超能力 115,65,99,65,115,111
986 猛恶菇 草/恶 111,127,99,79,99,55
987 振翼发 幽灵/妖精 55,55,55,135,135,135
988 爬地翅 虫/格斗 85,135,79,85,105,81
989 沙铁皮 电/地面 85,81,97,121,85,101
990 铁辙迹 地面/钢 90,112,120,72,70,106
991 铁包袱 冰/水 56,80,114,124,60,136
992 铁臂膀 格斗/电 154,140,108,50,68,50
993 铁脖颈 恶/飞行 94,80,86,122,80,108
994 铁毒蛾 火/毒 80,70,60,140,110,110
995 铁荆棘 岩石/电 100,134,110,70,84,72
996 凉脊龙 龙/冰 65,75,45,35,45,55
997 冻脊龙 龙/冰 90,95,66,45,65,62
998 戟脊龙 龙/冰 115,145,92,75,86,87
999 索财灵 幽灵 45,30,70,75,70,10
1000 赛富豪 钢/幽灵 87,60,95,133,91,84
1001 古简蜗 恶/草 85,85,100,95,135,70
1002 古剑豹 恶/冰 80,120,80,90,65,135
1003 古鼎鹿 恶/地面 155,110,125,55,80,45
1004 古玉鱼 恶/火 55,80,80,135,120,100
1005 轰鸣月 龙/恶 105,139,71,55,101,119
1006 铁武者 妖精/格斗 74,130,90,120,60,116
1007 故勒顿 格斗/龙 100,135,115,85,100,135
1008 密勒顿 电/龙 100,85,100,135,115,135
1009 波荡水 水/龙 99,83,91,125,83,109
1010 铁斑叶 草/超能力 90,130,88,70,108,104
1011 裹蜜虫 草/龙 80,80,110,95,80,40
1012 斯魔茶 草/幽灵 40,45,45,74,54,50
1013 来悲粗茶 草/幽灵 71,60,106,121,80,70
1014 够赞狗 毒/格斗 88,128,115,58,86,80
1015 愿增猿 毒/超能力 88,75,66,130,90,106
1016 吉雉鸡 毒/妖精 88,91,82,70,125,99
1017 厄鬼椪 草 80,120,84,60,96,110
1018 铝钢桥龙 钢/龙 90,105,130,125,65,85
1019 蜜集大蛇 草/龙 106,80,110,120,80,44
1020 破空焰 火/龙 105,115,121,65,93,91
1021 猛雷鼓 电/龙 125,73,91,137,89,75
1022 铁磐岩 岩石/超能力 90,120,80,68,108,124
1023 铁头壳 钢/超能力 90,72,100,122,108,98
1024 太乐巴戈斯 一般 90,65,85,65,85,60
1025 桃歹郎 毒/幽灵 88,88,160,88,88,88`;
// Custom arena move pools (not official learnsets). Every move is damaging; energy replaces PP.
const pools={火:'喷射火焰:90:S,大字爆炎:110:S:85,火焰牙:65:P:95,闪焰冲锋:120:P,热风:95:S:90,火焰拳:75:P,蓄能焰袭:50:P,火花:40:S',水:'冲浪:90:S,水炮:110:S:80,攀瀑:80:P,水流尾:90:P:90,水流喷射:40:P,水之波动:60:S,热水:80:S,水枪:40:S',草:'能量球:90:S,日光束:120:S,飞叶快刀:55:P:95,木槌:120:P,种子炸弹:80:P,终极吸取:75:S,叶刃:90:P,魔法叶:60:S',电:'十万伏特:90:S,打雷:110:S:70,雷电拳:75:P,疯狂伏特:90:P,放电:80:S,电击:40:S,雷电牙:65:P:95,伏特替换:70:S',飞行:'空气斩:75:S:95,暴风:110:S:70,勇鸟猛攻:120:P,燕返:60:P,啄钻:80:P,翅膀攻击:60:P,起风:40:S,飞翔:90:P:95',冰:'冰冻光束:90:S,暴风雪:110:S:70,冰冻拳:75:P,冰砾:40:P,冰冻牙:65:P:95,冰冻之风:55:S:95,冰锥:75:P,极光束:65:S',格斗:'近身战:120:P,波导弹:80:S,真气弹:120:S:70,劈瓦:75:P,音速拳:40:P,吸取拳:75:P,踢倒:70:P,双倍奉还:80:P',毒:'污泥炸弹:90:S,污泥波:95:S,毒击:80:P,垃圾射击:120:P:80,毒尾:50:P,毒针:40:P,毒液冲击:65:S,溶解液:40:S',地面:'地震:100:P,大地之力:90:S,十万马力:95:P:95,重踏:60:P,直冲钻:80:P:95,骨棒:65:P,泥巴射击:55:S:95,流沙地狱:55:P:85',岩石:'尖石攻击:100:P:80,岩崩:75:P:90,力量宝石:80:S,岩石封锁:60:P:95,岩石爆击:75:P:90,原始之力:60:S,击落:50:P,滚动:50:P:90',超能力:'精神强念:90:S,精神冲击:80:S,意念头锤:80:P:90,精神利刃:70:P,幻象光线:65:S,念力:50:S,神通力:80:S,精神突进:120:S:90',虫:'十字剪:80:P,虫鸣:90:S,超级角击:120:P:85,急速折返:70:P,信号光束:75:S,连斩:60:P:95,银色旋风:60:S,虫咬:60:P',幽灵:'暗影球:80:S,暗影爪:70:P,影子偷袭:40:P,潜灵奇袭:90:P,祸不单行:65:S,惊吓:40:P,暗影拳:60:P,黑夜魔影:60:S',龙:'龙之波动:85:S,龙爪:80:P,流星群:130:S:90,逆鳞:120:P,龙尾:60:P:90,龙息:60:S,龙之俯冲:100:P:75,广域破坏:60:P',恶:'恶之波动:80:S,咬碎:80:P,拍落:65:P,突袭:70:P,暗袭要害:70:P,咬住:60:P,欺诈:95:P,大声咆哮:55:S:95',钢:'加农光炮:80:S,铁头:80:P,铁尾:100:P:75,子弹拳:40:P,钢翼:70:P:90,金属爪:50:P:95,陀螺球:80:P,重磅冲撞:100:P',妖精:'月亮之力:95:S,魔法闪耀:80:S,嬉闹:90:P:90,吸取之吻:50:S,妖精之风:40:S,魅惑之声:40:S,灵魂冲击:75:P,自然之怒:90:S:90',一般:'撞击:40:P,电光一闪:40:P,泰山压顶:85:P,破坏光线:150:S:90,高速星星:60:S,终极冲击:150:P:90,头锤:70:P,劈开:70:P'};
const parse=(t,str)=>str.split(',').map(x=>{let [n,p,c,a]=x.split(':');return {n,t,p:+p,c:c==='S'?'特殊':'物理',a:+a||100,cost:+p<=60?1:+p<=85?2:+p<=100?3:+p<=120?4:5}});
const specials={908:'草/千变万花:70:P',911:'火/闪焰高歌:80:S',914:'水/流水旋舞:80:P',936:'火/铠农炮:120:S',937:'火/悔念剑:90:P',959:'钢/巨力锤:160:P',979:'幽灵/愤怒之拳:50:P',983:'恶/仆刀:85:P',998:'龙/巨剑突击:120:P',1000:'钢/淘金潮:120:S',1007:'格斗/全开猛撞:100:P',1008:'电/闪电猛冲:100:S',1017:'草/棘藤棒:100:P',1018:'电/电光束:130:S',25:'电/伏特攻击:120:P',6:'龙/龙之波动:85:S',9:'冰/冰冻光束:90:S',3:'地面/地震:100:P',94:'格斗/真气弹:120:S:70',448:'恶/恶之波动:80:S',445:'火/火焰牙:65:P:95',815:'火/火焰球:120:P:90',818:'水/狙击:80:S',812:'草/鼓击:80:P',887:'龙/龙箭:100:P',823:'格斗/扑击:80:P',150:'超能力/精神击破:100:S',658:'水/飞水手里剑:60:S',778:'妖精/嬉闹:90:P:90'};
// Custom PvP rules, inspired by weather / priority / stage systems.
const utility=(t,n,cost,fx,desc,priority=0)=>({t,n,cost,fx,desc,priority,p:0,c:'变化',a:100});
const util={火:[utility('火','大晴天',2,'sun','晴天5回合：火系耗能−1、伤害+25%，水系伤害−20%',1),utility('火','鬼火',2,'burn','灼伤4回合：回合末损失5%最大HP，物攻−25%')],水:[utility('水','求雨',2,'rain','雨天5回合：水系耗能−1、伤害+25%，火系伤害−20%',1),utility('水','生命水滴',2,'heal','恢复30%最大HP')],草:[utility('草','寄生种子',2,'seed','寄生4回合：每回合吸取目标最大HP的8%'),utility('草','光合作用',2,'heal','恢复30%最大HP，晴天恢复45%')],毒:[utility('毒','剧毒',2,'poison','中毒4回合：每回合损失8%最大HP')],电:[utility('电','雷暴',2,'storm','雷暴5回合：电系耗能−1、伤害+25%',1),utility('电','电磁波',2,'para','麻痹3回合：速度减半')],冰:[utility('冰','雪景',2,'snow','雪天5回合：冰系耗能−1、伤害+25%',1),utility('冰','寒气侵袭',2,'weak','虚弱3回合：造成伤害−25%')],岩石:[utility('岩石','沙暴',2,'sand','沙暴5回合：岩石、地面、钢系耗能−1，其他系每回合损失4%HP',1)],地面:[utility('地面','沙暴',2,'sand','沙暴5回合：岩石、地面、钢系耗能−1，其他系每回合损失4%HP',1)],幽灵:[utility('幽灵','诅咒',2,'weak','虚弱3回合：造成伤害−25%')],恶:[utility('恶','挑衅',2,'taunt','封锁变化招式2回合',1)],超能力:[utility('超能力','冥想',2,'focus','特攻、特防各提升1级')],格斗:[utility('格斗','健美',2,'bulk','物攻、物防各提升1级')],钢:[utility('钢','铁壁',2,'guard','物防提升2级')],龙:[utility('龙','龙之舞',2,'dance','物攻、速度各提升1级')],虫:[utility('虫','蝶舞',3,'quiver','特攻、特防、速度各提升1级')],飞行:[utility('飞行','顺风',2,'speed','速度提升2级')],妖精:[utility('妖精','治愈铃声',2,'clean','清除自身异常状态')],一般:[]};
const common=[utility('一般','剑舞',2,'atk','物攻提升2级'),utility('一般','蓄力冥想',2,'spatk','特攻提升2级'),utility('一般','守住',1,'shield','本回合受到伤害−70%，防御共享1回合冷却',5),utility('一般','休养',2,'heal','恢复30%最大HP'),utility('一般','净化',2,'clean','清除自身异常状态',1),utility('一般','虚弱光环',2,'weak','虚弱3回合：造成伤害−25%'),utility('一般','破除强化',2,'dispel','清除对方正向强化等级'),utility('一般','能量回流',1,'energy','额外恢复4点能量'),utility('一般','防控结界',2,'ward','3回合免疫新异常状态',2)];
const basicDefense=common.find(v=>v.fx==='shield');const isDefense=v=>['shield','shieldWard','shieldHeal'].includes(v?.fx);
const specialDefense=[utility('一般','守护结界',3,'shieldWard','本回合减伤80%，免疫新异常2回合；防御共享1回合冷却',5),utility('一般','回复屏障',3,'shieldHeal','本回合减伤70%，恢复10%最大HP；防御共享1回合冷却',5)];
const weatherNames={sun:'晴天',rain:'雨天',storm:'雷暴',snow:'雪天',sand:'沙暴'};
const weatherTypes={sun:['火'],rain:['水'],storm:['电'],snow:['冰'],sand:['岩石','地面','钢']};
const quick=new Set(['电光一闪','水流喷射','音速拳','冰砾','影子偷袭','子弹拳','突袭','飞水手里剑']);
const secondary={'污泥炸弹':['poison',30],'污泥波':['poison',10],'毒击':['poison',30],'喷射火焰':['burn',10],'热水':['burn',30],'十万伏特':['para',10],'打雷':['para',30],'冰冻光束':['weak',10],'冰冻之风':['weak',100]};
const dex=rows.split('\n').map(row=>{let [id,n,ts,bs]=row.split(' '),t=ts.split('/'),b=bs.split(',').map(Number);id=+id;let s=b.map((x,i)=>x+(i===0?75:20)),a=specials[id]?.split('/'),m=[...(a?parse(a[0],a[1]):[]),...parse(t[0],pools[t[0]]).slice(0,t.length===2?5:8),...(t[1]?parse(t[1],pools[t[1]]).slice(0,4):[]),...parse('一般',pools.一般),...parse('幽灵','暗影球:80:S'),...parse('冰','冰冻光束:90:S'),...parse('格斗','劈瓦:75:P')];m=m.filter((v,i)=>m.findIndex(x=>x.n===v.n)===i).slice(0,10);m=[...m,...t.flatMap(k=>util[k]||[]),...common,...t.flatMap(k=>parse(k,pools[k])),...specialDefense].filter((v,i,a)=>a.findIndex(x=>x.n===v.n)===i).map(v=>({...v,priority:v.priority??(quick.has(v.n)?1:0),desc:v.desc||((secondary[v.n]?`${secondary[v.n][1]}%概率附加${({poison:'中毒',burn:'灼伤',para:'麻痹',weak:'虚弱'})[secondary[v.n][0]]}。`:'' )+(quick.has(v.n)?'先手+1。':'')||'造成属性伤害')}));return {id,n,t,b,s,bst:b.reduce((a,v)=>a+v,0),m}});
// Arena-specific learnsets: curated by typing and role, not official cartridge learnsets.
const coverByType={一般:['幽灵','格斗'],火:['地面','龙'],水:['冰','地面'],草:['毒','地面'],电:['钢','冰'],冰:['水','地面'],格斗:['岩石','钢'],毒:['恶','地面'],地面:['岩石','钢'],飞行:['格斗','钢'],超能力:['妖精','幽灵'],虫:['毒','飞行'],岩石:['地面','钢'],幽灵:['恶','超能力'],龙:['火','钢'],恶:['格斗','幽灵'],钢:['地面','格斗'],妖精:['超能力','草']};
const supportMoves={reflect:utility('超能力','反射壁',3,'reflect','我方全队物理减伤25%，持续4回合',1),light:utility('超能力','光墙',3,'light','我方全队特殊减伤25%，持续4回合',1),tailwind:utility('飞行','顺风',3,'tailwind','我方全队速度×1.5，持续4回合',1),rocks:utility('岩石','隐形岩',3,'rocks','对手换入时受到岩石属性入场伤害，不能叠加'),clear:utility('一般','清除浓雾',3,'clear','清除双方隐形岩及对手双墙'),wish:utility('妖精','祈愿',3,'wish','下一回合结束时为我方当前出战精灵恢复25%最大HP'),bell:utility('妖精','治愈铃声',3,'bell','清除我方全队异常状态')};
for(const d of dex){const [hp,at,df,sa,sd,sp]=d.b;const coverage=new Set(d.t.flatMap(t=>coverByType[t]||[]));d.m=d.m.filter(v=>!v.p||d.t.includes(v.t)||v.t==='一般'||coverage.has(v.t)||specials[d.id]?.includes(v.n));d.m=d.m.filter(v=>!['atk','spatk','heal','weak','ward','energy','dispel'].includes(v.fx)||v.fx==='atk'&&at>=80||v.fx==='spatk'&&sa>=80||v.fx==='heal'&&(hp>=80||sd>=90||df>=90)||v.fx==='weak'&&d.t.some(t=>['冰','幽灵','恶'].includes(t))||v.fx==='ward'&&sd>=85||v.fx==='energy'&&sp<75||v.fx==='dispel'&&d.t.some(t=>['恶','超能力','幽灵'].includes(t)));
for(const t of coverage){if(!d.m.some(v=>v.p&&v.t===t)){const v=parse(t,pools[t]).filter(x=>x.p<=90).sort((a,b)=>((b.c===(at>=sa?'物理':'特殊'))-(a.c===(at>=sa?'物理':'特殊')))||b.p-a.p)[0];if(v)d.m.push({...v,priority:quick.has(v.n)?1:0,desc:'竞技场属性补盲招式'})}}
const addSupport=(k,ok)=>{if(ok){d.m=d.m.filter(v=>v.n!==supportMoves[k].n);d.m.push({...supportMoves[k]})}};addSupport('reflect',df>=95||d.t.includes('超能力'));addSupport('light',sd>=95||d.t.includes('超能力'));addSupport('tailwind',d.t.includes('飞行'));addSupport('rocks',d.t.some(t=>['岩石','地面','钢'].includes(t)));addSupport('clear',d.t.some(t=>['飞行','格斗'].includes(t)));addSupport('wish',d.t.includes('妖精')||[113,242].includes(d.id));addSupport('bell',d.t.includes('妖精')||[113,242].includes(d.id));
for(const v of d.m){if(v.p>=110)v.cost=Math.max(v.cost,v.p>=140?6:5);if(v.fx==='heal'){v.cost=4;v.desc='恢复25%最大HP；光合作用在晴天恢复35%'}if(['atk','spatk','guard','dance','quiver','bulk','focus','speed'].includes(v.fx)){v.cost=Math.max(3,v.cost);v.desc+='；强化最高+4级'}if(v.fx==='energy'){v.cost=2;v.desc='恢复3点能量（消耗2点）'}if(['sun','rain','storm','snow','sand'].includes(v.fx))v.desc=v.desc.replace('5回合','4回合').replace('+25%','+20%');}}
const V31NPCS=Object.freeze({"meadow":{"id":"meadow","rank":1,"name":"林穗","area":"苔原阶","theme":"草系","level":"easy","color":"#7b9f65","team":[906,907,928,929,946,951],"line":"先站稳脚跟。我的草叶会教你进攻与防守的节奏。","size":6},"tide":{"id":"tide","rank":2,"name":"汐衡","area":"潮湾阶","theme":"水系","level":"easy","color":"#699fc4","team":[912,913,960,963,961,964],"line":"潮水的方向一直在变。试试用属性优势打开局面。","size":6},"forge":{"id":"forge","rank":3,"name":"赤砧","area":"赤炉阶","theme":"火系","level":"normal","color":"#c07b55","team":[909,910,935,952,936,937],"line":"我的进攻不会停歇。学会分配能量，才能坚持到最后。","size":6},"ridge":{"id":"ridge","rank":4,"name":"砾锋","area":"巨岩阶","theme":"岩石／格斗","level":"normal","color":"#a88b68","team":[934,950,969,970,922,923],"line":"硬壳与重拳会检验你的破防能力。","size":6},"prism":{"id":"prism","rank":5,"name":"镜绮","area":"幻光阶","theme":"超能力／妖精","level":"normal","color":"#ac91c6","team":[956,959,981,954,985,1006],"line":"力量不只是伤害。留心每一次强化和变化。","size":6},"frost":{"id":"frost","rank":6,"name":"霜舟","area":"冻雾阶","theme":"冰系","level":"hard","color":"#83bbc9","team":[991,998,975,1002,131,144],"line":"寒风不会放过任何破绽，准备好应对我的反击。","size":6},"dusk":{"id":"dusk","rank":7,"name":"墨巡","area":"暗庭阶","theme":"恶／幽灵","level":"hard","color":"#817596","team":[987,983,1005,1004,1001,1025],"line":"每一步都可能是陷阱。你能看穿我的换人与节奏吗？","size":6},"summit":{"id":"summit","rank":8,"name":"云彻","area":"天穹顶","theme":"龙／飞行","level":"hard","color":"#89aeb0","team":[1007,1008,998,1018,384,149],"line":"欢迎来到顶层。这里的每一轮选择都至关重要。","size":6}});
const rooms=new Map(),pick=n=>crypto.randomInt(n),token=()=>crypto.randomBytes(18).toString('hex');
const player=(name,seat)=>({name:String(name||'训练家').trim().slice(0,16)||'训练家',avatar:seat,token:token(),team:[],active:0,used:false,action:null,side:{}});
const active=p=>p.team[p.active];const effective=(t,types)=>types.reduce((v,k)=>{let a=chart[t]||[];return v*((a[2]||[]).includes(k)?0:(a[0]||[]).includes(k)?2:(a[1]||[]).includes(k)?.5:1)},1);
function add(r,msg){r.log.push(msg);if(r.log.length>100)r.log.shift()}
function snap(r){return r.p.map(p=>({active:p.active,team:p.team.map(({id,n,t,hp,max,energy,dyn,s,st,stages,ward,shield,defenseUntil})=>({id,n,t,hp,max,energy,dyn,st,stages,ward,shield,defenseUntil,speed:stat({s,st,stages},5),stats:effectiveStats({s,st,stages})}))}))}
function event(r,e){r.seq++;r.events.push({...e,seq:r.seq,round:r.round,weather:r.weather?{...r.weather}:null,snap:JSON.parse(JSON.stringify(snap(r)))});if(r.events.length>50)r.events.shift();add(r,e.text)}
function mon(d,m,balanced=false){let s=balanced?d.b.map((v,i)=>i===0?Math.round(110+v*.95):Math.round(35+v*.85+Math.max(0,500-d.bst)*.055-Math.max(0,d.bst-600)*.06)):d.s;return {...d,s,m:m.map(i=>d.m[i]),hp:s[0],max:s[0],energy:10,dyn:0,st:{},stages:[0,0,0,0,0,0],ward:0,shield:false,defenseUntil:0}}
function endDyn(m){if(m.dyn){m.hp=Math.min(m.s[0],Math.ceil(m.hp*m.s[0]/m.max));m.max=m.s[0];m.dyn=0}}
function swap(r,i,j){let p=r.p[i],old=active(p);endDyn(old);old.stages.fill(0);delete old.st.seed;old.shield=false;old.ward=0;p.active=j;event(r,{kind:'switch',seat:i,text:`${p.name} 派出了 ${active(p).n}！`});let m=active(p);if(p.side.rocks){let d=Math.min(Math.max(0,m.hp-1),Math.floor(m.max*.08*effective('岩石',m.t)));m.hp-=d;if(d)event(r,{kind:'status',seat:i,text:`${m.n} 受到隐形岩伤害 −${d} HP`})}}
function finish(r){let alive=r.p.map(p=>p.team.some(m=>m.hp>0));if(alive.every(Boolean))return false;r.phase='end';r.winner=alive[0]?0:alive[1]?1:-1;event(r,{kind:'end',text:r.winner<0?'双方战平！':`${r.p[r.winner].name} 赢得了竞技场的荣耀！`});return true}
const labels={poison:'中毒',burn:'灼伤',seed:'寄生',weak:'虚弱',para:'麻痹',taunt:'挑衅'};
const duration={poison:4,burn:4,seed:4,weak:3,para:3,taunt:2};
const stat=(m,i)=>m.s[i]*(m.stages[i]>=0?(2+m.stages[i])/2:2/(2-m.stages[i]))*(i===5&&m.st.para?.5:1);
function cost(r,m,mv,giant=false){if(isDefense(mv))return mv.cost;return Math.max(1,mv.cost-(weatherTypes[r.weather?.kind]?.includes(mv.t)?1:0)-((giant||m.dyn)&&mv.p?1:0))}
function status(m,k){if(m.dyn||m.ward||k==='poison'&&(m.t.includes('毒')||m.t.includes('钢'))||k==='burn'&&m.t.includes('火')||k==='seed'&&m.t.includes('草')||k==='para'&&m.t.includes('电'))return false;m.st[k]=Math.max(m.st[k]||0,duration[k]);return true}
function heal(m,n){let h=Math.min(m.max-m.hp,Math.floor(m.max*n));m.hp+=h;return h}
const statNames=['','物攻','物防','特攻','特防','速度'];
const effectiveStats=m=>m.s.map((v,i)=>i?stat(m,i):m.max??v);
const prettyStat=v=>String(Math.round(v*10)/10);
const boostRules={focus:[[3,4],1],bulk:[[1,2],1],guard:[[2],2],dance:[[1,5],1],quiver:[[3,4,5],1],speed:[[5],2],atk:[[1],2],spatk:[[3],2]};
function boost(m,indices,n){return indices.map(i=>{let before=stat(m,i),old=m.stages[i];m.stages[i]=Math.max(-4,Math.min(4,m.stages[i]+n));return {stat:i,name:statNames[i],delta:m.stages[i]-old,stage:m.stages[i],before,after:stat(m,i)}})}
function attack(r,i,a){let p=r.p[i],m=active(p),e=active(r.p[1-i]);if(!m.hp||!e.hp)return;let mv=a.kind==='defend'?basicDefense:m.m[a.i],c=cost(r,m,mv);if(isDefense(mv)&&m.defenseUntil>=r.round){event(r,{kind:'status',seat:i,text:`${m.n} 防御仍在冷却！`});return}if(m.energy<c){event(r,{kind:'status',seat:i,text:`${m.n} 能量不足，招式失败！`});return}m.energy-=c;if(mv.fx){let f=mv.fx,msg=mv.desc,kind='status',targetSeat=i,changes=[];if(m.st.taunt){kind='failed';msg='受挑衅影响，变化招式失败！'}else if(weatherNames[f]){r.weather={kind:f,left:4};kind='weather'}else if(['reflect','light','tailwind'].includes(f)){p.side[f]=4;kind='boost'}else if(f==='rocks'){r.p[1-i].side.rocks=1;kind='status'}else if(f==='clear'){delete p.side.rocks;for(const k of ['rocks','reflect','light'])delete r.p[1-i].side[k];kind='clean'}else if(f==='wish'){p.side.wish=2;kind='heal'}else if(f==='bell'){p.team.forEach(x=>x.st={});kind='clean'}else if(labels[f]){targetSeat=1-i;let applied=status(e,f);kind=applied?'debuff':'failed';msg=applied?`${e.n} 陷入${labels[f]}！`:`${e.n} 免疫该状态！`}else if(f==='heal'){kind='heal';msg=`恢复 ${heal(m,mv.n==='光合作用'&&r.weather?.kind==='sun'?.35:.25)} HP`}else if(f==='clean'){kind='clean';m.st={};msg='清除了自身异常状态'}else if(isDefense(mv)){kind='defense';m.shield=f==='shieldWard'?.8:.7;m.defenseUntil=r.round+1;if(f==='shieldWard')m.ward=Math.max(m.ward,2);if(f==='shieldHeal')msg+=`，恢复 ${heal(m,.1)} HP`}else if(f==='ward'){kind='ward';m.ward=3}else if(f==='dispel'){kind='debuff';targetSeat=1-i;e.stages=e.stages.map(v=>Math.min(0,v));msg='清除了对手正向强化'}else if(f==='energy'){kind='charge';m.energy=Math.min(10,m.energy+3)}else{let q=boostRules[f];if(q){kind='boost';changes=boost(m,...q);msg=changes.map(x=>`${x.name}+${x.delta}级（当前+${x.stage}，${prettyStat(x.before)}→${prettyStat(x.after)}）`).join('；')}}event(r,{kind,seat:i,targetSeat,fx:f,changes,type:mv.t,move:mv.n,text:`${m.n} 使用了 ${mv.n}！ ${msg}`});return}let giant=m.dyn>0,power=giant?Math.min(135,Math.max(80,mv.p+20)):mv.p,name=giant?'极巨·'+mv.t+'冲击':mv.n;let eff=effective(mv.t,e.t),miss=!giant&&pick(100)>=mv.a,crit=!miss&&eff>0&&pick(24)===0,damage=0,extra='';if(!miss&&eff){let atk=stat(m,mv.c==='特殊'?3:1),def=stat(e,mv.c==='特殊'?4:2),w=r.weather?.kind,wm=weatherTypes[w]?.includes(mv.t)&&w!=='sand'?1.2:((w==='sun'&&mv.t==='水')||(w==='rain'&&mv.t==='火'))?.8:1;damage=Math.max(1,Math.floor((Math.floor(22*power*atk/def/50)+2)*(m.t.includes(mv.t)?1.5:1)*eff*(85+pick(16))/100*(crit?1.25:1)*wm*(m.st.weak?.75:1)*(m.st.burn&&mv.c==='物理'?.75:1)*(e.shield?1-e.shield:1)*(e.dyn?.9:1)*(r.p[1-i].side[mv.c==='特殊'?'light':'reflect']?.75:1)));damage=Math.min(e.hp,damage);e.hp-=damage;let sec=secondary[mv.n];if(e.hp&&sec&&pick(100)<sec[1]&&status(e,sec[0]))extra=` ${e.n}陷入${labels[sec[0]]}！`;if(giant&&e.hp&&['火','水','电','冰'].includes(mv.t)){let k={火:'sun',水:'rain',电:'storm',冰:'snow'}[mv.t];r.weather={kind:k,left:4};extra+=` 天气变为${weatherNames[k]}！`}}let result=miss?'招式没有命中！':!eff?'没有效果！':eff>1?`效果绝佳！ ×${eff}`:eff<1?`效果不佳！ ×${eff}`:'';event(r,{kind:'attack',seat:i,type:mv.t,move:name,damage,miss,eff,result,crit,blocked:!!e.shield&&damage>0,text:`${m.n} 使用了 ${name}！ ${result}${crit?' 击中要害！':''}${damage?' −'+damage+' HP':''}${e.shield&&damage?' 防御减伤！':''}${extra}${!e.hp?' '+e.n+' 倒下了！':''}`})}
function residual(r){for(let i=0;i<2;i++){let m=active(r.p[i]),e=active(r.p[1-i]);if(m.hp){for(let [k,rate] of [['poison',.08],['burn',.05],['seed',.08]])if(m.st[k]&&m.hp){let d=Math.min(m.hp,Math.max(1,Math.floor(m.max*rate)));m.hp-=d;if(k==='seed'&&e.hp)e.hp=Math.min(e.max,e.hp+d);event(r,{kind:'status',seat:i,text:`${m.n} 受到${labels[k]}影响，损失${d} HP${k==='seed'?'（对手吸取）':''}`})}if(m.hp&&r.weather?.kind==='sand'&&!m.t.some(t=>weatherTypes.sand.includes(t))){let d=Math.min(m.hp,Math.max(1,Math.floor(m.max*.04)));m.hp-=d;event(r,{kind:'status',seat:i,text:`${m.n} 受到沙暴伤害 −${d} HP`})}}for(let k of Object.keys(m.st))if(--m.st[k]<=0)delete m.st[k];if(m.ward)m.ward--;m.shield=false;if(m.dyn){if(m.dyn===1){endDyn(m);event(r,{kind:'normal',seat:i,text:`${m.n} 恢复了原来的大小。`})}else m.dyn--}let p=r.p[i];for(const k of ['reflect','light','tailwind','wish'])if(p.side[k]&&--p.side[k]===0){delete p.side[k];if(k==='wish'&&m.hp)event(r,{kind:'heal',seat:i,text:`祈愿生效！${m.n} 恢复 ${heal(m,.25)} HP`})}for(const x of p.team)if(x!==m&&x.hp){x.energy=Math.min(10,x.energy+1);for(const k of Object.keys(x.st))if(--x.st[k]<=0)delete x.st[k];if(x.ward)x.ward--}p.action=null}if(r.weather&&--r.weather.left<=0){let n=weatherNames[r.weather.kind];r.weather=null;event(r,{kind:'status',seat:0,text:`${n}结束了！`})}}
function resolve(r){let acts=r.p.map(p=>p.action),order=[0,1];const priority=i=>acts[i].kind==='switch'?10:acts[i].kind==='defend'?5:acts[i].kind==='move'?(active(r.p[i]).m[acts[i].i].priority||0):0;let delta=priority(1)-priority(0)||stat(active(r.p[1]),5)*(r.p[1].side.tailwind?1.5:1)-stat(active(r.p[0]),5)*(r.p[0].side.tailwind?1.5:1);if(delta>0||(!delta&&pick(2)))order.reverse();for(let i of order){let p=r.p[i],m=active(p),a=acts[i];if(a.kind==='switch'){swap(r,i,a.i);continue}if(!m.hp||!active(r.p[1-i]).hp)continue;if(a.kind==='charge'){let gain=Math.min(3,10-m.energy);m.energy+=gain;event(r,{kind:'charge',seat:i,text:`${m.n} 聚集能量！ +${gain} 能量`});continue}if(a.dyn&&r.allowGiant&&m.m[a.i]?.p){p.used=true;m.dyn=3;m.max=Math.round(m.s[0]*1.4);m.hp=Math.min(m.max,Math.round(m.hp*m.max/m.s[0]));m.st={};event(r,{kind:'dyn',seat:i,text:`${m.n} 极巨化！HP×1.4、减伤10%、攻击耗能−1、免疫异常！`})}attack(r,i,a)}residual(r);if(finish(r))return;r.round++;r.phase=r.p.some(p=>!active(p).hp)?'replace':'battle';add(r,`—— 第 ${r.round} 回合 ——`)}
// Training opponent uses only the current public battle position, never the player's pending action.
const botLevels={easy:'入门',normal:'标准',hard:'进阶'};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function botTeam(p,level,npc=null){let pool=shuffle(dex.filter(d=>level!=='easy'||d.bst<=540)),selected=npc?npc.team.map(id=>dex.find(d=>d.id===id)):[],seen=new Set(selected.map(d=>d.t[0]));for(let d of (npc?[]:pool)){if(!seen.has(d.t[0])){selected.push(d);seen.add(d.t[0])}if(selected.length===6)break}p.team=selected.map(d=>{let hits=d.m.map((v,i)=>({v,i})).filter(x=>x.v.p),rank=x=>x.v.p*x.v.a/100*(d.t.includes(x.v.t)?1.5:1)*d.s[x.v.c==='物理'?1:3]/(1+.24*x.v.cost);hits.sort((a,b)=>rank(b)-rank(a));let choices=[hits[0].i];let alt=hits.find(x=>!choices.includes(x.i)&&x.v.t!==hits[0].v.t)||hits[1];choices.push(alt.i);let cheap=hits.find(x=>!choices.includes(x.i)&&x.v.cost<=2)||hits.find(x=>!choices.includes(x.i));choices.push(cheap.i);let utility=d.m.map((v,i)=>({v,i})).filter(x=>x.v.fx&&['heal','sun','rain','storm','snow','sand','seed','poison','weak','burn','focus','dance','quiver','atk','spatk','energy','clean','bulk','ward','dispel','reflect','light','tailwind','rocks','clear','wish','bell'].includes(x.v.fx));let fourth=level==='easy'?hits.find(x=>!choices.includes(x.i)):shuffle(utility)[0]||hits.find(x=>!choices.includes(x.i));choices.push(fourth.i);return mon(d,choices,!npc)});if(npc){const raw=p.team.reduce((sum,m)=>sum+m.s.reduce((a,b)=>a+b,0),0),scale=(3000+npc.rank*310)*npc.size/6/raw;for(const m of p.team){m.s=m.s.map(v=>Math.max(1,Math.round(v*scale)));m.max=m.hp=m.s[0]}}p.active=0;p.used=false;p.action=null;p.lastSwap=-99}
function expected(r,m,e,v,giant=false){if(!v.p)return 0;let w=r.weather?.kind,power=giant||m.dyn?Math.min(135,Math.max(80,v.p+20)):v.p;return (22*power*stat(m,v.c==='特殊'?3:1)/stat(e,v.c==='特殊'?4:2)/50+2)*(m.t.includes(v.t)?1.5:1)*effective(v.t,e.t)*.925*(giant||m.dyn?1:v.a/100)*(weatherTypes[w]?.includes(v.t)&&w!=='sand'?1.2:(w==='sun'&&v.t==='水'||w==='rain'&&v.t==='火')?.8:1)*(m.st.weak?.75:1)*(m.st.burn&&v.c==='物理'?.75:1)*(e.dyn?.9:1)*(r.p.find(p=>active(p)===e)?.side[v.c==='特殊'?'light':'reflect']?.75:1)}
function utilityScore(r,m,e,v){let f=v.fx;if(m.st.taunt)return -99;if(weatherNames[f])return r.weather?.kind===f?0:8+r.p[1].team.filter(x=>x.hp&&x.m.some(v=>v.p&&weatherTypes[f]?.includes(v.t))).length*7;if(['reflect','light','tailwind'].includes(f))return r.p[1].side[f]?0:24;if(f==='rocks')return r.p[0].side.rocks?0:8+r.p[0].team.filter(x=>x.hp).length*5;if(f==='clear')return r.p[1].side.rocks?27:0;if(f==='wish')return r.p[1].side.wish?0:(1-m.hp/m.max)*45;if(f==='bell')return r.p[1].team.filter(x=>Object.keys(x.st).length).length*20;if(labels[f]){if(e.st[f]||e.dyn||e.ward||f==='poison'&&e.t.some(t=>['毒','钢'].includes(t))||f==='burn'&&e.t.includes('火')||f==='seed'&&e.t.includes('草')||f==='para'&&e.t.includes('电'))return -99;return ({poison:24,seed:32,burn:20,weak:22,para:17,taunt:12})[f]||10}if(f==='heal')return (1-m.hp/m.max)*55;if(f==='clean')return Object.keys(m.st).length*23;if(f==='energy')return m.energy<=5?30:2;if(f==='ward')return !m.ward?13:0;if(f==='dispel')return e.stages.reduce((a,x)=>a+Math.max(0,x),0)*12;if(isDefense(v))return m.defenseUntil>=r.round?-99:8+(1-m.hp/m.max)*10+(f==='shieldHeal'?(1-m.hp/m.max)*13:0);let q={focus:[3,4],bulk:[1,2],guard:[2],dance:[1,5],quiver:[3,4,5],speed:[5],atk:[1],spatk:[3]}[f];return q&&m.hp/m.max>.4?q.reduce((a,i)=>a+(m.stages[i]>=4?0:12/(1+Math.max(0,m.stages[i])*.18)),0):0}
function botAction(r){let p=r.p[1],m=active(p),e=active(r.p[0]),level=r.bot,options=[];for(let [i,v] of m.m.entries()){let giant=r.allowGiant&&level!=='easy'&&!p.used&&!m.dyn&&v.p>0&&effective(v.t,e.t)>0&&(m.hp/m.max<.65||e.dyn||r.round>=4);if(m.energy<cost(r,m,v,giant)||isDefense(v)&&m.defenseUntil>=r.round)continue;let damage=expected(r,m,e,v,giant),score=v.p?Math.min(e.hp,damage)+(damage>=e.hp?34:0)-cost(r,m,v,giant)*2+(v.priority&&stat(m,5)<stat(e,5)?6:0):utilityScore(r,m,e,v);options.push({a:{kind:'move',i,dyn:giant},score})}if(m.energy>=1&&m.defenseUntil<r.round&&!m.st.taunt)options.push({a:{kind:'defend'},score:level==='easy'?5:8+(1-m.hp/m.max)*12});if(m.energy<10)options.push({a:{kind:'charge'},score:m.energy<=2?36:m.energy<=4?20:2});if(level==='hard'&&r.round-p.lastSwap>=3&&!m.dyn){let bestHit=x=>Math.max(0,...x.m.map(v=>expected(r,x,e,v))),weakest=x=>Math.max(...e.t.map(t=>effective(t,x.t)));for(let [i,x] of p.team.entries())if(i!==p.active&&x.hp>0&&x.energy>=2){let gain=bestHit(x)-bestHit(m),def=weakest(m)-weakest(x);if(def>0&&gain>0||gain>45&&def>=0)options.push({a:{kind:'switch',i},score:Math.max(0,gain*.65+def*12-10)})}}if(!options.length)return {kind:'charge'};let chosen;if(level==='easy'){let possible=options.filter(x=>x.score>0);chosen=shuffle(possible.length?possible:options)[0]}else{options.forEach(x=>x.score+=level==='normal'?pick(17):pick(5));chosen=options.sort((a,b)=>b.score-a.score)[0]}if(chosen.a.kind==='switch')p.lastSwap=r.round;return chosen.a}
function botReplace(r){if(r.phase!=='replace'||active(r.p[1]).hp)return;let p=r.p[1],e=active(r.p[0]),alive=p.team.map((m,i)=>({m,i})).filter(x=>x.m.hp>0);if(!alive.length)return;let score=x=>Math.max(...x.m.m.map(v=>expected(r,x.m,e,v)))+x.m.hp/x.m.max*15;let next=r.bot==='easy'?shuffle(alive)[0]:alive.sort((a,b)=>score(b)-score(a))[0];swap(r,1,next.i);if(r.p.every(p=>active(p).hp>0))r.phase='battle'}
function view(r,i){let me=r.p[i],other=r.p[1-i];return {code:r.code,story:r.story??null,allowRare:r.allowRare,allowGiant:r.allowGiant,bot:r.bot||null,npc:r.npc||null,teamSize:r.teamSize||6,phase:r.phase,round:r.round,weather:r.weather||null,winner:r.winner,seat:i,seq:r.seq,events:r.events,log:r.log,me:{name:me.name,avatar:me.avatar,team:me.team.map(m=>({...m,stats:effectiveStats(m),speed:stat(m,5)})),active:me.active,used:me.used,side:me.side,ready:!!me.action,rematch:!!me.rematch},other:other?{name:other.name,avatar:other.avatar,team:r.phase==='lobby'?[]:other.team.map(({m,s,...rest})=>({...rest,speed:stat({...rest,s},5),stats:effectiveStats({...rest,s})})),active:other.active,side:other.side,ready:!!other.action,selected:other.team.length===(r.teamSize||6),rematch:!!other.rematch}:null}}
const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))};function assert(ok,msg){if(!ok)throw Error(msg)}
async function api(req,res,url){let body={};if(req.method==='POST'){let chunks='',n=0;for await(const c of req){n+=c.length;if(n>16000)throw Error('请求过大');chunks+=c}body=JSON.parse(chunks||'{}')}let op=url.pathname.slice(5);if(op==='dex')return send(res,200,dex);if(op==='create'||op==='train'){let code;do{code=String(100000+pick(900000))}while(rooms.has(code));let p=player(body.name,0),r={code,p:[p],phase:'lobby',round:1,winner:null,log:[],events:[],seq:0,updated:Date.now()};r.teamSize=[3,4,6].includes(body.size)?body.size:6;r.allowRare=body.allowRare===true||op==='train';r.allowGiant=body.allowGiant!==false;if(op==='train'){r.story=Number.isInteger(body.story)&&body.story>=0&&body.story<8?body.story:null;const npc=r.story!==null?Object.values(V31NPCS)[r.story]:Object.hasOwn(V31NPCS,body.npc)?V31NPCS[body.npc]:null;r.npc=r.story!==null?null:npc?.id||null;r.teamSize=npc?.size||6;r.bot=npc?.level||(Object.hasOwn(botLevels,body.level)?body.level:'normal');let ai=player(r.story!=null?['阿岚','沫','陶叔','弥','苏','凛','简','远'][r.story]:npc?.name||('人机 · '+botLevels[r.bot]),1);botTeam(ai,r.bot,npc);r.p.push(ai)}rooms.set(code,r);return send(res,200,{code,token:p.token})}let code=String(body.code||url.searchParams.get('code')||''),r=rooms.get(code);assert(r,'房间不存在或已过期');if(op==='join'){assert(r.p.length===1,'房间已满');let p=player(body.name,1);r.p.push(p);return send(res,200,{code,token:p.token})}let i=r.p.findIndex(p=>p.token===(body.token||url.searchParams.get('token')));assert(i>=0,'身份验证失败');let p=r.p[i];r.updated=Date.now();if(op==='state')return send(res,200,view(r,i));if(op==='team'){assert(r.phase==='lobby','对战已开始');let team=body.team;assert(Array.isArray(team)&&team.length===(r.teamSize||6)&&new Set(team.map(x=>x.id)).size===(r.teamSize||6),'请选择 '+(r.teamSize||6)+' 只不同精灵');if(!r.bot)assert(team.filter(x=>(dex.find(d=>d.id===x.id)?.bst||0)>=670).length<=1,'每队最多1只种族值670及以上的精灵');p.team=team.map(x=>{let d=dex.find(z=>z.id===x.id);assert(d&&Array.isArray(x.moves)&&x.moves.length===4&&new Set(x.moves).size===4&&x.moves.every(k=>Number.isInteger(k)&&k>=0&&k<d.m.length),'每只精灵必须配置四个不同招式');assert(r.allowRare||d.bst<600,'该房间限制高种族值精灵');let unit=mon(d,x.moves,!r.npc&&r.story==null);if(r.story!=null&&x.pet){let a=x.pet;unit.s=unit.s.map((v,i)=>Math.round(v*(.87+Math.min(100,Math.max(1,+a.lv||1))*.009)+Math.min(31,Math.max(0,+a.iv?.[i]||0))*.3+Math.min(252,Math.max(0,+a.ev?.[i]||0))/8));unit.max=unit.hp=unit.s[0]}return unit});p.active=0;if(r.p.length===2&&r.p.every(p=>p.team.length===(r.teamSize||6))){r.phase='battle';event(r,{kind:'intro',text:`${r.p[0].name} VS ${r.p[1].name} · 决战开始！`})}}else if(op==='action'){assert(body.round===r.round,'回合已经更新');assert(['battle','replace'].includes(r.phase),'当前不能行动');assert(!p.action,'本回合已提交');let a=body.action||{},m=active(p);if(a.kind==='switch')assert(Number.isInteger(a.i)&&a.i!==p.active&&p.team[a.i]?.hp>0,'不能换上该宝可梦');if(r.phase==='replace'){assert(!m.hp&&a.kind==='switch','当前需要替换倒下的精灵');swap(r,i,a.i);if(r.p.every(p=>active(p).hp>0))r.phase='battle'}else{assert(m.hp>0,'精灵已倒下');assert(['move','charge','switch','defend'].includes(a.kind),'请选择行动');if(a.kind==='defend'){assert(m.energy>=1,'防御需要1点能量');assert(m.defenseUntil<r.round,'防御冷却中，下一回合可用');assert(!m.st.taunt,'挑衅期间不能防御')}if(a.kind==='move'){assert(Number.isInteger(a.i)&&m.m[a.i]&&m.energy>=cost(r,m,m.m[a.i],!!a.dyn&&m.m[a.i].p>0),'能量不足或招式不可用');assert(!isDefense(m.m[a.i])||m.defenseUntil<r.round,'防御冷却中，下一回合可用');assert(!isDefense(m.m[a.i])||!m.st.taunt,'挑衅期间不能防御');assert(!a.dyn||m.m[a.i].p>0,'只有攻击招式可以触发极巨化');assert(!a.dyn||r.allowGiant,'房间禁止极巨化');assert(!a.dyn||(!p.used&&!m.dyn),'不能再次极巨化')}p.action={kind:a.kind,i:a.i,dyn:a.kind==='move'&&!!a.dyn};if(r.bot)r.p[1].action=botAction(r);if(r.p.every(p=>p.action)){resolve(r);if(r.bot)botReplace(r)}}}else if(op==='rematch'){assert(r.phase==='end','对战尚未结束');p.rematch=true;if(r.bot)r.p[1].rematch=true;if(r.p.every(p=>p.rematch)){r.p.forEach(p=>{p.team=[];p.active=0;p.used=false;p.action=null;p.rematch=false;p.side={}});r.phase='lobby';r.round=1;r.winner=null;r.weather=null;r.log=[];r.events=[];if(r.bot)botTeam(r.p[1],r.bot,V31NPCS[r.npc]||null)}}else throw Error('未知操作');return send(res,200,view(r,i))}
const server=http.createServer(async(req,res)=>{try{let url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/'))return await api(req,res,url);let file=url.pathname==='/'?'index.html':url.pathname.slice(1);if(!['index.html','app.js','style.css','battle.mp3'].includes(file)){res.writeHead(404);return res.end('Not found')}let fp=path.join(__dirname,'public',file);if(!fs.existsSync(fp)){res.writeHead(404);return res.end('Not found')}if(file==='battle.mp3'){const size=fs.statSync(fp).size,headers={'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Cache-Control':'no-cache'};let start=0,end=size-1,code=200;const range=req.headers.range;if(range){const m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{...headers,'Content-Range':`bytes */${size}`});return res.end()}if(!m[1])start=Math.max(0,size-Number(m[2]));else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]))}if(start>=size||start>end){res.writeHead(416,{...headers,'Content-Range':`bytes */${size}`});return res.end()}code=206;headers['Content-Range']=`bytes ${start}-${end}/${size}`}headers['Content-Length']=end-start+1;res.writeHead(code,headers);if(req.method==='HEAD')return res.end();return fs.createReadStream(fp,{start,end}).pipe(res)}let data=fs.readFileSync(fp);res.writeHead(200,{'Content-Type':file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.js')?'text/javascript; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(data)}catch(e){send(res,400,{error:e.message})}});server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('高塔竞技场 V3.5 已启动'));setInterval(()=>{for(let [k,r] of rooms)if(Date.now()-r.updated>6*3600000)rooms.delete(k)},60000).unref();
