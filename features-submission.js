// Submission release: reproducible recorded text, local composition, no image API UI.
const REVIEW_MODE=REVIEW_BUILD||(typeof location!=='undefined'&&/^\/demo\/?$/.test(location.pathname));
const REVIEW_STEPS=[
 ['确认产品事实','展示同一只 MORI 水杯和已确认的示例规格。产品事实与创意表达分开管理。'],
 ['从讨论找到问题','切换美国与日本，查看知乎摘录与来源。中文社区讨论用于提出假设，不替代海外调研。'],
 ['同一品牌，两种表达','比较客群、当地语言文案与视觉方向。文案来自已审核的真实 API 历史结果。'],
 ['审核并带走成品','比较两地的三类素材；逐项审核后，下载 PNG 与包含引用链的 ZIP。']
];
let reviewWelcome=true;
function submissionTopbar(){return `<header class="topbar"><div class="logo"><span class="logomark">✳</span>看山出海<small>AI 出海创意工作台</small></div><nav class="submission-nav"><button class="plain" data-action="submissionabout">作品说明</button><button class="plain" data-action="guide">演示讲稿</button><span class="mode">提交演示版</span></nav></header>`}
function submissionLanding(){return `${submissionTopbar()}<main class="shell submission-home"><section class="submission-hero"><div><p class="eyebrow">MADE HERE. UNDERSTOOD EVERYWHERE.</p><h1>把一件好产品，<br>讲进不同人的生活。</h1><p class="submission-lede">面向出海中小商家的品牌创意工作台。把产品事实、知乎讨论与当地语言表达连接起来，制作可审核、可追溯的营销素材。</p><div class="submission-cta"><button class="btn" data-action="reviewstart">开始 3 分钟导览</button><button class="btn secondary" data-action="reviewresults">直接看美日成品</button></div><p class="minor">无需密钥 · 不调用生成接口 · 历史真实结果回放<br>图片由预制素材与规则排版制作，本次提交不包含实时生图。</p></div><div class="submission-display"><div class="submission-product"><img src="${esc(samplePhoto('bottle'))}" alt="MORI 示例水杯，统一产品与品牌"><span>MORI · 同一产品 / 同一品牌</span></div><div class="submission-markets"><div><span>US / 美国</span><strong>日常通勤者</strong><p>工作与城市生活的日常节奏</p></div><div><span>JP / 日本</span><strong>小空间生活者</strong><p>产品与紧凑生活空间的关系</p></div></div></div></section><section class="submission-value">${[['事实先行','容量、材质与结构来自商家确认。未知信息不自动变成卖点。'],['引用可追溯','保留原文链接、AI 概括、创意假设和待验证问题。'],['交付可审核','美日文案与三类模板物料，连同品牌规范和引用链一并导出。']].map(([title,desc])=>`<article><h2>${title}</h2><p>${desc}</p></article>`).join('')}</section><div class="note">评审模式使用独立的本地项目，不会覆盖创作者已有产品。案例品牌与规格为演示设定；参考资料与文案保留真实接口记录。</div><footer class="globalfooter">看山出海 · 知乎黑客松 S3 参赛原型</footer></main>`}
function submissionDock(){const stage=currentStage(),[title,desc]=REVIEW_STEPS[stage-1];return `<section class="submission-dock"><div><span class="eyebrow">演示 ${stage} / 4</span><h2>${title}</h2><p>${desc}</p></div><div class="submission-cta">${stage<3?`<button class="btn small" data-action="v6nav" data-stage="${stage+1}">下一步：${REVIEW_STEPS[stage][0]}</button>`:stage===3?'<button class="btn small" data-action="applyrecording">制作六张美日素材</button>':'<button class="btn secondary small" data-action="nextreview">逐张检查成品</button>'}<button class="plain" data-action="reviewhome">回到作品首页</button></div></section>`}
const submissionHeaderBase=header;
header=function(){if(!REVIEW_MODE)return submissionHeaderBase().replace('DEMO V8','提交演示版').replace('一只水杯，两种生活场景。','一只水杯，两种生活场景。').replace('体验比赛案例','体验比赛案例')+`<p class="submission-link"><a href="/demo">打开评审专用入口</a> · 不影响当前工作项目</p>`;const stage=currentStage();return `${submissionTopbar()}<main class="shell"><nav class="steps submission-steps">${['产品资料','参考洞察','美日创意','审核导出'].map((name,i)=>`<button class="step ${stage===i+1?'active':''}" data-action="v6nav" data-stage="${i+1}" ${busy||i===3&&!state.creatives.length?'disabled':''}><b>${i+1}</b>${name}</button>`).join('')}</nav><p class="submission-source">知乎真实接口历史结果 · ${esc(displayRecordedTime(RECORDED_CASE.recordedAt))} · 非本次实时调用</p>${submissionDock()}`};
// Restore the working template flow while image generation is on hold.
generate=generateTemplates;
consultV2=consultV7;
studioV3=studioV7;
const productSubmissionBase=productV2;
productV2=function(){if(!REVIEW_MODE)return productSubmissionBase().replace('选择 AI 生图时，才会把参考图和简报发送给 OpenAI。','本次提交使用本地排版制作物料。');return `<section class="submission-product-sheet"><div class="panel"><div class="productstage"><img src="${esc(state.photo)}" alt="MORI 示例产品主体"><span class="stagecaption">预制 AI 样图 · 非真实商品</span></div></div><section class="panel"><span class="featurelabel">本次案例的共同起点</span><h1>${esc(state.name)}</h1><p>两个市场使用同一件产品、同一个品牌，以及同一组事实。</p><div class="specs">${confirmedFacts().map(f=>`<p><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></p>`).join('')}</div><h2 class="wordmark">${esc(state.brand.name)}</h2><p>品牌核心色 <strong>${esc(state.brand.color)}</strong> · Everyday, considered.</p><div class="note">本案例品牌与规格为演示设定。实际工作台支持上传照片、主体分割与资料确认；评审路径固定产品与客群，便于完整回放。</div><p>这里不预设保温时长、防漏、环保或认证等未经确认的能力。</p></section></section>`};
const audienceSubmissionBase=audienceV6;
audienceV6=function(m){return REVIEW_MODE?`<section class="panel"><span class="featurelabel">本次设定的目标客群</span><h2>${esc(personaName(m))}</h2><p>${m==='US'?'从家到办公室，关注产品怎样融入出门、移动和工作的日常节奏。':'在紧凑的生活空间里，关注物品的固定位置和个人日常。'}</p><p class="minor">这是演示任务设定，不代表整个国家的消费者。切换上方市场查看另一位客群。</p></section>`:audienceSubmissionBase(m)};
const pickerSubmissionBase=marketPickerV6;
marketPickerV6=function(m){const html=pickerSubmissionBase(m);return REVIEW_MODE?html.replace(/type="checkbox"/g,'type="checkbox" disabled'):html};
const panelSubmissionBase=aiPanel;
aiPanel=function(m){const html=panelSubmissionBase(m);return REVIEW_MODE?html.replace(/<details class="connection-details">[\s\S]*?<\/details>/,''):html};
const renderSubmissionBase=render;
render=function(){if(REVIEW_MODE&&(reviewWelcome||!state.demoSession)){$('#app').innerHTML=submissionLanding();return}renderSubmissionBase()};
async function beginSubmission(results=false){
 if(busy||aiBusy||visionBusy)return;clearTimeout(saveTimer);const next=makeRecordedState(RECORDED_CASE);
 // Review storage is separate from the creator's DB; in-memory mode also works.
 if(db){try{await writeProjectRecords({current:next})}catch{db=null}}
 state=next;reviewWelcome=false;aiMessage='';mobileMarket='US';render();window.scrollTo({top:0,behavior:'smooth'});
 if(results){for(const m of activeMarkets())acceptAIDraft(m,true);await generateTemplates()}
}
const initDBBeforeSubmission=initDB;
initDB=async function(){await initDBBeforeSubmission();if(REVIEW_MODE){reviewWelcome=true;render()}};
const requestBeforeSubmission=apiRequest;
apiRequest=async function(path,body){if(REVIEW_MODE)throw Error('replay_offline');return requestBeforeSubmission(path,body)};
guide=function(){showDialog('3 分钟演示讲稿',`<h3>开场 · 20 秒</h3><p>“出海商家有产品，却未必知道怎样向不同客群表达它。看山出海把产品事实、社区参考和当地语言创意放进同一个工作台。”</p><h3>产品资料 · 25 秒</h3><p>展示 MORI 示例水杯、三项规格和统一品牌。说明真实照片支持本机分割，但示例已准备好主体；未确认性能不会加入卖点。</p><h3>参考洞察 · 40 秒</h3><p>切换美国通勤者与日本小空间生活者，展示知乎摘录与原文。强调原文观点、创意假设、待验证问题分开呈现。</p><h3>美日创意 · 50 秒</h3><p>展示英文、日文与中文释义。保留品牌，调整受众、语气和视觉方向。这是已审核的真实 API 历史结果，不是现场实时调用。</p><h3>审核交付 · 35 秒</h3><p>制作六张素材，对比同类图片，打开一张检查文案和依据；逐项审核后导出 PNG、文案、品牌规范、设计决策与引用链。</p><h3>收尾 · 10 秒</h3><p>“我们的目标，是把出海表达从一次性翻译，变成有依据、能修改、可交付的创意流程。当前图片使用模板排版，未来再完善真实市场验证与视觉生成。”</p>`)};
function submissionAbout(){showDialog('看山出海 · 作品说明',`<h3>解决什么问题</h3><p>中小商家从产品资料到海外营销表达，常需在翻译、调研、设计工具之间反复切换，创意依据也容易丢失。</p><h3>已实现</h3><p>产品资料确认；浏览器端品类建议、主体分割与裁剪；知乎参考检索与本地化文案接口；美日市场简报；三类模板物料；人工审核；带来源的 ZIP 导出。</p><h3>评审如何体验</h3><p>本入口回放 2026 年 12 月 6 日真实接口返回并经编辑审核的案例，展示完整链路，不消耗接口额度。可用“直接看美日成品”快速浏览，也可逐步体验。</p><h3>能力边界</h3><p>品类识别并不总是准确，抠图需要检查。图片为预制素材与规则排版，不是本次实时生图。知乎中文社区观点不能直接证明海外市场偏好。没有转化率、销量或用户规模的验证数据。</p>`)}
sources=function(){showDialog('来源与能力',`<p><strong>产品事实：</strong>示例品牌与规格为演示设定；用户项目由商家手动确认。</p><p><strong>知乎：</strong>已接入检索与直答接口。评审案例使用真实返回的历史记录，保留原文链接、生成时间和编辑记录，不声称现场调用。</p><p><strong>图像：</strong>上传照片可在浏览器运行 MobileNet 品类建议和 U2NETP 主体分割，结果需人工检查。样例水杯和场景为预制素材；宣传物料通过 Canvas 排版。本次提交暂不展示实时生图。</p><p><strong>市场：</strong>客群选择和创意方向是待验证假设；没有真实海外消费者或转化效果验证。</p><p>导出含来源、文案、品牌与设计依据。项目保存在当前浏览器；评审入口与工作项目使用独立存储。</p>`)};
document.addEventListener('click',async e=>{const el=e.target.closest('[data-action]');if(!el||el.disabled||busy||aiBusy)return;try{switch(el.dataset.action){case'reviewstart':await beginSubmission(false);break;case'reviewresults':await beginSubmission(true);break;case'reviewhome':reviewWelcome=true;render();window.scrollTo({top:0,behavior:'smooth'});break;case'submissionabout':submissionAbout();break}}catch{toast('演示暂未完成，可回到首页重新载入案例。')}});
