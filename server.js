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
889 藏玛然特 格斗 92,120,115,80,115,138`;
// Custom arena move pools (not official learnsets). Every move is damaging; energy replaces PP.
const pools={火:'喷射火焰:90:S,大字爆炎:110:S:85,火焰牙:65:P:95,闪焰冲锋:120:P,热风:95:S:90,火焰拳:75:P,蓄能焰袭:50:P,火花:40:S',水:'冲浪:90:S,水炮:110:S:80,攀瀑:80:P,水流尾:90:P:90,水流喷射:40:P,水之波动:60:S,热水:80:S,水枪:40:S',草:'能量球:90:S,日光束:120:S,飞叶快刀:55:P:95,木槌:120:P,种子炸弹:80:P,终极吸取:75:S,叶刃:90:P,魔法叶:60:S',电:'十万伏特:90:S,打雷:110:S:70,雷电拳:75:P,疯狂伏特:90:P,放电:80:S,电击:40:S,雷电牙:65:P:95,伏特替换:70:S',飞行:'空气斩:75:S:95,暴风:110:S:70,勇鸟猛攻:120:P,燕返:60:P,啄钻:80:P,翅膀攻击:60:P,起风:40:S,飞翔:90:P:95',冰:'冰冻光束:90:S,暴风雪:110:S:70,冰冻拳:75:P,冰砾:40:P,冰冻牙:65:P:95,冰冻之风:55:S:95,冰锥:75:P,极光束:65:S',格斗:'近身战:120:P,波导弹:80:S,真气弹:120:S:70,劈瓦:75:P,音速拳:40:P,吸取拳:75:P,踢倒:70:P,双倍奉还:80:P',毒:'污泥炸弹:90:S,污泥波:95:S,毒击:80:P,垃圾射击:120:P:80,毒尾:50:P,毒针:40:P,毒液冲击:65:S,溶解液:40:S',地面:'地震:100:P,大地之力:90:S,十万马力:95:P:95,重踏:60:P,直冲钻:80:P:95,骨棒:65:P,泥巴射击:55:S:95,流沙地狱:55:P:85',岩石:'尖石攻击:100:P:80,岩崩:75:P:90,力量宝石:80:S,岩石封锁:60:P:95,岩石爆击:75:P:90,原始之力:60:S,击落:50:P,滚动:50:P:90',超能力:'精神强念:90:S,精神冲击:80:S,意念头锤:80:P:90,精神利刃:70:P,幻象光线:65:S,念力:50:S,神通力:80:S,精神突进:120:S:90',虫:'十字剪:80:P,虫鸣:90:S,超级角击:120:P:85,急速折返:70:P,信号光束:75:S,连斩:60:P:95,银色旋风:60:S,虫咬:60:P',幽灵:'暗影球:80:S,暗影爪:70:P,影子偷袭:40:P,潜灵奇袭:90:P,祸不单行:65:S,惊吓:40:P,暗影拳:60:P,黑夜魔影:60:S',龙:'龙之波动:85:S,龙爪:80:P,流星群:130:S:90,逆鳞:120:P,龙尾:60:P:90,龙息:60:S,龙之俯冲:100:P:75,广域破坏:60:P',恶:'恶之波动:80:S,咬碎:80:P,拍落:65:P,突袭:70:P,暗袭要害:70:P,咬住:60:P,欺诈:95:P,大声咆哮:55:S:95',钢:'加农光炮:80:S,铁头:80:P,铁尾:100:P:75,子弹拳:40:P,钢翼:70:P:90,金属爪:50:P:95,陀螺球:80:P,重磅冲撞:100:P',妖精:'月亮之力:95:S,魔法闪耀:80:S,嬉闹:90:P:90,吸取之吻:50:S,妖精之风:40:S,魅惑之声:40:S,灵魂冲击:75:P,自然之怒:90:S:90',一般:'撞击:40:P,电光一闪:40:P,泰山压顶:85:P,破坏光线:150:S:90,高速星星:60:S,终极冲击:150:P:90,头锤:70:P,劈开:70:P'};
const parse=(t,str)=>str.split(',').map(x=>{let [n,p,c,a]=x.split(':');return {n,t,p:+p,c:c==='S'?'特殊':'物理',a:+a||100,cost:+p<=60?1:+p<=85?2:+p<=100?3:+p<=120?4:5}});
const specials={25:'电/伏特攻击:120:P',6:'龙/龙之波动:85:S',9:'冰/冰冻光束:90:S',3:'地面/地震:100:P',94:'格斗/真气弹:120:S:70',448:'恶/恶之波动:80:S',445:'火/火焰牙:65:P:95',815:'火/火焰球:120:P:90',818:'水/狙击:80:S',812:'草/鼓击:80:P',887:'龙/龙箭:100:P',823:'格斗/扑击:80:P',150:'超能力/精神击破:100:S',658:'水/飞水手里剑:60:S',778:'妖精/嬉闹:90:P:90'};
// Custom PvP rules, inspired by weather / priority / stage systems.
const utility=(t,n,cost,fx,desc,priority=0)=>({t,n,cost,fx,desc,priority,p:0,c:'变化',a:100});
const util={火:[utility('火','大晴天',2,'sun','晴天5回合：火系耗能−1、伤害+25%，水系伤害−20%',1),utility('火','鬼火',2,'burn','灼伤4回合：回合末损失5%最大HP，物攻−25%')],水:[utility('水','求雨',2,'rain','雨天5回合：水系耗能−1、伤害+25%，火系伤害−20%',1),utility('水','生命水滴',2,'heal','恢复30%最大HP')],草:[utility('草','寄生种子',2,'seed','寄生4回合：每回合吸取目标最大HP的8%'),utility('草','光合作用',2,'heal','恢复30%最大HP，晴天恢复45%')],毒:[utility('毒','剧毒',2,'poison','中毒4回合：每回合损失8%最大HP')],电:[utility('电','雷暴',2,'storm','雷暴5回合：电系耗能−1、伤害+25%',1),utility('电','电磁波',2,'para','麻痹3回合：速度减半')],冰:[utility('冰','雪景',2,'snow','雪天5回合：冰系耗能−1、伤害+25%',1),utility('冰','寒气侵袭',2,'weak','虚弱3回合：造成伤害−25%')],岩石:[utility('岩石','沙暴',2,'sand','沙暴5回合：岩石、地面、钢系耗能−1，其他系每回合损失4%HP',1)],地面:[utility('地面','沙暴',2,'sand','沙暴5回合：岩石、地面、钢系耗能−1，其他系每回合损失4%HP',1)],幽灵:[utility('幽灵','诅咒',2,'weak','虚弱3回合：造成伤害−25%')],恶:[utility('恶','挑衅',2,'taunt','封锁变化招式2回合',1)],超能力:[utility('超能力','冥想',2,'focus','特攻、特防各提升1级')],格斗:[utility('格斗','健美',2,'bulk','物攻、物防各提升1级')],钢:[utility('钢','铁壁',2,'guard','物防提升2级')],龙:[utility('龙','龙之舞',2,'dance','物攻、速度各提升1级')],虫:[utility('虫','蝶舞',3,'quiver','特攻、特防、速度各提升1级')],飞行:[utility('飞行','顺风',2,'speed','速度提升2级')],妖精:[utility('妖精','治愈铃声',2,'clean','清除自身异常状态')],一般:[]};
const common=[utility('一般','剑舞',2,'atk','物攻提升2级'),utility('一般','蓄力冥想',2,'spatk','特攻提升2级'),utility('一般','守住',1,'shield','本回合受到伤害−70%',3),utility('一般','休养',2,'heal','恢复30%最大HP'),utility('一般','净化',2,'clean','清除自身异常状态',1),utility('一般','虚弱光环',2,'weak','虚弱3回合：造成伤害−25%'),utility('一般','破除强化',2,'dispel','清除对方正向强化等级'),utility('一般','能量回流',1,'energy','额外恢复4点能量'),utility('一般','防控结界',2,'ward','3回合免疫新异常状态',2)];
const weatherNames={sun:'晴天',rain:'雨天',storm:'雷暴',snow:'雪天',sand:'沙暴'};
const weatherTypes={sun:['火'],rain:['水'],storm:['电'],snow:['冰'],sand:['岩石','地面','钢']};
const quick=new Set(['电光一闪','水流喷射','音速拳','冰砾','影子偷袭','子弹拳','突袭','飞水手里剑']);
const secondary={'污泥炸弹':['poison',30],'污泥波':['poison',10],'毒击':['poison',30],'喷射火焰':['burn',10],'热水':['burn',30],'十万伏特':['para',10],'打雷':['para',30],'冰冻光束':['weak',10],'冰冻之风':['weak',100]};
const dex=rows.split('\n').map(row=>{let [id,n,ts,bs]=row.split(' '),t=ts.split('/'),b=bs.split(',').map(Number);id=+id;let s=b.map((x,i)=>x+(i===0?75:20)),a=specials[id]?.split('/'),m=[...(a?parse(a[0],a[1]):[]),...parse(t[0],pools[t[0]]).slice(0,t.length===2?5:8),...(t[1]?parse(t[1],pools[t[1]]).slice(0,4):[]),...parse('一般',pools.一般),...parse('幽灵','暗影球:80:S'),...parse('冰','冰冻光束:90:S'),...parse('格斗','劈瓦:75:P')];m=m.filter((v,i)=>m.findIndex(x=>x.n===v.n)===i).slice(0,10);m=[...m,...t.flatMap(k=>util[k]||[]),...common,...t.flatMap(k=>parse(k,pools[k]))].filter((v,i,a)=>a.findIndex(x=>x.n===v.n)===i).map(v=>({...v,priority:v.priority??(quick.has(v.n)?1:0),desc:v.desc||((secondary[v.n]?`${secondary[v.n][1]}%概率附加${({poison:'中毒',burn:'灼伤',para:'麻痹',weak:'虚弱'})[secondary[v.n][0]]}。`:'' )+(quick.has(v.n)?'先手+1。':'')||'造成属性伤害')}));return {id,n,t,b,s,bst:b.reduce((a,v)=>a+v,0),m}});
const rooms=new Map(),pick=n=>crypto.randomInt(n),token=()=>crypto.randomBytes(18).toString('hex');
const player=(name,seat)=>({name:String(name||'训练家').trim().slice(0,16)||'训练家',avatar:seat,token:token(),team:[],active:0,used:false,action:null});
const active=p=>p.team[p.active];const effective=(t,types)=>types.reduce((v,k)=>{let a=chart[t]||[];return v*((a[2]||[]).includes(k)?0:(a[0]||[]).includes(k)?2:(a[1]||[]).includes(k)?.5:1)},1);
function add(r,msg){r.log.push(msg);if(r.log.length>100)r.log.shift()}
function snap(r){return r.p.map(p=>({active:p.active,team:p.team.map(({id,n,t,hp,max,energy,dyn,s,st,stages,ward,shield})=>({id,n,t,hp,max,energy,dyn,st,stages,ward,shield,speed:s[5]}))}))}
function event(r,e){r.seq++;r.events.push({...e,seq:r.seq,round:r.round,weather:r.weather?{...r.weather}:null,snap:JSON.parse(JSON.stringify(snap(r)))});if(r.events.length>50)r.events.shift();add(r,e.text)}
function mon(d,m){return {...d,m:m.map(i=>d.m[i]),hp:d.s[0],max:d.s[0],energy:10,dyn:0,st:{},stages:[0,0,0,0,0,0],ward:0,shield:false}}
function endDyn(m){if(m.dyn){m.hp=Math.min(m.s[0],Math.ceil(m.hp*m.s[0]/m.max));m.max=m.s[0];m.dyn=0}}
function swap(r,i,j){let p=r.p[i],old=active(p);endDyn(old);old.stages.fill(0);delete old.st.seed;old.shield=false;old.ward=0;p.active=j;event(r,{kind:'switch',seat:i,text:`${p.name} 派出了 ${active(p).n}！`})}
function finish(r){let alive=r.p.map(p=>p.team.some(m=>m.hp>0));if(alive.every(Boolean))return false;r.phase='end';r.winner=alive[0]?0:alive[1]?1:-1;event(r,{kind:'end',text:r.winner<0?'双方战平！':`${r.p[r.winner].name} 赢得了竞技场的荣耀！`});return true}
const labels={poison:'中毒',burn:'灼伤',seed:'寄生',weak:'虚弱',para:'麻痹',taunt:'挑衅'};
const duration={poison:4,burn:4,seed:4,weak:3,para:3,taunt:2};
const stat=(m,i)=>m.s[i]*(m.stages[i]>=0?(2+m.stages[i])/2:2/(2-m.stages[i]))*(i===5&&m.st.para?.5:1);
function cost(r,m,mv,giant=false){return Math.max(1,mv.cost-(weatherTypes[r.weather?.kind]?.includes(mv.t)?1:0)-(giant||m.dyn?1:0))}
function status(m,k){if(m.dyn||m.ward||k==='poison'&&(m.t.includes('毒')||m.t.includes('钢'))||k==='burn'&&m.t.includes('火')||k==='seed'&&m.t.includes('草')||k==='para'&&m.t.includes('电'))return false;m.st[k]=Math.max(m.st[k]||0,duration[k]);return true}
function heal(m,n){let h=Math.min(m.max-m.hp,Math.floor(m.max*n));m.hp+=h;return h}
function boost(m,indices,n){for(let i of indices)m.stages[i]=Math.max(-3,Math.min(3,m.stages[i]+n))}
function attack(r,i,a){let p=r.p[i],m=active(p),e=active(r.p[1-i]);if(!m.hp||!e.hp)return;let mv=m.m[a.i],c=cost(r,m,mv);if(m.energy<c){event(r,{kind:'status',seat:i,text:`${m.n} 能量不足，招式失败！`});return}m.energy-=c;if(mv.fx){let f=mv.fx,msg=mv.desc;if(m.st.taunt){msg='受挑衅影响，变化招式失败！'}else if(weatherNames[f]){r.weather={kind:f,left:5}}else if(labels[f]){msg=status(e,f)?`${e.n} 陷入${labels[f]}！`:`${e.n} 免疫该状态！`}else if(f==='heal'){msg=`恢复 ${heal(m,mv.n==='光合作用'&&r.weather?.kind==='sun'?.45:.3)} HP`}else if(f==='clean'){m.st={};msg='清除了自身异常状态'}else if(f==='shield'){m.shield=true}else if(f==='ward'){m.ward=3}else if(f==='dispel'){e.stages=e.stages.map(v=>Math.min(0,v));msg='清除了对手正向强化'}else if(f==='energy'){m.energy=Math.min(10,m.energy+4)}else{let q={focus:[[3,4],1],bulk:[[1,2],1],guard:[[2],2],dance:[[1,5],1],quiver:[[3,4,5],1],speed:[[5],2],atk:[[1],2],spatk:[[3],2]}[f];if(q)boost(m,...q)}event(r,{kind:'status',seat:i,type:mv.t,move:mv.n,text:`${m.n} 使用了 ${mv.n}！ ${msg}`});return}let giant=m.dyn>0,power=giant?Math.min(150,Math.max(90,mv.p+30)):mv.p,name=giant?'极巨·'+mv.t+'冲击':mv.n;let eff=effective(mv.t,e.t),miss=!giant&&pick(100)>=mv.a,crit=!miss&&eff>0&&pick(24)===0,damage=0,extra='';if(!miss&&eff){let atk=stat(m,mv.c==='特殊'?3:1),def=stat(e,mv.c==='特殊'?4:2),w=r.weather?.kind,wm=weatherTypes[w]?.includes(mv.t)&&w!=='sand'?1.25:((w==='sun'&&mv.t==='水')||(w==='rain'&&mv.t==='火'))?.8:1;damage=Math.max(1,Math.floor((Math.floor(22*power*atk/def/50)+2)*(m.t.includes(mv.t)?1.5:1)*eff*(85+pick(16))/100*(crit?1.5:1)*wm*(m.st.weak?.75:1)*(m.st.burn&&mv.c==='物理'?.75:1)*(e.shield?.3:1)*(e.dyn?.85:1)));damage=Math.min(e.hp,damage);e.hp-=damage;let sec=secondary[mv.n];if(e.hp&&sec&&pick(100)<sec[1]&&status(e,sec[0]))extra=` ${e.n}陷入${labels[sec[0]]}！`;if(giant&&e.hp&&['火','水','电','冰'].includes(mv.t)){let k={火:'sun',水:'rain',电:'storm',冰:'snow'}[mv.t];r.weather={kind:k,left:5};extra+=` 天气变为${weatherNames[k]}！`}}let result=miss?'招式没有命中！':!eff?'没有效果！':eff>1?`效果绝佳！ ×${eff}`:eff<1?`效果不太好… ×${eff}`:'';event(r,{kind:'attack',seat:i,type:mv.t,move:name,damage,miss,eff,result,crit,text:`${m.n} 使用了 ${name}！ ${result}${crit?' 击中要害！':''}${damage?' −'+damage+' HP':''}${extra}${!e.hp?' '+e.n+' 倒下了！':''}`})}
function residual(r){for(let i=0;i<2;i++){let m=active(r.p[i]),e=active(r.p[1-i]);if(m.hp){for(let [k,rate] of [['poison',.08],['burn',.05],['seed',.08]])if(m.st[k]&&m.hp){let d=Math.min(m.hp,Math.max(1,Math.floor(m.max*rate)));m.hp-=d;if(k==='seed'&&e.hp)e.hp=Math.min(e.max,e.hp+d);event(r,{kind:'status',seat:i,text:`${m.n} 受到${labels[k]}影响，损失${d} HP${k==='seed'?'（对手吸取）':''}`})}if(m.hp&&r.weather?.kind==='sand'&&!m.t.some(t=>weatherTypes.sand.includes(t))){let d=Math.min(m.hp,Math.max(1,Math.floor(m.max*.04)));m.hp-=d;event(r,{kind:'status',seat:i,text:`${m.n} 受到沙暴伤害 −${d} HP`})}}for(let k of Object.keys(m.st))if(--m.st[k]<=0)delete m.st[k];if(m.ward)m.ward--;m.shield=false;if(m.dyn){if(m.dyn===1){endDyn(m);event(r,{kind:'normal',seat:i,text:`${m.n} 恢复了原来的大小。`})}else m.dyn--}r.p[i].action=null}if(r.weather&&--r.weather.left<=0){let n=weatherNames[r.weather.kind];r.weather=null;event(r,{kind:'status',seat:0,text:`${n}结束了！`})}}
function resolve(r){let acts=r.p.map(p=>p.action),order=[0,1];const priority=i=>acts[i].kind==='switch'?10:acts[i].kind==='move'?(active(r.p[i]).m[acts[i].i].priority||0):0;let delta=priority(1)-priority(0)||stat(active(r.p[1]),5)-stat(active(r.p[0]),5);if(delta>0||(!delta&&pick(2)))order.reverse();for(let i of order){let p=r.p[i],m=active(p),a=acts[i];if(a.kind==='switch'){swap(r,i,a.i);continue}if(!m.hp||!active(r.p[1-i]).hp)continue;if(a.kind==='charge'){let gain=Math.min(3,10-m.energy);m.energy+=gain;event(r,{kind:'charge',seat:i,text:`${m.n} 聚集能量！ +${gain} 能量`});continue}if(a.dyn){p.used=true;m.dyn=3;m.max=Math.round(m.s[0]*1.5);m.hp=Math.min(m.max,Math.round(m.hp*m.max/m.s[0]));m.st={};event(r,{kind:'dyn',seat:i,text:`${m.n} 极巨化！HP×1.5、减伤15%、耗能−1、免疫异常！`})}attack(r,i,a)}residual(r);if(finish(r))return;r.round++;r.phase=r.p.some(p=>!active(p).hp)?'replace':'battle';add(r,`—— 第 ${r.round} 回合 ——`)}
// Training opponent uses only the current public battle position, never the player's pending action.
const botLevels={easy:'入门',normal:'标准',hard:'进阶'};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function botTeam(p,level){let pool=shuffle(dex.filter(d=>level!=='easy'||d.bst<=540)),selected=[],seen=new Set();for(let d of pool){if(!seen.has(d.t[0])){selected.push(d);seen.add(d.t[0])}if(selected.length===6)break}p.team=selected.map(d=>{let hits=d.m.map((v,i)=>({v,i})).filter(x=>x.v.p),rank=x=>x.v.p*x.v.a/100*(d.t.includes(x.v.t)?1.5:1)*d.s[x.v.c==='物理'?1:3]/(1+.24*x.v.cost);hits.sort((a,b)=>rank(b)-rank(a));let choices=[hits[0].i];let alt=hits.find(x=>!choices.includes(x.i)&&x.v.t!==hits[0].v.t)||hits[1];choices.push(alt.i);let cheap=hits.find(x=>!choices.includes(x.i)&&x.v.cost<=2)||hits.find(x=>!choices.includes(x.i));choices.push(cheap.i);let utility=d.m.map((v,i)=>({v,i})).filter(x=>x.v.fx&&['heal','sun','rain','storm','snow','sand','seed','poison','weak','burn','focus','dance','quiver','atk','spatk','energy','clean','bulk','ward','dispel'].includes(x.v.fx));let fourth=level==='easy'?hits.find(x=>!choices.includes(x.i)):shuffle(utility)[0]||hits.find(x=>!choices.includes(x.i));choices.push(fourth.i);return mon(d,choices)});p.active=0;p.used=false;p.action=null;p.lastSwap=-99}
function expected(r,m,e,v,giant=false){if(!v.p)return 0;let w=r.weather?.kind,power=giant||m.dyn?Math.min(150,Math.max(90,v.p+30)):v.p;return (22*power*stat(m,v.c==='特殊'?3:1)/stat(e,v.c==='特殊'?4:2)/50+2)*(m.t.includes(v.t)?1.5:1)*effective(v.t,e.t)*.925*(giant||m.dyn?1:v.a/100)*(weatherTypes[w]?.includes(v.t)&&w!=='sand'?1.25:(w==='sun'&&v.t==='水'||w==='rain'&&v.t==='火')?.8:1)*(m.st.weak?.75:1)*(m.st.burn&&v.c==='物理'?.75:1)*(e.dyn?.85:1)}
function utilityScore(r,m,e,v){let f=v.fx;if(m.st.taunt)return -99;if(weatherNames[f])return r.weather?.kind===f?0:m.m.some(x=>x.p&&weatherTypes[f]?.includes(x.t))?20:4;if(labels[f]){if(e.st[f]||e.dyn||e.ward||f==='poison'&&e.t.some(t=>['毒','钢'].includes(t))||f==='burn'&&e.t.includes('火')||f==='seed'&&e.t.includes('草')||f==='para'&&e.t.includes('电'))return -99;return ({poison:24,seed:32,burn:20,weak:22,para:17,taunt:12})[f]||10}if(f==='heal')return (1-m.hp/m.max)*55;if(f==='clean')return Object.keys(m.st).length*23;if(f==='energy')return m.energy<=5?30:2;if(f==='ward')return !m.ward?13:0;if(f==='dispel')return e.stages.reduce((a,x)=>a+Math.max(0,x),0)*12;if(f==='shield')return 3;let q={focus:[3,4],bulk:[1,2],guard:[2],dance:[1,5],quiver:[3,4,5],speed:[5],atk:[1],spatk:[3]}[f];return q&&m.hp/m.max>.4?q.reduce((a,i)=>a+(m.stages[i]<3?12:0),0):0}
function botAction(r){let p=r.p[1],m=active(p),e=active(r.p[0]),level=r.bot,options=[];for(let [i,v] of m.m.entries()){let giant=level!=='easy'&&!p.used&&!m.dyn&&v.p>0&&effective(v.t,e.t)>0&&(m.hp/m.max<.65||e.dyn||r.round>=4);if(m.energy<cost(r,m,v,giant))continue;let damage=expected(r,m,e,v,giant),score=v.p?Math.min(e.hp,damage)+(damage>=e.hp?34:0)-cost(r,m,v,giant)*2+(v.priority&&stat(m,5)<stat(e,5)?6:0):utilityScore(r,m,e,v);options.push({a:{kind:'move',i,dyn:giant},score})}if(m.energy<10)options.push({a:{kind:'charge'},score:m.energy<=2?36:m.energy<=4?20:2});if(level==='hard'&&r.round-p.lastSwap>=3&&!m.dyn){let bestHit=x=>Math.max(0,...x.m.map(v=>expected(r,x,e,v))),weakest=x=>Math.max(...e.t.map(t=>effective(t,x.t)));for(let [i,x] of p.team.entries())if(i!==p.active&&x.hp>0&&x.energy>=2){let gain=bestHit(x)-bestHit(m),def=weakest(m)-weakest(x);if(def>0&&gain>0||gain>45&&def>=0)options.push({a:{kind:'switch',i},score:Math.max(0,gain*.65+def*12-10)})}}if(!options.length)return {kind:'charge'};let chosen;if(level==='easy'){let possible=options.filter(x=>x.score>0);chosen=shuffle(possible.length?possible:options)[0]}else{options.forEach(x=>x.score+=level==='normal'?pick(17):pick(5));chosen=options.sort((a,b)=>b.score-a.score)[0]}if(chosen.a.kind==='switch')p.lastSwap=r.round;return chosen.a}
function botReplace(r){if(r.phase!=='replace'||active(r.p[1]).hp)return;let p=r.p[1],e=active(r.p[0]),alive=p.team.map((m,i)=>({m,i})).filter(x=>x.m.hp>0);if(!alive.length)return;let score=x=>Math.max(...x.m.m.map(v=>expected(r,x.m,e,v)))+x.m.hp/x.m.max*15;let next=r.bot==='easy'?shuffle(alive)[0]:alive.sort((a,b)=>score(b)-score(a))[0];swap(r,1,next.i);if(r.p.every(p=>active(p).hp>0))r.phase='battle'}
function view(r,i){let me=r.p[i],other=r.p[1-i];return {code:r.code,bot:r.bot||null,phase:r.phase,round:r.round,weather:r.weather||null,winner:r.winner,seat:i,seq:r.seq,events:r.events,log:r.log,me:{name:me.name,avatar:me.avatar,team:me.team,active:me.active,used:me.used,ready:!!me.action,rematch:!!me.rematch},other:other?{name:other.name,avatar:other.avatar,team:r.phase==='lobby'?[]:other.team.map(({m,s,...rest})=>({...rest,speed:s[5]})),active:other.active,ready:!!other.action,selected:other.team.length===6,rematch:!!other.rematch}:null}}
const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))};function assert(ok,msg){if(!ok)throw Error(msg)}
async function api(req,res,url){let body={};if(req.method==='POST'){let chunks='',n=0;for await(const c of req){n+=c.length;if(n>16000)throw Error('请求过大');chunks+=c}body=JSON.parse(chunks||'{}')}let op=url.pathname.slice(5);if(op==='dex')return send(res,200,dex);if(op==='create'||op==='train'){let code;do{code=String(100000+pick(900000))}while(rooms.has(code));let p=player(body.name,0),r={code,p:[p],phase:'lobby',round:1,winner:null,log:[],events:[],seq:0,updated:Date.now()};if(op==='train'){r.bot=Object.hasOwn(botLevels,body.level)?body.level:'normal';let ai=player('人机 · '+botLevels[r.bot],1);botTeam(ai,r.bot);r.p.push(ai)}rooms.set(code,r);return send(res,200,{code,token:p.token})}let code=String(body.code||url.searchParams.get('code')||''),r=rooms.get(code);assert(r,'房间不存在或已过期');if(op==='join'){assert(r.p.length===1,'房间已满');let p=player(body.name,1);r.p.push(p);return send(res,200,{code,token:p.token})}let i=r.p.findIndex(p=>p.token===(body.token||url.searchParams.get('token')));assert(i>=0,'身份验证失败');let p=r.p[i];r.updated=Date.now();if(op==='state')return send(res,200,view(r,i));if(op==='team'){assert(r.phase==='lobby','对战已开始');let team=body.team;assert(Array.isArray(team)&&team.length===6&&new Set(team.map(x=>x.id)).size===6,'请选择六只不同精灵');p.team=team.map(x=>{let d=dex.find(z=>z.id===x.id);assert(d&&Array.isArray(x.moves)&&x.moves.length===4&&new Set(x.moves).size===4&&x.moves.every(k=>Number.isInteger(k)&&k>=0&&k<d.m.length),'每只精灵必须配置四个不同招式');return mon(d,x.moves)});p.active=0;if(r.p.length===2&&r.p.every(p=>p.team.length===6)){r.phase='battle';event(r,{kind:'intro',text:`${r.p[0].name} VS ${r.p[1].name} · 决战开始！`})}}else if(op==='action'){assert(body.round===r.round,'回合已经更新');assert(['battle','replace'].includes(r.phase),'当前不能行动');assert(!p.action,'本回合已提交');let a=body.action||{},m=active(p);if(a.kind==='switch')assert(Number.isInteger(a.i)&&a.i!==p.active&&p.team[a.i]?.hp>0,'不能换上该宝可梦');if(r.phase==='replace'){assert(!m.hp&&a.kind==='switch','当前需要替换倒下的精灵');swap(r,i,a.i);if(r.p.every(p=>active(p).hp>0))r.phase='battle'}else{assert(m.hp>0,'精灵已倒下');assert(['move','charge','switch'].includes(a.kind),'请选择行动');if(a.kind==='move'){assert(Number.isInteger(a.i)&&m.m[a.i]&&m.energy>=cost(r,m,m.m[a.i],!!a.dyn),'能量不足或招式不可用');assert(!a.dyn||(!p.used&&!m.dyn),'不能再次极巨化')}p.action={kind:a.kind,i:a.i,dyn:a.kind==='move'&&!!a.dyn};if(r.bot)r.p[1].action=botAction(r);if(r.p.every(p=>p.action)){resolve(r);if(r.bot)botReplace(r)}}}else if(op==='rematch'){assert(r.phase==='end','对战尚未结束');p.rematch=true;if(r.bot)r.p[1].rematch=true;if(r.p.every(p=>p.rematch)){r.p.forEach(p=>{p.team=[];p.active=0;p.used=false;p.action=null;p.rematch=false});r.phase='lobby';r.round=1;r.winner=null;r.weather=null;r.log=[];r.events=[];if(r.bot)botTeam(r.p[1],r.bot)}}else throw Error('未知操作');return send(res,200,view(r,i))}
const server=http.createServer(async(req,res)=>{try{let url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/'))return await api(req,res,url);let file=url.pathname==='/'?'index.html':url.pathname.slice(1);if(!['index.html','app.js','style.css','battle.mp3'].includes(file)){res.writeHead(404);return res.end('Not found')}let fp=path.join(__dirname,'public',file);if(!fs.existsSync(fp)){res.writeHead(404);return res.end('Not found')}let data=fs.readFileSync(fp);res.writeHead(200,{'Content-Type':file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.js')?'text/javascript; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(data)}catch(e){send(res,400,{error:e.message})}});server.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('竞技场 V2.4 已启动'));setInterval(()=>{for(let [k,r] of rooms)if(Date.now()-r.updated>6*3600000)rooms.delete(k)},60000).unref();
