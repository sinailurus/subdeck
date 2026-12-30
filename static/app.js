/* SubDeck 前端逻辑（原生 JS，无外部依赖）
 * 结构：i18n 字典 → 工具函数 → API 封装 → 状态 → 渲染 → 表单/上传 → 设置 → 启动
 * 多语言：v1 仅中文；加英文时在 STR 里补 en 字典并把 LANG 改成可切换即可。
 */
"use strict";

/* ---------------- i18n ---------------- */
const STR = {
  zh: {
    today: "今天", tomorrow: "明天", daysLater: (n) => `${n} 天后`,
    saved: "已保存", deleted: "已删除", undoDeleted: (n) => `已删除「${n}」`, undo: "撤销", restoredOk: "已恢复",
    ratesRefreshed: "汇率已更新", ratesFail: "汇率刷新失败，请检查 NAS 网络后重试",
    settingsSaved: "设置已保存", copied: "已复制到剪贴板",
    logoInvalid: "仅支持 PNG / JPG / WebP 图片", logoTooBig: "图片不能超过 2MB",
    logoCleared: "已恢复字母头像", logoUploaded: "图标已更新",
    noRate: "部分币种暂无汇率数据，相关金额未计入统计",
    needNameAmount: "请填写名称和金额", loading: "加载中…",
    noPending: "近几天没有需要付款的订阅 🎉",
    noSubs: "还没有订阅，点「添加订阅」开始记录", noSubsHome: "还没有订阅，去「订阅」页点「添加订阅」开始记录",
    loginFail: "密码错误，请重试", logoutOk: "已退出登录",
    loginPrompt: "请输入访问密码", loginPh: "密码", loginBtn: "进入", loginFailStatic: "密码错误，请重试",
    loginErrorFail: "登录失败，请重试",
    noAuthNote: "当前未设置登录密码。建议在上方「登录密码」面板设置，保护订阅数据。",
    noPwBanner: "未设置登录密码：任何能访问本页的人都可以查看和修改数据，建议立即设置。",
    noPwGo: "去设置",
    helpLoading: "加载中…", helpLoadFail: "教程加载失败，请检查服务是否正常后重试：",
    notSynced: "未同步", docTitleSuffix: "订阅管理",
    saveFirstRebate: "请先保存订阅，再管理回收记录", rebateDeleted: "已删除",
    rebateDelFail: "删除失败：", saveFirstRebate2: "请先保存订阅，再记回收",
    rebateNeedDateAmt: "请填写回收日期和金额", rebateSaved: "回收已记入", rebateSaveFail: "记入失败：",
    subSaveFail: "保存失败：", rateStatusUpd: (d) => `上次更新：${d}。`, rateStatusNone: "尚未同步过汇率。",
    crMissingTitle2: (n) => `以下 ${n} 个币种暂未计入统计（无汇率）`, crConvert: "折算",
    crAutoTaken: "自动汇率已接管", crManual: "手动 · 不自动更新", crRemove: "移除",
    crNeedPositive: "请输入大于 0 的汇率", crSetOk: (a, b) => `已设置 1 ${a} = ${b}`, crRemoveOk: (c) => `已移除 ${c} 的手动汇率`,
    loginBgSaved: "登录页背景已更新，退出登录即可查看", loginMaskSaved: "遮罩已保存",
    loginBgUploadFail: "上传失败：", loginBgRemoved: "已删除自定义背景，恢复主题渐变",
    loginBgDelFail: "删除失败：", loginSaved: "登录页设置已保存，退出登录即可查看",
    loginIconSaved: "登录页图标已更新，退出登录即可查看",
    loginIconRemoved: "已删除登录页图标，恢复跟随品牌图标 / 首字母",
    catDelTitle: "删除分类", catExists: "分类已存在", catMax20: "自定义分类最多 20 个", catCustomLabel: "自定义 · 点击 ✕ 删除",
    catAdded: (n) => `已添加分类「${n}」`, catDeleted: (c) => `已删除分类「${c}」，已有订阅不受影响`,
    bgNoImage: "未设置背景图", themeDefaultBlue: "默认蓝",
    baseCurrencySwitched: (c) => `基准币种已切换为 ${c}，手动汇率已清空（如有请重新填写）`,
    notifySavedOn: "提醒设置已保存，将按计划自动发送", notifySavedOff: "已保存（当前未启用）",
    testMailSending: "正在发送测试邮件…",
    icsResetOk: "已重置，请用新链接重新订阅日历", icsResetFail: "重置失败，请重试",
    loadFailPrefix: "加载失败：", opFailPrefix: "操作失败：",
    exportOkSensitive: "导出成功：文件含授权码等隐私敏感信息，请妥善保管", exportOkClean: "导出成功：已剔除敏感信息",
    exportFail: "导出失败，请重试",
    importConfirm: (fn) => `导入将覆盖当前全部订阅与设置（图片以备份包为准）。\n导入前会自动留档，可一键回滚到导入前。\n\n确定导入 ${fn} ？`,
    importOkSensitive: "导入成功（备份包含敏感信息）", importOkClean: "导入成功（备份包不含敏感信息，相关设置保留本地现状）",
    importFail: "导入失败：", rollbackConfirm: "回滚将恢复到最近一次导入前的状态（回滚后存档作废）。确定？",
    rollbackOk: "已回滚到导入前", rollbackFail: "回滚失败：", loginUploadFail: "上传失败：",
    navAppearance: "外观", navLogin: "登录页", navCategories: "分类管理", navBasic: "基本设置",
    navManualRates: "手动汇率", navMail: "邮箱提醒", navRates: "汇率数据", navIcs: "日历订阅",
    navBackup: "数据备份", navAccount: "账号", navAbout: "关于",
    navPassword: "登录密码",
    pwSourceHint: "当前密码来源：", pwSourceCustom: "设置面板（本机数据目录）",
    pwSourceEnv: "环境变量 / 配置文件初始值", pwSourceNone: "未启用（仅限本机自用）",
    pwSourceFail: "读取失败",
    pwResetWarn: "重置开关（AUTH_PASSWORD_RESET）仍处于开启状态：重启后会再次清除面板内设置的密码。恢复登录后请先移除该环境变量并重启，再设置新密码。",
    pwNewLabel: "新密码（8 至 128 位）", pwNewPh: "输入新密码或点击生成",
    pwShowOff: "明文 · 关", pwShowOn: "明文 · 开", pwCopy: "复制",
    pwGenerate: "生成随机密码", pwSave: "保存新密码",
    pwLenInvalid: "密码长度需在 8 到 128 位之间",
    pwConfirmTitle: "修改登录密码",
    pwConfirmBody: "保存后所有已登录设备（包括当前设备）将退出登录，需使用新密码重新登录。确定修改？",
    pwSaved: "登录密码已更新，请使用新密码重新登录。",
    pwSaveFail: "保存失败：",
    pwCopyOk: "密码已复制到剪贴板，请立即粘贴保存。生成的随机密码只会显示一次，保存后无法查看。",
    pwCopyFail: "复制失败：当前浏览器未授权剪贴板写入。请先打开「明文」开关，手动全选密码复制。",
    pwHelpLink: "忘记密码怎么办？",
    pwHelpNote: "保存后所有已登录设备（包括当前设备）将退出登录，请使用新密码重新登录。生成的随机密码只显示一次，请妥善保存。",
    loginForgot: "忘记密码？",
    pwStrengthPrefix: "强度：", pwStrengthStrong: "强", pwStrengthMid: "中",
    pwStrengthWeak: "弱：建议 12 位以上，混合大小写、数字与符号",
    lblBase: "基准币种（统计折算用）", lblRemindDays: "提前提醒天数（待付款区）", lblLang: "界面语言 / Language",
    btnSaveSettings: "保存设置", lblThemeColor: "主题色", phCustomColor: "自定义 #RRGGBB",
    btnResetDefault: "恢复默认", lblSkin: "界面风格", skinGlass: "玻璃", skinGlassPlus: "重度玻璃",
    lblBgImage: "背景图", bgNotSet: "未设置",
    btnUploadBg: "上传自定义背景", btnDisableBg: "关闭背景图", lblMask: "遮罩浓度",
    lblAppName: "应用名称", lblBrandIcon: "品牌图标", btnUploadIcon: "上传图标", btnIconReset: "恢复默认 S",
    lblLoginTitle: "登录页标题（留空 = 跟随应用名）", lblWelcome: "欢迎语（可选，留空隐藏）",
    lblLoginBg: "背景（主题渐变 / 内置预设 / 自定义图片，预设与主应用共用）",
    bgGrad: "主题渐变", bgAurora: "极光", bgCandy: "糖果", bgSunset: "日落", bgPine: "松林", bgDeepsea: "深海", bgCustom: "自定义", bgNone: "无背景",
    btnDeleteImage: "删除图片", lblImageMask: "图片遮罩", lblLoginIcon: "登录页图标",
    btnUploadReplace: "上传/替换", btnDeleteFollow: "删除，恢复跟随", btnSaveLogin: "保存登录页设置",
    phNewCat: "输入新分类，回车或点击添加", btnAddShort: "添加",
    smtpGuideBtn: "看各邮箱获取教程", lblNotifyEnable: "启用邮箱提醒", lblNotifyEmails: "收件邮箱（多个用逗号分隔）",
    lblLeadDays: "提前天数（1-30）", lblSendHour: "每天发送时间（0-23 点）", lblSmtpHost: "SMTP 服务器",
    lblPort: "端口", lblSSL: "SSL 加密", lblSmtpUser: "发件邮箱（SMTP 用户名）", lblSmtpPass: "SMTP 授权码",
    btnSaveNotify: "保存提醒设置", btnTestNotify: "发送测试邮件", btnRefreshRates: "立即刷新汇率",
    btnCopy: "复制", btnResetIcs: "重置链接", btnExport: "导出备份包", btnImport: "导入备份包",
    btnRollback: "回滚上次导入", btnLogout: "退出登录", crMissingTitle: "以下币种暂未计入统计", crActiveTitle: "已生效",
    hintAppearance: "所有外观设置保存到服务端，手机 / 电脑 / 平板访问时自动同步，无需逐台设置。",
    hintSkin: "两档均为玻璃质感，卡片实时折射背景流动光斑：玻璃可读优先，重度玻璃更通透沉浸。",
    hintBg: "预设点击即用；上传会自动压缩（长边 ≤1920）。搭配「重度玻璃」风格：背景透过毛玻璃卡片更有层次。",
    hintAppName: "顶栏与标签页即时生效（≤12 字）。手机主屏图标名称需重新添加快捷方式后更新。",
    hintIcon: "顶栏 / 登录页 / 浏览器标签 / 主屏图标同步更换。建议方形图，≤2MB。",
    hintLogin: "登录页独立于主应用外观：标题、欢迎语与背景在此单独设置，保存后退出登录即可查看效果。背景图与欢迎语登录前公开可见，请勿使用含隐私内容的图片。浏览器标签标题仍跟随应用名。",
    hintLoginMask: "遮罩压深背景图，保证卡片文字可读；仅自定义图片时有效。",
    hintLoginIcon: "优先级：登录页图标 → 品牌图标 → 标题首字母。方形图 ≤2MB。",
    hintCategories: "为订阅表单的分类候选添加自定义条目（每个 ≤12 字，最多 20 个）。内置分类不可删除；删除自定义分类不影响已有订阅，其分类照常显示。",
    hintManualRates: "为没有自动汇率的小众币种手动指定汇率（1 单位该币种 = 多少基准币种），设置后计入统计。手动汇率不会随行情自动更新；若该币种日后出现自动汇率，自动值将接管，手动值仅作备用。",
    hintBaseChange: "更改基准币种时，手动汇率会自动清空并提示重新填写，避免用旧汇率算错账。",
    hintMail: "每天到设定时间自动检查未来", hintMailPost: "天内到期的订阅，汇总成一封邮件发送；同一账单日只提醒一次。国内邮箱（QQ / 163 等）请使用「授权码」而非登录密码。不知道授权码在哪拿？",
    hintRates: "数据来源：欧洲央行参考汇率（主源 frankfurter.dev，失败自动切换备用源，均免费）。",
    hintIcs1: "把下面的链接添加到手机/电脑的日历 App（如系统日历 → 添加订阅日历），扣费日会自动出现在日历里。",
    hintIcs2: "点击上方输入框会自动全选完整链接；推荐直接点「复制」按钮，再把完整链接粘贴到支持订阅的日历 App 中。若日历 App 不支持 URL 订阅或导入失败，可在浏览器打开链接下载 .ics 文件，再通过日历的「导入」功能一次性导入。链接长期有效，含访问令牌，等同密码，请勿公开分享；若怀疑泄露，可点下方按钮重置。",
    lastImportNote: (d, n, img) => `上次导入：${d} 的备份包 · 订阅 ${n} 条 · 图片 ${img} 张`,
    calOverviewTitle: "缴费概览",
    ovLabel7: "未来 7 天",
    ovLabel30: "未来 30 天",
    calHint: "标记为当日续费的订阅；手机格内小字为当日合计。可翻看未来 12 个月。",
    exportTitle: "导出备份包",
    exportDesc: "备份包含全部订阅、设置与图片。是否包含敏感信息（如邮箱提醒的 SMTP 授权码）？包含后在新环境导入即可直接使用，无需重新配置。",
    exportSensitive: "包含敏感信息（SMTP 授权码等）", exportGo: "导出",
    aboutAi: "本项目在开发过程中使用了 AI 辅助，版权与最终决定权归仓库所有者。",
    linkPrivacy: "隐私政策", linkTerms: "用户协议",
    hintBackup: "导出订阅与全部设置的备份包，或从备份包还原。导入为覆盖式：导入前自动留档，可一键回滚到导入前。",
    themeSaved: "主题色已更新", skinSaved: "界面风格已切换", chartSaved: "图表样式已切换",
    nameSaved: "应用名称已更新", nameInvalid: "应用名称需为 1-12 个字",
    colorInvalid: "颜色格式应为 #RRGGBB",
    bgUploaded: "背景图已更新", bgCleared: "已关闭背景图", bgTooBig: "图片不能超过 4MB",
    iconUploaded: "图标已更新", iconCleared: "已恢复默认图标",
    uploadFail: "上传失败：", noUpcoming: "未来 30 天没有扣费计划 🎉",
    catMonthly: "月合计", bgPresetSaved: "预设背景已应用",
    navDashboard: "概览", navSubs: "订阅", navCalendar: "日历", navSettings: "设置",
    paused: "已暂停", payAuto: "自动", payManual: "手动", statusActive: "活跃",
    cycle_weekly: "每周", cycle_monthly: "每月", cycle_quarterly: "每季度", cycle_semiannual: "每半年", cycle_yearly: "每年",
    thService: "服务", thAmount: "金额", thCycle: "周期", thNext: "下次扣费", thMethod: "方式", thCategory: "分类", thActions: "操作",
    searchPh: "搜索名称或分类", sortDefault: "默认排序", sortAsc: "金额 ↑", sortDesc: "金额 ↓",
    filterAll: "全部", filterPay: "付款方式", filterStatus: "订阅状态", btnAdd: "添加订阅",
    actEdit: "编辑", actPause: "暂停", actResume: "恢复", actDelete: "删除",
    actPauseTitle: "暂停（不进统计与提醒）",
    listPrice: "标价", paidLabel: "实付", rebateLabel: "回收", savePrefix: "省",
    carShared: "拼车", carSharedN: (n) => `拼车 ${n} 人`,
    perMonth: "/月", perCycle: "/期", perYear: "/年", monthlyTotalRow: "月均合计",
    fxCountPre: "外币订阅", fxCountPost: " 笔 · 月均合计",
    fxSnap: (d) => `按汇率快照 ${d}`, fxLive: "按当前汇率",
    fxNote: (n, list) => `另有 ${n} 笔外币订阅（${list}）因暂无汇率未计入，可在「设置 → 手动汇率」补录后纳入。`,
    resumedOk: (n) => `已恢复「${n}」`, pausedOk: (n) => `已暂停「${n}」，不进统计与提醒，随时可恢复`,
    actFail: "操作失败",
    settingsManualRates: "手动汇率", settingsPath: "设置",
    modalAdd: "添加订阅", modalEdit: "编辑订阅",
    fName: "名称", fNamePh: "如 Netflix、iCloud+、机房托管", fAmount: "金额", fCurrency: "币种",
    fCurrencyHint: "支持任意币种代码；无自动汇率的小众币种可在设置页手动补汇率。",
    fCycle: "周期", fNextDate: "下次扣费日", fPayMethod: "付款方式",
    payAutoCharge: "自动扣费", payManualPay: "手动付款",
    fShare: "拼车分摊（可选）", sharePerHead: "人均摊", shareOr: "或", shareMyPaid: "实付/期",
    fSharePhHead: "人数", fSharePhPaid: "金额",
    shareHint: "严格平摊填总人数（含自己）；成员出的金额不一样，直接填你实际支付的部分，实付优先于人数。",
    fRebateTitle: "回收记录",
    rebateIntro: "回收金额按计费周期摊销，冲减月均支出，并直接扣减订阅卡片上的金额。回收只作用于当前计费周期：账单日滚动开启新一轮后，往期回收自动归档，不再影响新一轮的金额。",
    rebateNotePh: "备注（如：转让给同事）", rebateAmountPh: "金额", rebateAddOne: "记一笔",
    rebateTail: "转让收入、中途退款都算回收，按计费周期摊销冲减月均成本。金额按订阅币种记。",
    rebateEmpty: "暂无回收记录", rebateDefaultNote: "回收", rebatePrevCycle: "上一周期",
    rebateCurTotal: "本周期合计", rebateCurEmpty: "本周期暂无回收",
    rebateCurFold: (n) => `本周期回收 ${n} 笔 · 合计`, rebatePastFold: (n) => `往期回收 ${n} 笔 · 合计`,
    rebateCurLabel: "本周期", rebateLoadFail: "回收记录加载失败",
    fCategory: "分类", fCategoryPh: "选择或输入", fUrl: "链接（可选）", fLogo: "图标",
    logoUpload: "上传图片", logoReset: "恢复字母头像", logoLimit: "支持 PNG / JPG / WebP，≤2MB",
    fNotes: "备注", fActive: "订阅进行中",
    fActiveHint: "取消勾选 = 暂停：不进统计与待付款提醒、从日历消失，但保留记录，随时可恢复。",
    btnDelete: "删除", btnCancel: "取消", btnSave: "保存", btnConfirm: "确认",
    statMonthly: "月均支出", statYearly: "年度支出", statActive: "活跃订阅", statPending: "即将扣费",
    statNet: "净成本", statPausedHint: (n) => `另有 ${n} 个已暂停`,
    titleNetMonthly: "扣除拼车分摊与回收后的月均成本；回收按计费周期摊销冲减",
    titleNetYearly: "扣除拼车分摊与回收后的年度成本；回收按计费周期摊销冲减",
    titleActiveCard: "点按查看活跃订阅", titlePausedHint: "点按查看已暂停订阅",
    pendingTitle: "待付款区", rateUpdatedPre: "汇率基准更新于", rateUpdatedPost: " · 欧洲央行参考汇率",
    refreshLabel: "刷新", chartTitle: "分类月度占比",
    chartBars: "条形", chartDonut: "环形", chartPie: "饼图",
    timelineTitle: "未来 30 天扣费", monthTotalShort: "月合计", netCost: "净成本",
    wd1: "一", wd2: "二", wd3: "三", wd4: "四", wd5: "五", wd6: "六", wd7: "日",
    calTodayBtn: "今天", chargesUnit: "笔续费", noCharges: "该日没有续费计划", calAriaCount: (n) => `，${n} 笔续费`,
    loadFail: "加载失败：", monthTotalLine: (n) => `本月共 ${n} 笔 · 合计`,
    catBuiltIn: "内置分类", catVideo: "视频", catMusic: "音乐", catCloud: "云服务", catSoftware: "软件",
    catNetwork: "网络", catGame: "游戏", catNews: "资讯", catShopping: "购物", catOther: "其他",
  },
  en: {
    today: "Today", tomorrow: "Tomorrow", daysLater: (n) => `${n} days later`,
    saved: "Saved", deleted: "Deleted", undoDeleted: (n) => `Deleted "${n}"`, undo: "Undo", restoredOk: "Restored",
    ratesRefreshed: "Exchange rates updated", ratesFail: "Failed to refresh rates. Check the NAS network and try again",
    settingsSaved: "Settings saved", copied: "Copied to clipboard",
    logoInvalid: "Only PNG / JPG / WebP images are supported", logoTooBig: "Image cannot exceed 2MB",
    logoCleared: "Reset to letter avatar", logoUploaded: "Icon updated",
    noRate: "Some currencies have no rate data yet; those amounts are excluded from statistics",
    needNameAmount: "Name and amount are required", loading: "Loading…",
    noPending: "No payments due in the next few days 🎉",
    noSubs: "No subscriptions yet. Click \"Add subscription\" to start tracking",
    noSubsHome: "No subscriptions yet. Go to Subscriptions and click \"Add subscription\"",
    loginFail: "Wrong password, please try again", logoutOk: "Logged out",
    loginPrompt: "Enter your access password", loginPh: "Password", loginBtn: "Enter", loginFailStatic: "Wrong password, please try again",
    loginErrorFail: "Login failed, please try again",
    noAuthNote: "Password protection is currently disabled. Set one in the panel above to protect your data.",
    noPwBanner: "No login password set: anyone who can open this page can view and change your data. Set one now.",
    noPwGo: "Set password",
    helpLoading: "Loading…", helpLoadFail: "Failed to load the guide. Check that the service is reachable and retry: ",
    notSynced: "Not synced", docTitleSuffix: "Subscriptions",
    saveFirstRebate: "Save the subscription before managing rebates", rebateDeleted: "Deleted",
    rebateDelFail: "Delete failed: ", saveFirstRebate2: "Save the subscription before adding a rebate",
    rebateNeedDateAmt: "Rebate date and amount are required", rebateSaved: "Rebate recorded", rebateSaveFail: "Failed to record: ",
    subSaveFail: "Save failed: ", rateStatusUpd: (d) => `Last updated: ${d}.`, rateStatusNone: "Rates not synced yet.",
    crMissingTitle2: (n) => `${n} ${n === 1 ? "currency" : "currencies"} not counted yet (no rates)`, crConvert: "Convert",
    crAutoTaken: "Auto rate active", crManual: "Manual - no auto update", crRemove: "Remove",
    crNeedPositive: "Enter a rate greater than 0", crSetOk: (a, b) => `1 ${a} = ${b} set`, crRemoveOk: (c) => `Manual rate for ${c} removed`,
    loginBgSaved: "Login background updated. Log out to see it", loginMaskSaved: "Mask saved",
    loginBgUploadFail: "Upload failed: ", loginBgRemoved: "Custom background removed; theme gradient restored",
    loginBgDelFail: "Delete failed: ", loginSaved: "Login page saved. Log out to see it",
    loginIconSaved: "Login icon updated. Log out to see it",
    loginIconRemoved: "Login icon removed; brand icon / initial applies again",
    catDelTitle: "Delete category", catExists: "Category already exists", catMax20: "Up to 20 custom categories", catCustomLabel: "Custom · tap ✕ to remove",
    catAdded: (n) => `Category "${n}" added`, catDeleted: (c) => `Category "${c}" deleted. Existing subscriptions unaffected`,
    bgNoImage: "No background image", themeDefaultBlue: "Default blue",
    baseCurrencySwitched: (c) => `Base currency switched to ${c}. Manual rates cleared (re-enter if any)`,
    notifySavedOn: "Reminder settings saved; emails will be sent on schedule", notifySavedOff: "Saved (currently disabled)",
    testMailSending: "Sending test email…",
    icsResetOk: "Reset done. Re-subscribe with the new link", icsResetFail: "Reset failed, please retry",
    loadFailPrefix: "Failed to load: ", opFailPrefix: "Action failed: ",
    exportOkSensitive: "Export done: the file contains SMTP credentials and other sensitive data - keep it safe", exportOkClean: "Export done: sensitive fields removed",
    exportFail: "Export failed, please retry",
    importConfirm: (fn) => `Importing overwrites all subscriptions and settings (images come from the backup).\nA snapshot is kept automatically and you can roll back.\n\nImport ${fn} ?`,
    importOkSensitive: "Import done (backup included sensitive fields)", importOkClean: "Import done (no sensitive fields in backup; local settings kept)",
    importFail: "Import failed: ", rollbackConfirm: "Rollback restores the state before the last import (the snapshot is then voided). Continue?",
    rollbackOk: "Rolled back", rollbackFail: "Rollback failed: ", loginUploadFail: "Upload failed:",
    navAppearance: "Appearance", navLogin: "Login page", navCategories: "Categories", navBasic: "General",
    navManualRates: "Manual rates", navMail: "Email reminders", navRates: "Rate data", navIcs: "Calendar feed",
    navBackup: "Backup", navAccount: "Account", navAbout: "About",
    navPassword: "Login password",
    pwSourceHint: "Current password source: ", pwSourceCustom: "Settings panel (local data folder)",
    pwSourceEnv: "Environment variable / config initial value", pwSourceNone: "Disabled (local use only)",
    pwSourceFail: "Failed to load",
    pwResetWarn: "The reset switch (AUTH_PASSWORD_RESET) is still enabled: it will clear the password set in this panel again on restart. After recovering access, remove that environment variable and restart before setting a new password.",
    pwNewLabel: "New password (8 to 128 characters)", pwNewPh: "Type a new password or click generate",
    pwShowOff: "Plaintext · off", pwShowOn: "Plaintext · on", pwCopy: "Copy",
    pwGenerate: "Generate random password", pwSave: "Save new password",
    pwLenInvalid: "Password must be 8 to 128 characters long",
    pwConfirmTitle: "Change login password",
    pwConfirmBody: "After saving, all signed-in devices (including this one) will be signed out and must sign in with the new password. Continue?",
    pwSaved: "Login password updated. Please sign in with the new password.",
    pwSaveFail: "Save failed: ",
    pwCopyOk: "Password copied to clipboard. Save it now; generated passwords are shown only once.",
    pwCopyFail: "Copy failed: clipboard write is not permitted in this browser. Turn on \"Plaintext\" and copy the password manually.",
    pwHelpLink: "Forgot your password?",
    pwHelpNote: "After saving, all signed-in devices (including this one) will be signed out and must sign in with the new password. Generated passwords are shown only once; store them safely.",
    loginForgot: "Forgot password?",
    pwStrengthPrefix: "Strength: ", pwStrengthStrong: "Strong", pwStrengthMid: "Fair",
    pwStrengthWeak: "Weak: use 12+ characters mixing letter cases, digits and symbols",
    lblBase: "Base currency (for conversion)", lblRemindDays: "Remind days ahead (due-soon list)", lblLang: "Language / 界面语言",
    btnSaveSettings: "Save settings", lblThemeColor: "Theme color", phCustomColor: "Custom #RRGGBB",
    btnResetDefault: "Reset to default", lblSkin: "Interface style", skinGlass: "Glass", skinGlassPlus: "Deep glass",
    lblBgImage: "Background image", bgNotSet: "Not set",
    btnUploadBg: "Upload custom background", btnDisableBg: "Disable background", lblMask: "Mask opacity",
    lblAppName: "App name", lblBrandIcon: "Brand icon", btnUploadIcon: "Upload icon", btnIconReset: "Reset to default S",
    lblLoginTitle: "Login title (empty = follow app name)", lblWelcome: "Welcome message (optional, empty hides it)",
    lblLoginBg: "Background (theme gradient / built-in presets / custom image; presets shared with the main app)",
    bgGrad: "Theme gradient", bgAurora: "Aurora", bgCandy: "Candy", bgSunset: "Sunset", bgPine: "Pine", bgDeepsea: "Deep Sea", bgCustom: "Custom", bgNone: "None",
    btnDeleteImage: "Delete image", lblImageMask: "Image mask", lblLoginIcon: "Login icon",
    btnUploadReplace: "Upload/replace", btnDeleteFollow: "Remove, follow brand", btnSaveLogin: "Save login page settings",
    phNewCat: "Type a new category, press Enter or click Add", btnAddShort: "Add",
    smtpGuideBtn: "See per-provider guides", lblNotifyEnable: "Enable email reminders", lblNotifyEmails: "Recipient emails (comma-separated)",
    lblLeadDays: "Days ahead (1-30)", lblSendHour: "Daily send time (0-23)", lblSmtpHost: "SMTP server",
    lblPort: "Port", lblSSL: "SSL encryption", lblSmtpUser: "Sender email (SMTP username)", lblSmtpPass: "SMTP auth code",
    btnSaveNotify: "Save reminder settings", btnTestNotify: "Send test email", btnRefreshRates: "Refresh rates now",
    btnCopy: "Copy", btnResetIcs: "Reset link", btnExport: "Export backup", btnImport: "Import backup",
    btnRollback: "Roll back last import", btnLogout: "Log out", crMissingTitle: "These currencies are not counted yet", crActiveTitle: "Active",
    hintAppearance: "All appearance settings are stored on the server and sync automatically across phone / desktop / tablet.",
    hintSkin: "Both styles are real glass that refracts the animated blobs behind: Glass favors readability, Deep glass is more immersive.",
    hintBg: "Presets apply on click; uploads are compressed automatically (long edge ≤1920). Pairs with the Deep glass style: the background shows through the frosted cards.",
    hintAppName: "Applies to the top bar and browser tab instantly (≤12 characters). The phone home-screen label updates after re-adding the shortcut.",
    hintIcon: "Applies to the top bar / login page / browser tab / home-screen icon together. Square images recommended, ≤2MB.",
    hintLogin: "The login page has its own look: title, welcome message and background are set here. Save and log out to preview. The background and welcome message are visible before login - do not use images containing private information. The browser tab title follows the app name.",
    hintLoginMask: "The mask darkens the background so card text stays readable; only applies to custom images.",
    hintLoginIcon: "Priority: login icon → brand icon → title initial. Square image ≤2MB.",
    hintCategories: "Add custom entries to the category suggestions in the subscription form (≤12 characters each, up to 20). Built-in categories cannot be deleted; deleting a custom category does not affect existing subscriptions.",
    hintManualRates: "Set a manual rate for niche currencies without automatic rates (1 unit of the currency = how much base currency); it counts toward statistics. Manual rates do not update with the market; if an automatic rate appears later it takes over, and the manual value is kept as fallback.",
    hintBaseChange: "Changing the base currency clears manual rates and asks you to re-enter them, so stale rates never cause wrong math.",
    hintMail: "Each day at the set time, subscriptions due within the next", hintMailPost: "days are collected into one email; each billing date is reminded once. Chinese providers (QQ / 163, etc.) require an auth code instead of the login password. Not sure where to find it?",
    hintRates: "Source: European Central Bank reference rates (primary frankfurter.dev, automatic fallback, all free).",
    hintIcs1: "Add the link below to a calendar app (e.g. system calendar → Add subscribed calendar) and billing dates appear automatically.",
    hintIcs2: "Clicking the field selects the full link; the Copy button is recommended. If your calendar app does not support URL subscriptions or fails to import, open the link in a browser to download the .ics file and import it once. The link works long-term and carries an access token equivalent to a password - do not share it publicly; reset it below if it leaks.",
    lastImportNote: (d, n, img) => `Last import: ${d}, ${n} subscriptions, ${img} images`,
    calOverviewTitle: "Upcoming",
    ovLabel7: "Next 7 days",
    ovLabel30: "Next 30 days",
    calHint: "Bars mark subscriptions renewing that day; on phones cells show the day total. Scroll up to 12 months ahead.",
    exportTitle: "Export backup",
    exportDesc: "The backup contains all subscriptions, settings and images. Include sensitive information (such as the SMTP auth code for email reminders)? If included, importing it in a new environment works immediately without reconfiguration.",
    exportSensitive: "Include sensitive information (SMTP auth code, etc.)", exportGo: "Export",
    aboutAi: "This project was developed with AI assistance. Copyright and final decision authority belong to the repository owner.",
    linkPrivacy: "Privacy Policy", linkTerms: "Terms of Service",
    hintBackup: "Export a backup of subscriptions and all settings, or restore from one. Imports overwrite: a snapshot is kept first so you can roll back.",
    themeSaved: "Theme color updated", skinSaved: "Interface style changed", chartSaved: "Chart style changed",
    nameSaved: "App name updated", nameInvalid: "App name must be 1-12 characters",
    colorInvalid: "Color format should be #RRGGBB",
    bgUploaded: "Background image updated", bgCleared: "Background image disabled", bgTooBig: "Image cannot exceed 4MB",
    iconUploaded: "Icon updated", iconCleared: "Reset to default icon",
    uploadFail: "Upload failed: ", noUpcoming: "No charges scheduled in the next 30 days 🎉",
    catMonthly: "Monthly total", bgPresetSaved: "Preset background applied",
    navDashboard: "Overview", navSubs: "Subscriptions", navCalendar: "Calendar", navSettings: "Settings",
    paused: "Paused", payAuto: "Auto", payManual: "Manual", statusActive: "Active",
    cycle_weekly: "Weekly", cycle_monthly: "Monthly", cycle_quarterly: "Quarterly", cycle_semiannual: "Every 6 mo", cycle_yearly: "Yearly",
    thService: "Service", thAmount: "Amount", thCycle: "Cycle", thNext: "Next charge", thMethod: "Method", thCategory: "Category", thActions: "Actions",
    searchPh: "Search name or category", sortDefault: "Default order", sortAsc: "Amount ↑", sortDesc: "Amount ↓",
    filterAll: "All", filterPay: "Payment", filterStatus: "Status", btnAdd: "Add subscription",
    actEdit: "Edit", actPause: "Pause", actResume: "Resume", actDelete: "Delete",
    actPauseTitle: "Pause (excluded from stats & reminders)",
    listPrice: "List", paidLabel: "Paid", rebateLabel: "Rebate", savePrefix: "save",
    carShared: "Shared plan", carSharedN: (n) => `Shared by ${n}`,
    perMonth: "/mo", perCycle: "/cycle", perYear: "/yr", monthlyTotalRow: "Monthly total",
    fxCountPre: "Foreign currencies", fxCountPost: " · monthly avg",
    fxSnap: (d) => `Rate snapshot ${d}`, fxLive: "By current rates",
    fxNote: (n, list) => `${n} more foreign-currency subscriptions (${list}) have no rates yet and are excluded. Add them under Settings → Manual rates.`,
    resumedOk: (n) => `Resumed "${n}"`, pausedOk: (n) => `Paused "${n}" - excluded from stats & reminders. Resume anytime.`,
    actFail: "Action failed",
    settingsManualRates: "Manual rates", settingsPath: "Settings",
    modalAdd: "Add subscription", modalEdit: "Edit subscription",
    fName: "Name", fNamePh: "e.g. Netflix, iCloud+, hosting", fAmount: "Amount", fCurrency: "Currency",
    fCurrencyHint: "Any currency code works; niche currencies without auto rates can use manual rates in Settings.",
    fCycle: "Cycle", fNextDate: "Next charge date", fPayMethod: "Payment",
    payAutoCharge: "Auto-charge", payManualPay: "Manual",
    fShare: "Carpool split (optional)", sharePerHead: "per person", shareOr: "or", shareMyPaid: "paid/cycle",
    fSharePhHead: "people", fSharePhPaid: "amount",
    shareHint: "For an even split enter the headcount (including you). If members pay different amounts, enter what you actually paid - it takes priority over headcount.",
    fRebateTitle: "Rebates",
    rebateIntro: "Rebate amounts are amortized over the billing cycle, reducing monthly spend and the amount shown on the subscription card. A rebate only applies to the current cycle: when the billing date rolls over, past rebates are archived and no longer affect the new cycle.",
    rebateNotePh: "note (e.g. transferred to a colleague)", rebateAmountPh: "amount", rebateAddOne: "Add entry",
    rebateTail: "Transfer income and mid-cycle refunds both count as rebates, amortized over the billing cycle. Amounts are recorded in the subscription currency.",
    rebateEmpty: "No rebates yet", rebateDefaultNote: "Rebate", rebatePrevCycle: "previous cycle",
    rebateCurTotal: "This cycle total", rebateCurEmpty: "No rebates this cycle",
    rebateCurFold: (n) => `This cycle: ${n} rebate(s), total`, rebatePastFold: (n) => `Past cycles: ${n} rebate(s), total`,
    rebateCurLabel: "This cycle", rebateLoadFail: "Failed to load rebates",
    fCategory: "Category", fCategoryPh: "Pick or type", fUrl: "Link (optional)", fLogo: "Icon",
    logoUpload: "Upload image", logoReset: "Reset to letter avatar", logoLimit: "PNG / JPG / WebP, ≤2MB",
    fNotes: "Notes", fActive: "Subscription active",
    fActiveHint: "Unchecking = paused: excluded from stats and payment reminders, hidden from the calendar. Records are kept and can be resumed anytime.",
    btnDelete: "Delete", btnCancel: "Cancel", btnSave: "Save", btnConfirm: "Confirm",
    statMonthly: "Monthly average", statYearly: "Yearly", statActive: "Active subscriptions", statPending: "Due soon",
    statNet: "Net cost", statPausedHint: (n) => `${n} paused`,
    titleNetMonthly: "Monthly average after carpool split and rebates; rebates are amortized over the billing cycle",
    titleNetYearly: "Yearly cost after carpool split and rebates; rebates are amortized over the billing cycle",
    titleActiveCard: "Click to view active subscriptions", titlePausedHint: "Click to view paused subscriptions",
    pendingTitle: "Due soon", rateUpdatedPre: "Rates updated", rateUpdatedPost: " · European Central Bank reference rates",
    refreshLabel: "Refresh", chartTitle: "Monthly spend by category",
    chartBars: "Bars", chartDonut: "Donut", chartPie: "Pie",
    timelineTitle: "Charges in the next 30 days", monthTotalShort: "Month total", netCost: "Net cost",
    wd1: "Mon", wd2: "Tue", wd3: "Wed", wd4: "Thu", wd5: "Fri", wd6: "Sat", wd7: "Sun",
    calTodayBtn: "Today", chargesUnit: "charges", noCharges: "No charges on this day", calAriaCount: (n) => `, ${n} charges`,
    loadFail: "Failed to load: ", monthTotalLine: (n) => `This month: ${n} charges · total`,
    catBuiltIn: "Built-in category", catVideo: "Video", catMusic: "Music", catCloud: "Cloud", catSoftware: "Software",
    catNetwork: "Network", catGame: "Games", catNews: "News", catShopping: "Shopping", catOther: "Other",
  },
};
let LANG = localStorage.getItem("subdeck-lang");
if (LANG !== "zh" && LANG !== "en") {
  const nav = (navigator.language || "zh-CN").toLowerCase();
  LANG = nav.startsWith("zh") ? "zh" : "en";
}
const t = (k, ...a) => { const d = STR[LANG] || STR.zh; const v = d[k]; return typeof v === "function" ? v(...a) : v; };
// v1.7.0：语言切换（审核要求入口置于页面右上角），切换后整页刷新保证全部文案一致
const setLang = (lang) => {
  if (lang !== "zh" && lang !== "en") return;
  localStorage.setItem("subdeck-lang", lang);
  if (lang !== LANG) { location.reload(); }
};
const LOCALE = () => LANG === "en" ? "en-US" : "zh-CN";
// 静态文案应用机制：index.html 带 data-i18n 的元素按字典填充（各模块逐步迁移时补键与属性）
function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n);
    if (v != null) el.textContent = v;
  });
  if (typeof applyTodayLabel === "function") applyTodayLabel();
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const v = t(el.dataset.i18nPh);
    if (v != null) el.placeholder = v;
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const v = t(el.dataset.i18nTitle);
    if (v != null) el.title = v;
  });
  const btn = $("#lang-toggle");
  if (btn) { btn.textContent = LANG === "zh" ? "EN" : "中文"; btn.title = LANG === "zh" ? "Switch to English" : "切换为中文"; }
}

/* 自建下拉组件：替代原生 select（弹层由系统渲染、不可主题化、移动端观感割裂）。
   options: [{val, label}]；返回 {get, set}；value 变更即时回调 onChange。 */
function buildSelect(container, opts) {
  const value0 = opts.value != null ? opts.value : (opts.options[0] && opts.options[0].val);
  const api = { value: value0 };
  const label = v => {
    const o = opts.options.find(x => x.val === v);
    return o ? o.label : (v || "");
  };
  container.classList.add("select-wrap");
  container.innerHTML = `
    <button type="button" class="select-btn" aria-haspopup="listbox">${esc(label(api.value))}</button>
    <div class="suggest" role="listbox" hidden>${opts.options.map(o =>
      `<div class="suggest-item" data-val="${esc(o.val)}">${esc(o.label)}</div>`).join("")}</div>`;
  const btn = container.querySelector(".select-btn");
  const pop = container.querySelector(".suggest");
  const set = v => {
    api.value = v;
    btn.textContent = label(v);
    if (opts.onChange) opts.onChange(v);
  };
  btn.addEventListener("click", () => { pop.hidden = !pop.hidden; });
  pop.querySelectorAll(".suggest-item").forEach(it => it.addEventListener("click", () => {
    set(it.dataset.val);
    pop.hidden = true;
  }));
  api.set = set;
  api.get = () => api.value;
  return api;
}

/* 通用确认弹窗：替代原生 confirm（系统渲染、不可主题化）。onOk 异步时按钮自动防重复点击。 */
function openConfirm(text, onOk, title) {
  $("#confirm-title").textContent = title || t("btnConfirm");
  $("#confirm-text").textContent = text;
  $("#confirm-mask").classList.remove("hidden");
  $("#confirm-ok").onclick = async () => {
    const btn = $("#confirm-ok");
    if (btn.disabled) return;
    btn.disabled = true;
    try { await onOk(); } finally { btn.disabled = false; $("#confirm-mask").classList.add("hidden"); }
  };
}

/* ---------------- 常量 ---------------- */
const PALETTE = ["#ef5350", "#ab63f6", "#5c9dff", "#26a69a", "#66bb6a",
  "#ffa726", "#ff7043", "#ec407a", "#8d6e63", "#78909c"];
const cycleLabel = (c) => t("cycle_" + c) || c;
const CYCLE_LABEL = new Proxy({}, { get: (_, k) => cycleLabel(k) });   // 兼容旧 CYCLE_LABEL[c] 写法
const CAT_KEYS = ["video", "music", "cloud", "software", "network", "game", "news", "shopping", "other"];
const CAT_LABEL = new Proxy({}, { get: (_, k) => t("cat" + k[0].toUpperCase() + k.slice(1)) || k });
const SYMBOL = { CNY: "¥", USD: "$", EUR: "€", JPY: "¥", GBP: "£", KRW: "₩", HKD: "HK$", TWD: "NT$" };
const sym = (c) => SYMBOL[c] || c + " ";

/* ---------------- 工具 ---------------- */
const $ = (sel) => document.querySelector(sel);
const fmtMoney = (v, cur) => `${sym(cur)}${Number(v).toLocaleString(LOCALE(), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
// 整数金额省略 .00（仅手机卡片小字行用，缩短宽度给名称行让位）
const fmtMoneyShort = (v, cur) => {
  const n = Number(v);
  return Number.isInteger(n)
    ? `${sym(cur)}${n.toLocaleString(LOCALE())}`
    : fmtMoney(n, cur);
};
const fmtDate = (iso) => { const d = new Date(iso + "T00:00:00"); return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, "0")}`; };
const fmtDateY = (iso) => { const d = new Date(iso + "T00:00:00"); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const dueLabel = (n) => n === 0 ? t("today") : n === 1 ? t("tomorrow") : t("daysLater", n);
const dueClass = (n) => n <= 1 ? "due-soon" : n <= 3 ? "due-warn" : "due-ok";
const catLabel = (c) => (c ? CAT_LABEL[c] || c : "—");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const hashPick = (s) => PALETTE[[...String(s)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % PALETTE.length];

/* 主题色工具：hex → HSL；图表色阶从主题色轮转派生（换主题色图表跟着变，不写死蓝紫） */
function hexToHsl(hex) {
  const m = hex.replace("#", "");
  const r = parseInt(m.slice(0, 2), 16) / 255, g = parseInt(m.slice(2, 4), 16) / 255, b = parseInt(m.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
}
function accentHsl() {
  const cur = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#4f6ef7";
  return hexToHsl(cur.startsWith("#") ? cur : "#4f6ef7");
}
function catColor(i, n) {
  const [h, s, l] = accentHsl();
  const hue = (h + i * (n > 6 ? 26 : 34)) % 360;
  const sat = Math.min(Math.max(s, 42), 68);
  const lig = Math.min(Math.max(l, 36), 56);
  return `hsl(${h + i * (n > 6 ? 26 : 34) | 0} ${sat | 0}% ${lig | 0}%)`;
}
const THEME_PRESETS = ["#7c5cff", "#e5484d", "#f59f0a", "#2f9e6e", "#0ea5a4", "#3b82f6", "#d6409f", "#8b5a2b", "#475569"];

function toast(msg, ms = 2200) {
  const el = $("#toast");
  el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(toast._tm);
  toast._tm = setTimeout(() => el.classList.add("hidden"), ms);
}

// 统一错误提示：未授权静默（由登录流程接管），其余 toast 前缀+详情
function toastErr(msgKey, err) {
  if (err.message !== "unauthorized") toast(t(msgKey) + err.message);
}

// 撤销条（v1.7.1-beta.3）：删除后 6 秒内可一键恢复；重复删除以最后一条为准
function showUndoBar(name, subId) {
  const bar = $("#undo-bar");
  $("#undo-text").textContent = t("undoDeleted", name);
  $("#btn-undo").textContent = t("undo");
  showUndoBar._id = subId;
  bar.classList.remove("hidden");
  clearTimeout(showUndoBar._tm);
  showUndoBar._tm = setTimeout(() => bar.classList.add("hidden"), 6000);
}

$("#btn-undo").addEventListener("click", async () => {
  const id = showUndoBar._id;
  if (!id) return;
  $("#undo-bar").classList.add("hidden");
  showUndoBar._id = null;
  try {
    await api(`/api/subscriptions/${id}/restore`, { method: "POST" });
    toast(t("restoredOk"));
    await refreshData(); renderAll();
  } catch (err) { toast(err.message || t("actFail")); }
});

/* ---------------- API ---------------- */
async function api(path, opts = {}) {
  const resp = await fetch(path, {
    headers: { "Accept-Language": LOCALE(), ...(opts.body instanceof FormData ? {} : { "Content-Type": "application/json" }) },
    ...opts,
    body: opts.body instanceof FormData ? opts.body : opts.body ? JSON.stringify(opts.body) : undefined,
  });
  if (resp.status === 401) { showLogin(); throw new Error("unauthorized"); }
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    // beta.10：FastAPI 422 的 detail 是数组，直接抛出会变成 "[object Object]"，提取可读文案
    const d = data.detail;
    const msg = typeof d === "string" ? d
      : Array.isArray(d) && d[0]?.msg ? d[0].msg.replace(/^Value error, /, "")
      : resp.status;
    throw new Error(String(msg));
  }
  return data;
}

/* ---------------- 状态 ---------------- */
const state = {
  me: null, settings: null, ratesInfo: null,
  subs: [], stats: null,
  payDim: null, statusDim: null,   // v1.6.14 双维筛选：null=无筛选档；付款方式循环 manual→auto，订阅状态循环 active→paused
  search: "", sort: "",
  view: "dashboard",
  cal: { ym: null, byDate: {}, selected: null },
  form: { logoFile: null, logoPreview: null, clearLogo: false, color: PALETTE[0] },
  loginBrand: {},   // v1.5.0 登录页装饰配置（公开端点 / settings 双来源）
};

/* ---------------- 启动 / 登录 ---------------- */
async function boot() {
  // 登录页装饰配置公开可读（v1.5.0）：未登录也能看到自定义标题/背景/图标
  try { applyLoginBrand(await api("/api/brand/login-page")); } catch { /* 失败不阻塞登录流程 */ }
  state.me = await api("/api/me");
  if (state.me.auth_required && !state.me.logged_in) { showLogin(); return; }
  $("#login-view").classList.add("hidden");
  $("#app-view").classList.remove("hidden");
  $("#about-version").textContent = "v" + state.me.version;
  $("#btn-logout").classList.toggle("hidden", !state.me.auth_required);
  $("#auth-note").textContent = state.me.auth_required
    ? "" : t("noAuthNote");
  // 未设密码警示条：每次打开都显示，直到用户设置密码（绿联安全反馈问题 1）
  $("#no-pw-banner").classList.toggle("hidden", !!state.me.auth_required);
  await loadAll();
  renderAll();
}

function showLogin() {
  $("#app-view").classList.add("hidden");
  $("#login-view").classList.remove("hidden");
}

$("#no-pw-goto").addEventListener("click", () => {
  switchView("settings");
  document.getElementById("sett-password")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await api("/api/login", { method: "POST", body: { password: ($("#login-password").value || "").trim() } });
    $("#login-password").value = "";
    await boot();
  } catch (err) {
    /* 429 锁定文案（服务端已双语）直接透出；其余回退本地化通用文案 */
    const m = err && err.message || "";
    $("#login-error").textContent = m.includes("次数过多") || m.toLowerCase().includes("too many")
      ? m : t("loginFailStatic");
    $("#login-error").classList.remove("hidden");
  }
});

/* ---------------- 数据加载 ---------------- */
async function loadAll() {
  const [settings, rates] = await Promise.all([api("/api/settings"), api("/api/rates")]);
  state.settings = settings;
  state.ratesInfo = rates;
  fillCurrencyOptions();   // 表单币种下拉
  await refreshData();
}

let currencyOptionsReady = false;
const DEFAULT_CURRENCIES = ["CNY", "USD", "EUR", "JPY", "GBP", "HKD", "TWD", "KRW", "SGD"];
let currencySuggestPool = DEFAULT_CURRENCIES;
async function fillCurrencyOptions() {
  if (currencyOptionsReady) return;
  try {
    const r = await api("/api/currencies");
    // v1.6.1 币种放开：ECB 30 种作为建议项，其余小众币种可自由输入
    if (r.currencies && r.currencies.length) currencySuggestPool = r.currencies;
    currencyOptionsReady = true;
  } catch { /* 失败时保留默认表，打开表单时再试 */ }
}

async function refreshData() {
  [state.subs, state.stats] = await Promise.all([api("/api/subscriptions"), api("/api/stats")]);
  if (state.stats.missing_rate_currencies.length) toast(t("noRate"));
}

function renderAll() {
  applyAppearance();      // 品牌（名称/图标/favicon/主题色/皮肤/背景层）
  renderRateCard();
  renderStats();
  renderPending();
  renderCategoryChart();
  renderTimeline();
  renderSubs();
  renderSettings();
}

/* ---------------- 导航 ---------------- */
/* 手机端「今天」按钮悬浮化为单字（澎湃日历形态）；窄屏=单字，宽屏=全词 */
const todayShortMQ = window.matchMedia("(max-width: 640px)");
function applyTodayLabel() {
  const btn = $("#cal-today");
  if (!btn) return;
  btn.textContent = todayShortMQ.matches ? (LANG === "en" ? "Today" : "今")
                                          : t("calTodayBtn");
}
todayShortMQ.addEventListener("change", applyTodayLabel);

function switchView(name) {
  state.view = name;
  for (const v of ["dashboard", "subs", "calendar", "settings", "smtp-help"])
    $("#view-" + v).classList.toggle("hidden", v !== name);
  document.querySelectorAll(".nav-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.nav === name ||
      (name === "smtp-help" && b.dataset.nav === "settings")));  // 帮助视图归属设置页高亮
  if (name === "calendar") refreshCalendar();   // 每次切入拉最新推算数据
  if (name === "subs") updateChipsOverflow();   // v1.6.14：hidden 时 scrollWidth=0，切入订阅页后重检渐隐兜底
  if (name === "smtp-help") loadSmtpGuide();    // 教程内容按需拉取，本次会话只拉一次
}

let smtpGuideLoaded = false;
async function loadSmtpGuide() {
  const box = $("#smtp-help-content");
  if (smtpGuideLoaded) return;
  box.textContent = t("helpLoading");
  try {
    const res = await fetch("/help/smtp", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    box.innerHTML = await res.text();
    smtpGuideLoaded = true;
  } catch (e) {
    box.innerHTML = '<p class="muted">' + t("helpLoadFail") +
      e.message + '</p>';
  }
}
$("#link-smtp-guide").addEventListener("click", () => switchView("smtp-help"));
$("#btn-smtp-back").addEventListener("click", () => switchView("settings"));
document.querySelectorAll(".nav-btn").forEach((b) =>
  b.addEventListener("click", () => switchView(b.dataset.nav)));

/* ---------------- 顶栏 / 外观应用 ---------------- */
function renderRateCard() {
  $("#rates-updated").textContent = state.ratesInfo.updated_at || t("notSynced");
}

/* 外观应用：品牌名 / 自定义图标 / favicon / 皮肤 / 主题色 / 背景图层（多端同步的设置驱动） */
function applyAppearance() {
  const s = state.settings || {};
  const name = s.app_name || "SubDeck";
  $("#brand-name").textContent = name;
  document.title = `${name} · ${t("docTitleSuffix")}`;
  // 登录页装饰（标题/图标/背景）统一走 applyLoginBrandFromSettings（v1.5.0）
  const setBrand = (el) => {
    el.innerHTML = s.brand_icon ? `<img src="/api/brand/icon" alt="">` : "S";
  };
  [$("#brand-mark"), $("#icon-preview")].forEach(setBrand);
  const iconHref = s.brand_icon ? `/api/brand/icon` : "/assets/icons/icon-192.png";
  document.querySelector('link[rel="icon"]').href = iconHref;
  document.querySelector('link[rel="apple-touch-icon"]').href = iconHref;
  document.body.dataset.skin = s.skin || "glass";
  applyAccent();
  const bg = $("#bg-layer");
  if (s.bg_image) {
    bg.classList.add("has-bg-img");
    // 预设背景走静态资源（preset:aurora → /assets/bg/aurora.jpg），上传走鉴权端点
    const url = s.bg_image.startsWith("preset:")
      ? `/assets/bg/${s.bg_image.slice(7)}.jpg`
      : "/api/brand/background";
    bg.style.setProperty("--bg-img", `url("${url}")`);
    bg.style.setProperty("--bg-mask-a", (s.bg_mask ?? 35) / 100);
  } else {
    bg.classList.remove("has-bg-img");
    bg.style.removeProperty("--bg-img");
    bg.style.removeProperty("--bg-mask-a");
  }
  applyLoginBrandFromSettings();
}

/* 主题色注入：深色模式自动提亮（L+8），并同步浏览器地址栏 theme-color */
function applyAccentColor(color) {
  const rootStyle = document.documentElement.style;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!color) { rootStyle.removeProperty("--accent"); meta.content = "#4f6ef7"; return; }
  const [h, sa, l] = hexToHsl(color);
  const lig = document.documentElement.dataset.theme === "dark" ? Math.min(l + 8, 78) : l;
  rootStyle.setProperty("--accent", `hsl(${h | 0} ${sa | 0}% ${lig | 0}%)`);
  meta.content = color;
}
function applyAccent() { applyAccentColor(state.settings?.theme_color); }

/* ---------------- 登录页品牌渲染（v1.5.0，登录前公开生效） ----------------
   数据来源二选一：公开端点 /api/brand/login-page（未登录）或 settings（登录后），
   渲染函数统一走 applyLoginBrand。 */
function applyLoginBrand(d) {
  state.loginBrand = d || {};
  const b = state.loginBrand;
  const title = (b.login_title || b.app_name || "SubDeck").trim();
  $("#login-title").textContent = title;
  const welcome = $("#login-welcome");
  const w = (b.login_welcome || "").trim();
  if (w) { welcome.textContent = w; welcome.classList.remove("hidden"); }
  else welcome.classList.add("hidden");
  applyAccentColor(b.theme_color);
  const lv = $("#login-view");
  lv.classList.remove("bg-grad", "has-bg-img");
  const bg = b.login_bg || "";
  if (bg.startsWith("preset:")) {
    lv.classList.add("has-bg-img");
    lv.style.setProperty("--login-bg-img", `url("/assets/bg/${bg.slice(7)}.jpg")`);
  } else if (/^(loginbg|bg)_\d+\.(png|jpg|webp)$/.test(bg)) {
    lv.classList.add("has-bg-img");
    lv.style.setProperty("--login-bg-img", `url("/api/brand/login-background?v=${encodeURIComponent(b.icon_ver || bg)}")`);
  } else if (!bg) {
    lv.classList.add("bg-grad");   // "" 主题渐变；"none" → 纯底色，不加任何装饰层
  }
  lv.style.setProperty("--login-mask-a", String((b.login_bg_mask ?? 45) / 100));
  const logo = $("#login-logo");
  if (b.icon_ver) {
    logo.innerHTML = `<img src="/api/brand/login-icon?v=${encodeURIComponent(b.icon_ver)}" alt="">`;
  } else {
    logo.textContent = title.charAt(0).toUpperCase() || "S";   // 回落：登录页标题首字母
  }
}
function applyLoginBrandFromSettings() {
  const s = state.settings;
  if (!s) return;
  applyLoginBrand({
    app_name: s.app_name, login_title: s.login_title, login_welcome: s.login_welcome,
    login_bg: s.login_bg, login_bg_mask: s.login_bg_mask, theme_color: s.theme_color,
    icon_ver: s.login_icon || s.brand_icon || "",
  });
}

async function refreshRates() {
  const btns = [$("#refresh-rates"), $("#btn-refresh-rates")];
  btns.forEach((b) => b && (b.disabled = true));
  try {
    const r = await api("/api/rates/refresh", { method: "POST" });
    if (r.ok) { toast(t("ratesRefreshed")); await refreshData(); renderAll(); }
    else toast(t("ratesFail"));
  } catch { toast(t("ratesFail")); }
  btns.forEach((b) => b && (b.disabled = false));
}
$("#refresh-rates").addEventListener("click", refreshRates);
$("#btn-refresh-rates").addEventListener("click", refreshRates);

/* ---------------- 主题 ---------------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("subdeck-theme", theme);
  if (state.settings) applyAccent();   // 用户主题色随深浅微调
}
applyStaticI18n();
$("#lang-toggle").addEventListener("click", () => setLang(LANG === "zh" ? "en" : "zh"));
const langSel = buildSelect($("#f-lang"), {
  options: [{ val: "zh", label: "中文" }, { val: "en", label: "English" }],
  value: LANG,
  onChange: (v) => setLang(v),
});
const cycleSel = buildSelect($("#f-cycle"), {
  options: ["weekly", "monthly", "quarterly", "semiannual", "yearly"].map((c) => ({ val: c, label: cycleLabel(c) })),
  value: "monthly",
});
$("#confirm-cancel").addEventListener("click", () => $("#confirm-mask").classList.add("hidden"));
$("#confirm-mask").addEventListener("click", (e) => { if (e.target === $("#confirm-mask")) $("#confirm-mask").classList.add("hidden"); });

/* 点击弹层外区域时收起所有自建下拉（只按 role=listbox 定位，避免误伤其他弹层） */
document.addEventListener("click", (e) => {
  document.querySelectorAll('.suggest[role="listbox"]').forEach(pop => {
    if (!pop.hidden && !pop.parentElement.contains(e.target)) pop.hidden = true;
  });
}, true);

/* Esc 收起所有打开的下拉（HIG 菜单标准行为：Esc=取消） */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll('.suggest[role="listbox"]').forEach(pop => { pop.hidden = true; });
});

/* 输入建议弹层（替代 datalist：移动端 Chrome 弹全屏白板、无法样式化）。
   只挂本容器内的建议项，禁止全局 .suggest-item 选择（会误伤其他弹层）。 */
function attachSuggest(input, pop, getOptions, toVal) {
  let active = false;
  const close = () => { pop.hidden = true; active = false; };
  const render = () => {
    const v = input.value.trim().toLowerCase();
    const matches = getOptions().filter((o) =>
      !v || o.label.toLowerCase().includes(v) || String(o.val).toLowerCase().includes(v)
    ).slice(0, 12);
    pop.innerHTML = matches.map((o) =>
      `<div class="suggest-item" role="option" data-val="${esc(o.val)}">${esc(o.label)}</div>`).join("");
    pop.hidden = matches.length === 0;
    active = matches.length > 0;
    pop.querySelectorAll(".suggest-item").forEach((el) => {
      el.addEventListener("click", () => {
        input.value = toVal ? toVal(el.dataset.val) : el.dataset.val;
        close();
        input.dispatchEvent(new Event("input"));
        input.focus();
      });
    });
  };
  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  input.addEventListener("blur", () => setTimeout(() => { if (active) close(); }, 150));
}

attachSuggest($("#f-currency"), $("#currency-suggest"),
  () => currencySuggestPool.map((c) => ({ val: c, label: c })));

attachSuggest($("#f-category"), $("#category-suggest"), () => {
  const custom = state.settings?.custom_categories || [];
  return BUILT_IN_CATS.map(([k, label]) => ({ val: k, label })).concat(
    custom.map((c) => ({ val: c, label: c })));
});
applyTheme(localStorage.getItem("subdeck-theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#theme-toggle").addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------------- 概览 ---------------- */
function renderStats() {
  const s = state.stats, base = state.settings.base_currency;
  $("#stat-monthly").textContent = fmtMoney(s.monthly_total, base);
  $("#stat-yearly").textContent = fmtMoney(s.yearly_total, base);
  $("#stat-count").textContent = s.active_count;
  // v1.6.20 回血口径：有拼车/回收时，月均支出卡加净口径副行
  // v1.6.20-beta.7：副行附回收冲减标注，让「回收的钱去了哪」在概览可见
  const netEl = $("#stat-monthly-net");
  if (netEl) {
    const net = s.monthly_total_net;
    if (net != null && net < s.monthly_total) {
      netEl.hidden = false;
      $("#stat-monthly-net-val").textContent = fmtMoney(net, base);
      const rbEl = $("#stat-monthly-net-rebate");
      const rb = s.monthly_rebate || 0;
      if (rb > 0) { rbEl.textContent = `${t("rebateLabel")} −${fmtMoney(rb, base)}${t("perMonth")}`; rbEl.style.display = ""; }
      else rbEl.style.display = "none";
    } else netEl.hidden = true;
  }
  // v1.6.20-beta.11：分类图表模块底部同口径净额对照，毛/净在概览成对出现（三样式通用，只做模块级一行）
  const chartNet = $("#chart-net");
  if (chartNet) {
    const net = s.monthly_total_net;
    if (net != null && net < s.monthly_total) {
      const rb = s.monthly_rebate || 0;
      chartNet.innerHTML = `<span>${t("monthTotalShort")} ${fmtMoney(s.monthly_total, base)}</span><span>${t("netCost")} <b>${fmtMoney(net, base)}</b></span>`
        + (rb > 0 ? `<span class="net-rebate">${t("rebateLabel")} −${fmtMoney(rb, base)}${t("perMonth")}</span>` : "");
      chartNet.hidden = false;
    } else chartNet.hidden = true;
  }
  // v1.6.20-beta.11：年度支出卡同口径净副行（年 = 月 × 12，与后端 yearly_total 口径一致）
  const yNetEl = $("#stat-yearly-net");
  if (yNetEl) {
    const net = s.monthly_total_net;
    if (net != null && net < s.monthly_total) {
      yNetEl.hidden = false;
      $("#stat-yearly-net-val").textContent = fmtMoney(net * 12, base);
      const rb = s.monthly_rebate || 0;
      const rbEl = $("#stat-yearly-net-rebate");
      if (rb > 0) { rbEl.textContent = `${t("rebateLabel")} −${fmtMoney(rb * 12, base)}${t("perYear")}`; rbEl.style.display = ""; }
      else rbEl.style.display = "none";
    } else yNetEl.hidden = true;
  }
  // v1.6.3：活跃订阅数旁提示已暂停数量（暂停数 = 列表总数 - 活跃数）
  const pausedN = (state.subs || []).length - s.active_count;
  const hint = $("#stat-paused-hint");
  if (pausedN > 0) { hint.textContent = t("statPausedHint", pausedN); hint.style.display = ""; }
  else { hint.style.display = "none"; }
  $("#stat-pending").textContent = s.pending_count;
  $("#stat-pending-card").classList.toggle("alarm", s.pending_count > 0);
}

function avatarHTML(sub, cls = "avatar") {
  if (sub.logo_url)
    return `<span class="${cls}"><img src="${esc(sub.logo_url)}" alt=""></span>`;
  const color = sub.color || hashPick(sub.name);
  return `<span class="${cls}" style="background:${esc(color)}">${esc(sub.name[0] || "?").toUpperCase()}</span>`;
}

function renderPending() {
  const base = state.settings.base_currency;
  const list = state.stats.pending;
  $("#pending-list").innerHTML = list.length
    ? list.map((s) => `
      <div class="pending-item">
        ${avatarHTML(s)}
        <div>
          <div class="n">${esc(s.name)}</div>
          <div class="muted small">${fmtMoney(s.amount, s.currency)} · ${CYCLE_LABEL[s.cycle]}</div>
        </div>
        <div class="pending-when">
          <div class="d ${s.days_until <= 1 ? "soon" : ""}">${dueLabel(s.days_until)}</div>
          <div class="date">${fmtDate(s.next_billing_date)}</div>
        </div>
      </div>`).join("")
    : `<div class="pending-empty">${t("noPending")}</div>`;
}

function renderCategoryChart() {
  const cats = state.stats.by_category, base = state.settings.base_currency;
  const box = $("#category-chart");
  if (!cats.length) { box.innerHTML = `<div class="chart-empty">${t("noSubsHome")}</div>`; return; }
  const style = state.settings.chart_style || "bars";
  if (style === "bars") { renderBarsInto(box, cats, base); return; }

  const total = cats.reduce((a, c) => a + c.monthly, 0) || 1;
  const size = 148, r = 56, cx = size / 2, cy = size / 2;
  const single = cats.length === 1;
  let segs = "", acc = 0;
  cats.forEach((c, i) => {
    const frac = c.monthly / total;
    const color = c._color = catColor(i, cats.length);
    if (single) return;   // 单分类由整圆兜底（弧线端点重合时 path 会退化）
    const a0 = acc * 2 * Math.PI - Math.PI / 2, a1 = (acc + frac) * 2 * Math.PI - Math.PI / 2;
    const x0 = (cx + r * Math.cos(a0)).toFixed(2), y0 = (cy + r * Math.sin(a0)).toFixed(2);
    const x1 = (cx + r * Math.cos(a1)).toFixed(2), y1 = (cy + r * Math.sin(a1)).toFixed(2);
    const large = frac > .5 ? 1 : 0;
    segs += style === "donut"
      ? `<path d="M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}" fill="none" stroke="${color}" stroke-width="17"></path>`
      : `<path d="M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z" fill="${color}"></path>`;
    acc += frac;
  });
  const firstColor = catColor(0, cats.length);
  const svgBody = single
    ? (style === "donut"
        ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${firstColor}" stroke-width="17"></circle>`
        : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${firstColor}"></circle>`)
    : segs;
  const center = style === "donut"
    ? `<text x="${cx}" y="${cy - 3}" text-anchor="middle" class="donut-center-label">${t("catMonthly")}</text>
       <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-weight="700" font-size="13" fill="var(--text)">${fmtMoney(total, base)}</text>`
    : "";
  box.innerHTML = `
    <div class="chart-flex">
      <div class="chart-svg"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="分类月度占比${style === "donut" ? "环形" : "饼"}图">${svgBody}${center}</svg></div>
      <div class="chart-legend">
        ${cats.map((c) => `
          <div class="legend-row">
            <span class="legend-dot" style="background:${c._color || catColor(0, 1)}"></span>
            <span class="legend-name">${esc(catLabel(c.category))}</span>
            <span class="legend-val">${fmtMoney(c.monthly, base)} · ${(c.monthly / total * 100).toFixed(0)}%</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderBarsInto(box, cats, base) {
  const max = Math.max(...cats.map((c) => c.monthly), 0.0001);
  box.innerHTML = `<div class="category-bars">` + cats.map((c, i) => `
      <div class="cat-row">
        <span class="cat-name">${esc(catLabel(c.category))}</span>
        <span class="cat-track"><span class="cat-fill" style="width:${Math.max(c.monthly / max * 100, 4)}%;--row-color:${catColor(i, cats.length)}"></span></span>
        <span class="cat-amount">${fmtMoney(c.monthly, base)}</span>
      </div>`).join("") + `</div>`;
}

function renderTimeline(el) {
  const list = (state.stats.upcoming || []).filter((s) => s.days_until <= 30);
  const host = el || $("#timeline");
  host.innerHTML = list.length
    ? list.map((s) => `
      <div class="tl-item ${s.days_until === 0 ? "today" : s.days_until === 1 ? "tomorrow" : ""}">
        <span class="tl-dot"></span>
        <div class="tl-date">
          <span class="d">${fmtDate(s.next_billing_date)}</span>
          <span class="rel">${dueLabel(s.days_until)}</span>
        </div>
        <div class="tl-body">
          ${avatarHTML(s)}
          <span class="tl-name">${esc(s.name)}</span>
          <span class="tl-amount">${fmtMoney(s.amount, s.currency)}</span>
        </div>
      </div>`).join("")
    : `<div class="tl-empty">${t("noUpcoming")}</div>`;
}

/* ---------------- 扣费日历 ---------------- */
const localISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayISO = () => localISO(new Date());

async function refreshCalendar() {
  try {
    const r = await api("/api/billing-calendar?months=12");
    state.cal.byDate = {};
    for (const e of r.entries) (state.cal.byDate[e.date] ||= []).push(e);
    if (!state.cal.ym) state.cal.ym = todayISO().slice(0, 7);
    if (!state.cal.selected) {
      // 默认选中下一个有续费的日期（第一眼看到内容），否则今天
      state.cal.selected = r.entries.length ? r.entries[0].date : todayISO();
    }
    renderCalendar();
    renderCalDetail(state.cal.selected);
  } catch (err) { if (err.message !== "unauthorized") $("#cal-detail").innerHTML = `<div class="cal-detail-empty">${t("loadFail")}${esc(err.message)}</div>`; }
}

function renderCalendar() {
  const [y, m] = state.cal.ym.split("-").map(Number);
  const monthName = LOCALE() === "en"
    ? new Date(y, m - 1, 1).toLocaleDateString("en-US", { month: "long" })
    : `${m} 月`;
  $("#cal-title").innerHTML = `<span class="cal-title-m">${monthName}</span><span class="cal-title-y">${y}</span>`;
  const cur = state.settings.base_currency;
  const first = new Date(y, m - 1, 1);
  const offset = (first.getDay() + 6) % 7;              // 周一开头
  const daysIn = new Date(y, m, 0).getDate();
  const prevDays = new Date(y, m - 1, 0).getDate();     // 上月天数（首部空位填上月尾）
  const today = todayISO();
  let html = "";
  for (let i = 0; i < offset; i++) html += `<span class="cal-cell dim" aria-hidden="true"><span class="d">${prevDays - offset + 1 + i}</span></span>`;
  const tail = (7 - ((offset + daysIn) % 7)) % 7;       // 尾部补齐整行填下月头
  for (let day = 1; day <= daysIn; day++) {
    const ds = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const list = state.cal.byDate[ds] || [];
    const isToday = ds === today;
    const isSel = state.cal.selected === ds;
    const currencies = new Set(list.map((e) => e.currency));
    const total = list.reduce((a, e) => a + e.amount, 0);
    const amt = list.length && currencies.size === 1
      ? `<span class="amt">${sym(list[0].currency)}${total % 1 ? total.toFixed(1) : total}</span>` : "";
    const names = list.map((e) => { const sub = state.subs.find((x) => x.id === e.id); return sub ? { id: sub.id, name: sub.name, color: sub.color || hashPick(sub.name) } : null; }).filter(Boolean);
    const evts = names.slice(0, 3).map((n) => `<span class="evt" data-sid="${n.id}"><span class="edot" style="background:${n.color}"></span>${esc(n.name)}</span>`).join("");
    const more = names.length > 3 ? `<span class="more">+${names.length - 3}</span>` : "";   // slice(0,3) 显示 3 条，剩余数=N-3
    const cls = ["cal-cell", isToday ? "today" : "", isSel && !isToday ? "selected" : ""].join(" ");
    html += `<button type="button" class="${cls}" data-date="${ds}" aria-label="${ds}${list.length ? `，${list.length} 笔续费` : ""}">
      <span class="d">${day}</span>
      ${list.length ? `<span class="dots">${list.map(() => `<span class="dot"></span>`).join("")}</span>` : ""}
      ${evts}${more}
      ${amt}
    </button>`;
  }
  for (let d = 1; d <= tail; d++) html += `<span class="cal-cell dim" aria-hidden="true"><span class="d">${d}</span></span>`;
  $("#cal-grid").innerHTML = html;
  // 「今」按钮：文字随端宽切换；仅在选中了非当天日期时出现（澎湃日历语义）
  const todayBtn = $("#cal-today");
  if (todayBtn) {
    applyTodayLabel();
    const showToday = state.cal.selected !== today;
    todayBtn.classList.toggle("hidden", !showToday);
    // 停靠空间联动：今钮显示时月历卡底部预留悬浮位，隐藏时收起不留空档
    document.querySelector("#view-calendar .panel:first-child")?.classList.toggle("has-today-dock", showToday);
  }
  renderCalOverview();
  syncCalSideHeight();
  // 月合计（同币种才显示）
  const monthPrefix = `${y}-${String(m).padStart(2, "0")}`;
  const monthList = Object.entries(state.cal.byDate).filter(([d]) => d.startsWith(monthPrefix)).flatMap(([, l]) => l);
  const mc = new Set(monthList.map((e) => e.currency));
  const mt = $("#cal-month-total");
  if (monthList.length && mc.size === 1) {
    const sum = monthList.reduce((a, e) => a + e.amount, 0);
    mt.innerHTML = `${t("monthTotalLine", monthList.length)} <strong>${fmtMoney(sum, monthList[0].currency)}</strong>`;
    mt.classList.remove("hidden");
  } else mt.classList.add("hidden");
}

/* 日历右栏「缴费概览」：7/30 天笔数与实缴合计（月历已承担 30 天总览，右栏只做量化摘要+选中日明细） */
function renderCalOverview() {
  const list = state.stats.upcoming || [];
  const sum = (days) => list.filter((x) => x.days_until <= days)
    .reduce((a, x) => a + (x.amount_converted != null ? x.amount_converted : (x.currency === state.settings.base_currency ? x.amount : 0)), 0);
  const cnt = (days) => list.filter((x) => x.days_until <= days).length;
  const base = state.settings.base_currency;
  const el7 = $("#ov-7"); const el30 = $("#ov-30");
  if (!el7 || !el30) return;
  el7.textContent = `${cnt(7)} ${t("chargesUnit")} · ${fmtMoney(sum(7), base)}`;
  el30.textContent = `${cnt(30)} ${t("chargesUnit")} · ${fmtMoney(sum(30), base)}`;
}

function renderCalDetail(ds) {
  const list = state.cal.byDate[ds] || [];
  $("#cal-detail-title").textContent =
    LANG === "en"
      ? `${new Date(Number(ds.slice(0, 4)), Number(ds.slice(5, 7)) - 1, Number(ds.slice(8, 10))).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · ${list.length} ${t("chargesUnit")}`
      : `${Number(ds.slice(5, 7))} 月 ${Number(ds.slice(8, 10))} 日 · ${list.length} ${t("chargesUnit")}`;
  $("#cal-detail").innerHTML = list.length
    ? list.map((e) => {
        const s = state.subs.find((x) => x.id === e.id) || e;
        const conv = s.currency !== state.settings.base_currency && s.amount_converted != null
          ? `<small> ≈ ${fmtMoney(s.amount_converted, state.settings.base_currency)}</small>` : "";
        return `<div class="cal-item" data-sid="${e.id}">
          ${avatarHTML(s)}
          <div><div class="tl-name">${esc(e.name)}</div>
          ${e.category ? `<span class="cat-tag">${esc(catLabel(e.category))}</span>` : ""}</div>
          <span class="tl-amount">${fmtMoney(e.amount, e.currency)}${conv}</span>
        </div>`;
      }).join("")
    : `<div class="cal-detail-empty">${t("noCharges")}</div>`;
  const detEl = $("#cal-detail");
  if (detEl) { detEl.scrollTop = 0; updateCalFade(detEl); }
}

/* PC 右栏高度上限=左侧月历卡等高：概览固定可见，超限时明细区内部滚动（窄视口自动解除） */
function updateCalFade(det) {
  if (!det) return;
  det.classList.toggle("fade-up", det.scrollTop > 4);
  det.classList.toggle("fade-down", det.scrollTop + det.clientHeight < det.scrollHeight - 4);
}

function syncCalSideHeight() {
  const left = document.querySelector("#view-calendar .panel:first-child");
  const right = document.querySelector("#view-calendar .panel:last-child");
  if (!left || !right) return;
  if (!window.matchMedia("(min-width: 1024px)").matches) { right.style.maxHeight = ""; return; }
  right.style.maxHeight = Math.round(left.getBoundingClientRect().height) + "px";
}
window.addEventListener("resize", syncCalSideHeight);

/* 日历页左右呼应：hover 一侧条目，另一侧同订阅条目同步提亮；点明细条目直达编辑弹窗（桌面增强） */
const calRoot = document.querySelector("#view-calendar");
if (calRoot) {
  const peerHit = (sid, on) => calRoot.querySelectorAll(`[data-sid="${sid}"]`)
    .forEach((el) => el.classList.toggle("peer-hit", on));
  calRoot.addEventListener("mouseover", (ev) => {
    const t = ev.target.closest("[data-sid]");
    if (t) peerHit(t.dataset.sid, true);
  });
  calRoot.addEventListener("mouseout", (ev) => {
    const t = ev.target.closest("[data-sid]");
    if (t) peerHit(t.dataset.sid, false);
  });
  calRoot.addEventListener("click", (ev) => {
    const item = ev.target.closest(".cal-item[data-sid]");
    if (!item) return;
    const sub = state.subs.find((x) => String(x.id) === String(item.dataset.sid));
    if (sub) openModal(sub);
  });
  const detEl = document.querySelector("#cal-detail");
  if (detEl) detEl.addEventListener("scroll", () => updateCalFade(detEl));
}

function shiftMonth(n) {
  const [y, m] = state.cal.ym.split("-").map(Number);
  const d = new Date(y, m - 1 + n, 1);
  state.cal.ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  state.cal.selected = null;   // 翻月清选中（macOS 语义）：避免右栏明细与视野外日期脱节
  renderCalendar();
}
$("#cal-prev").addEventListener("click", () => shiftMonth(-1));
$("#cal-next").addEventListener("click", () => shiftMonth(1));
$("#cal-today").addEventListener("click", () => {
  state.cal.ym = todayISO().slice(0, 7);
  state.cal.selected = todayISO();   // 点今=回到今天并选中今天（澎湃语义），今日无续费时明细给出空态反馈
  renderCalendar();
  renderCalDetail(state.cal.selected);
});
$("#cal-grid").addEventListener("click", (e) => {
  const cell = e.target.closest(".cal-cell[data-date]");
  if (!cell || cell.classList.contains("dim")) return;
  state.cal.selected = cell.dataset.date;
  renderCalendar();
  renderCalDetail(cell.dataset.date);
});

/* ---------------- 订阅列表 ---------------- */
async function reloadSubs() {
  const q = state.search ? `&search=${encodeURIComponent(state.search)}` : "";
  const pay = state.payDim || "all";
  const st = state.statusDim || "all";
  state.subs = await api(`/api/subscriptions?filter=${pay}&status=${st}${q}`);
  renderSubs();
  updateChipsOverflow();
}

function renderSubs() {
  const base = state.settings.base_currency;
  let subs = state.subs;
  renderFxSummary();   // v1.6.7：外币月均汇总条（数据源 stats，口径与统计卡一致）
  if (state.sort === "asc" || state.sort === "desc") {
    const val = (s) => (s.amount_converted ?? s.amount ?? 0);   // 按折算后金额比较，跨币种才有意义
    subs = [...subs].sort((a, b) => state.sort === "asc" ? val(a) - val(b) : val(b) - val(a));
  }
  // 桌面表格
  $("#subs-tbody").innerHTML = subs.length ? subs.map((s) => `
    <tr class="${s.active ? "" : "row-paused"}">
      <td><div class="sub-name">${avatarHTML(s, "avatar sub-table-logo")}
        <div><div class="n">${esc(s.name)}${s.active ? "" : ` <span class="paused-tag">${t("paused")}</span>`}</div>
        ${s.category ? `<div class="cat-tag">${esc(catLabel(s.category))}</div>` : ""}</div></div></td>
      <td class="ta-r amount-cell">${subAmtHTML(s)}
        ${s.currency !== base && s.amount_converted != null
          ? `<small class="fx-badge" style="font-size:12px">≈ ${fmtMoney(s.amount_converted, base)}</small>` : ""}</td>
      <td>${CYCLE_LABEL[s.cycle]}</td>
      <td>${s.active
        ? `<span class="due-badge ${dueClass(s.days_until)}">${fmtDate(s.next_billing_date)} · ${dueLabel(s.days_until)}</span>`
        : `<span class="due-badge paused">${t("paused")}</span>`}</td>
      <td><span class="pay-tag pay-${s.payment_method}">${payLabel(s.payment_method)}</span>${carBadgeHTML(s) ? ` <span class="car-badge">${carBadgeHTML(s)}</span>` : ""}</td>
      <td class="muted">${esc(catLabel(s.category))}</td>
      <td class="ta-r"><div class="row-actions">
        <button class="icon-btn" data-act="edit" data-id="${s.id}" title="${t("actEdit")}"><svg viewBox="0 0 24 24"><path d="m16.5 3.5 4 4L8 20l-5 1 1-5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
        ${s.active
          ? `<button class="icon-btn" data-act="pause" data-id="${s.id}" title="${t("actPauseTitle")}"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>`
          : `<button class="icon-btn" data-act="resume" data-id="${s.id}" title="${t("actResume")}"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5Z" fill="currentColor"/></svg></button>`}
        <button class="icon-btn" data-act="del" data-id="${s.id}" title="${t("actDelete")}"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div></td>
    </tr>`).join("")
    : `<tr><td colspan="7"><div class="pending-empty">${t("noSubs")}</div></td></tr>`;
/* v1.6.20-beta.7 数字三分法（全卡型统一，卡片与表格同口径）：
   主数字 = 最终净支出（实付 − 回收，下限 0；无回收时 = 实付/标价）
   小字  = 主数字的来源算式：有回收「实付/标价 X · 回收 Y」（回收段绿色）；无回收「标价 X」（表格再带省）
   省额  = 拼车胶囊（carBadgeHTML），手机独立行 / 表格徽章共用 */
function subAmtHTML(s, compact) {
  const f = compact ? fmtMoneyShort : fmtMoney;
  const mode = s.share_mode;
  const hasCar = mode === "paid" || mode === "split";
  const paid = hasCar ? s.share_base : s.amount;
  const rebate = Math.round((s.rebate_total || 0) * 100) / 100;
  if (rebate <= 0) {
    const saved = Math.round((s.amount - paid) * 100) / 100;
    const sub = saved > 0
      ? `<span class="amt-sub">${t("listPrice")} ${f(s.amount, s.currency)}${compact ? "" : ` · ${t("savePrefix")} ${f(saved, s.currency)}`}</span>`
      : "";
    return `${fmtMoney(paid, s.currency)}${sub}`;
  }
  const net = Math.round(Math.max(0, paid - rebate) * 100) / 100;
  const first = hasCar ? t("paidLabel") : t("listPrice");
  return `${fmtMoney(net, s.currency)}<span class="amt-sub">${first} ${f(paid, s.currency)} · <span class="amt-rebate">${t("rebateLabel")} ${f(rebate, s.currency)}</span></span>`;
}

/* v1.6.20-beta.7 拼车胶囊：状态 + 省额一个胶囊说完（手机独立行 / 表格徽章共用） */
function carBadgeHTML(s) {
  const mode = s.share_mode;
  if (mode !== "paid" && mode !== "split") return "";
  const saved = Math.round((s.amount - s.share_base) * 100) / 100;
  const who = mode === "paid" ? t("carShared") : t("carSharedN", s.share_count);
  return saved > 0 ? `${who} · ${t("savePrefix")} ${fmtMoneyShort(saved, s.currency)}` : who;
}

  // 手机卡片（左滑露出编辑/暂停/删除，卡片本体纯展示；手势判定见 initSwipe）
  $("#subs-cards").innerHTML = subs.length ? subs.map((s) => `
    <div class="swipe-wrap">
      <div class="swipe-actions">
        <button class="swipe-btn edit" data-act="edit" data-id="${s.id}"><svg viewBox="0 0 24 24"><path d="m16.5 3.5 4 4L8 20l-5 1 1-5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${t("actEdit")}</span></button>
        ${s.active
          ? `<button class="swipe-btn pause" data-act="pause" data-id="${s.id}"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><span>${t("actPause")}</span></button>`
          : `<button class="swipe-btn pause" data-act="resume" data-id="${s.id}"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5Z" fill="currentColor"/></svg><span>${t("actResume")}</span></button>`}
        <button class="swipe-btn del" data-act="del" data-id="${s.id}"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${t("actDelete")}</span></button>
      </div>
      <div class="sub-card ${s.active ? "" : "row-paused"}">
        ${avatarHTML(s)}
        <div class="mid">
          <div class="n">${esc(s.name)}</div>
          <div class="meta">
            <span class="pay-tag pay-${s.payment_method}">${payLabel(s.payment_method)}</span>
            <span>${cycleLabel(s.cycle)}</span>
            ${s.category ? `<span>${esc(catLabel(s.category))}</span>` : ""}
            ${s.currency !== base && s.amount_converted != null ? `<span class="fx-badge">≈ ${fmtMoney(s.amount_converted, base)}${t("perCycle")}</span>` : ""}
            ${s.active ? "" : `<span class="paused-tag">${t("paused")}</span>`}
          </div>
          ${carBadgeHTML(s) ? `<div class="badge-row"><span class="car-badge-lg">${carBadgeHTML(s)}</span></div>` : ""}
        </div>
        <div class="right">
          <div class="amt">${subAmtHTML(s, true)}</div>
          ${s.active
            ? `<div class="due-row"><span class="due-badge ${dueClass(s.days_until)}">${dueLabel(s.days_until)}</span><span class="muted small">${fmtDate(s.next_billing_date)}</span></div>`
            : `<div class="due-row"><span class="due-badge paused">${t("paused")}</span></div>`}
        </div>
      </div>
    </div>`).join("")
    : `<div class="panel"><div class="pending-empty">${t("noSubs")}</div></div>`;
}

// ---- 外币订阅月均汇总条（v1.6.7） ----
// 数据源 stats.fx_summary：全量活跃订阅、monthly_cost 求和。与概览「月均支出」同一口径，两处数字可对账
function renderFxSummary() {
  const box = $("#fx-summary"), bar = $("#fx-bar"), detail = $("#fx-detail");
  const base = state.settings.base_currency;
  const fx = state.stats && state.stats.fx_summary;
  if (!fx || (!fx.count && !fx.missing_count)) {   // 无外币订阅：整条隐藏，不占地方
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  $(".fx-count").textContent = fx.count;
  $(".fx-total").textContent = `≈ ${fmtMoney(fx.total_monthly, base)}${t("perMonth")}`;
  const up = state.settings.rates_updated_at || "";
  $(".fx-date").textContent = up ? t("fxSnap", up.slice(5, 10)) : t("fxLive");
  const open = localStorage.getItem("subdeck-fx-open") === "1";
  bar.dataset.open = open ? "1" : "0";
  detail.classList.toggle("hidden", !open);
  const note = fx.missing_count
    ? `<div class="fx-note">${t("fxNote", fx.missing_count, fx.missing_currencies.map((c) => esc(c)).join(LANG === "en" ? ", " : "、"))}</div>`
    : "";
  const rows = fx.items.map((i) => `
    <div class="fx-item">
      <span class="fx-name">${esc(i.name)}<span class="fx-sub">${cycleLabel(i.cycle)} ${fmtMoney(i.amount, i.currency)}</span></span>
      <span class="fx-amount">≈ ${fmtMoney(i.monthly_cost, base)}${t("perMonth")}</span>
    </div>`).join("");
  detail.innerHTML =
    note + rows +
    `<div class="fx-item fx-total-row"><span class="fx-name">${t("monthlyTotalRow")}</span><span class="fx-amount">≈ ${fmtMoney(fx.total_monthly, base)}/月</span></div>`;
}
$("#fx-bar").addEventListener("click", () => {
  const open = localStorage.getItem("subdeck-fx-open") !== "1";
  localStorage.setItem("subdeck-fx-open", open ? "1" : "0");
  renderFxSummary();
});

// 列表操作（事件委托，表格/卡片共用）
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const sub = state.subs.find((s) => s.id === id);
  if (!sub) return;
  if (btn.dataset.act === "edit") openModal(sub);
  if (btn.dataset.act === "pause" || btn.dataset.act === "resume") {
    const active = btn.dataset.act === "resume" ? 1 : 0;
    try {
      await api(`/api/subscriptions/${id}`, { method: "PUT", body: { active } });
      toast(active ? t("resumedOk", sub.name) : t("pausedOk", sub.name));
      await refreshData(); renderAll();
    } catch (err) { toast(err.message || t("actFail")); }
    return;
  }
  if (btn.dataset.act === "del") {
    try {
      await api(`/api/subscriptions/${id}`, { method: "DELETE" });
      showUndoBar(sub.name, id);
      await refreshData(); renderAll();
    } catch (err) { toast(err.message || t("actFail")); }
  }
});

// ---- 手机卡片左滑操作（iOS 列表同款交互） ----
// 卡片 touch-action: pan-y 让浏览器接管垂直滚动，横向位移由这里接管：
// 首次位移判方向，水平明显才跟进；松手超过半程吸附露出，否则回弹。
const SWIPE_W = 228; // 胶囊面板 216px（72×3）+ 右侧留缝 6px×2，与 CSS 保持一致
function closeSwipe(except) {
  document.querySelectorAll(".swipe-wrap.open").forEach((w) => {
    if (w !== except) w.classList.remove("open");
  });
}
(function initSwipe() {
  let sx = 0, sy = 0, dx = 0, wrapEl = null, cardEl = null, horizontal = null, startOpen = false, active = false;
  document.addEventListener("touchstart", (e) => {
    const w = e.target.closest(".swipe-wrap");
    if (!w) return;
    wrapEl = w; cardEl = w.querySelector(".sub-card");
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    dx = 0; horizontal = null; active = true;
    startOpen = w.classList.contains("open");
    cardEl.style.transition = "none";
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (!active || !wrapEl) return;
    dx = e.touches[0].clientX - sx;
    const dy = e.touches[0].clientY - sy;
    if (horizontal === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; // 未过起步阈值，等方向明确
      horizontal = Math.abs(dx) > Math.abs(dy);
      if (horizontal) { closeSwipe(wrapEl); wrapEl.classList.add("dragging"); } // 滑新的卡片时收起旧的
    }
    if (!horizontal) return; // 纵向手势交还浏览器滚动
    if (e.cancelable) e.preventDefault();
    const base = startOpen ? -SWIPE_W : 0;
    const x = Math.min(0, Math.max(-SWIPE_W, base + dx));
    cardEl.style.transform = `translateX(${x}px)`;
  }, { passive: false });
  document.addEventListener("touchend", () => {
    if (!active || !wrapEl) return;
    active = false;
    cardEl.style.transition = "";
    wrapEl.classList.remove("dragging");
    if (horizontal === null) return; // 纯点击，不产生位移
    const base = startOpen ? -SWIPE_W : 0;
    wrapEl.classList.toggle("open", base + dx < -SWIPE_W / 2);
    cardEl.style.transform = "";
    horizontal = null;
  });
  // 点其它区域收回（capture 阶段，先于按钮委托执行）
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".swipe-wrap")) closeSwipe();
  }, true);
})();

$("#search-input").addEventListener("input", (e) => {
  state.search = e.target.value; reloadSubs();
});
/* v1.6.14 筛选升级：三按钮 chips：全部（一键清空）+ 付款方式/订阅状态（循环切换，含无筛选档） */
const PAY_CYCLE = [null, "manual", "auto"];          // 循环含无筛选档：裸名→手动→自动→裸名
const STATUS_CYCLE = [null, "active", "paused"];     // 裸名→活跃→已暂停→裸名
const payLabel = (m) => t(m === "auto" ? "payAuto" : "payManual");
const statusLabel = (m) => t(m === "active" ? "statusActive" : "paused");

function nextCycle(cur, cycle) {
  return cycle[(cycle.indexOf(cur) + 1) % cycle.length];   // null→第1档→…→绕回 null
}

function renderFilterChips() {
  const all = $("#chip-all"), pay = $("#chip-pay"), status = $("#chip-status");
  const cleared = !state.payDim && !state.statusDim;
  all.classList.toggle("active", cleared);   // 有任意筛选生效时「全部」退高亮变灰（仍可点击重置）
  if (state.payDim) {
    pay.classList.add("armed");
    pay.innerHTML = `<span class="dim">${t("filterPay")}：</span>${payLabel(state.payDim)}`;
  } else { pay.classList.remove("armed"); pay.textContent = t("filterPay"); }
  if (state.statusDim) {
    status.classList.add("armed");
    status.innerHTML = `<span class="dim">${t("filterStatus")}：</span>${statusLabel(state.statusDim)}`;
  } else { status.classList.remove("armed"); status.textContent = t("filterStatus"); }
  updateChipsOverflow();
}

/* 方案 Z 兜底：仅真实溢出时加右缘渐隐提示可横滑 */
function updateChipsOverflow() {
  requestAnimationFrame(() => {
    const el = $("#filter-chips");
    el.classList.toggle("scrollable", el.scrollWidth > el.clientWidth + 1);
  });
}
window.addEventListener("resize", updateChipsOverflow);

$("#filter-chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  if (chip.id === "chip-all") { state.payDim = null; state.statusDim = null; }
  else if (chip.id === "chip-pay") state.payDim = nextCycle(state.payDim, PAY_CYCLE);
  else if (chip.id === "chip-status") state.statusDim = nextCycle(state.statusDim, STATUS_CYCLE);
  renderFilterChips();
  reloadSubs();
});

/* 统计卡点击入口：活跃订阅卡→切订阅页+活跃筛选；「另有 N 个已暂停」hint→已暂停筛选 */
function jumpFiltered(statusDim) {
  state.payDim = null;
  state.statusDim = statusDim;
  renderFilterChips();
  switchView("subs");
  window.scrollTo({ top: 0, behavior: "smooth" });
  reloadSubs();
}
$("#stat-active-card").addEventListener("click", () => jumpFiltered("active"));
$("#stat-paused-hint").addEventListener("click", (e) => {
  e.stopPropagation();   // hint 在活跃卡内部，点它只切已暂停，不冒泡成活跃
  jumpFiltered("paused");
});

/* ---------------- 添加/编辑弹窗 ---------------- */
function openModal(sub = null) {
  const f = state.form = { logoFile: null, logoPreview: null, clearLogo: false,
    color: sub?.color || hashPick(sub?.name || "S") };
  fillCurrencyOptions().then(() => {   // 确保下拉已填充再赋值
    $("#f-currency").value = sub?.currency || state.settings.base_currency;
  });
  $("#f-active").checked = sub ? !!sub.active : true;   // v1.6.3 暂停/恢复
  $("#modal-title").textContent = sub ? t("modalEdit") : t("modalAdd");
  $("#f-id").value = sub?.id || "";
  $("#f-name").value = sub?.name || "";
  $("#f-amount").value = sub ? sub.amount : "";
  cycleSel.set(sub?.cycle || "monthly");
  $("#f-date").value = sub?.next_billing_date || new Date().toISOString().slice(0, 10);
  document.querySelector(`input[name="f-pay"][value="${sub?.payment_method || "auto"}"]`).checked = true;
  $("#f-category").value = sub?.category || "";
  $("#f-url").value = sub?.url || "";
  $("#f-notes").value = sub?.notes || "";
  // v1.6.20 回血口径：拼车人数与回收记录（回收区块仅编辑模式显示）
  $("#f-share").value = sub && sub.share_count ? sub.share_count : "";   // beta.9：不拼车显示空占位，不误导为「0 人拼车」
  $("#f-mypaid").value = sub && sub.my_paid ? sub.my_paid : "";
  const rblock = $("#rebate-block");
  if (sub) { rblock.hidden = false; rebateCurOpen = false; renderRebates(sub.id); $("#f-rebate-date").value = new Date().toISOString().slice(0, 10); }
  else { rblock.hidden = true; $("#rebate-list").innerHTML = ""; }
  $("#btn-delete").classList.toggle("hidden", !sub);
  $("#f-logo").value = "";
  renderLogoPreview(sub);
  renderSwatches(f.color);
  $("#modal-mask").classList.remove("hidden");
  setTimeout(() => $("#f-name").focus(), 60);
}

function renderLogoPreview(sub) {
  const f = state.form, el = $("#logo-preview");
  if (f.logoPreview) { el.innerHTML = `<img src="${f.logoPreview}" alt="">`; return; }
  if (f.clearLogo || !(sub?.logo_url)) {
    el.style.background = f.color;
    el.textContent = ($("#f-name").value || "S")[0].toUpperCase();
    el.innerHTML = el.textContent; el.style.background = f.color;
    return;
  }
  el.innerHTML = `<img src="${esc(sub.logo_url)}" alt="">`;
}

function renderSwatches(active) {
  $("#color-swatches").innerHTML = PALETTE.map((c) =>
    `<button type="button" class="swatch ${c === active ? "active" : ""}" data-color="${c}"
      style="background:${c}" title="${c}"></button>`).join("");
}
$("#color-swatches").addEventListener("click", (e) => {
  const sw = e.target.closest(".swatch");
  if (!sw) return;
  state.form.color = sw.dataset.color;
  state.form.clearLogo = true; state.form.logoFile = null; state.form.logoPreview = null;
  renderSwatches(state.form.color);
  renderLogoPreview(currentSub());
});
$("#f-name").addEventListener("input", () => {
  if (!state.form.logoPreview && !state.form.logoFile) renderLogoPreview(currentSub());
});

function currentSub() {
  const id = Number($("#f-id").value);
  return id ? state.subs.find((s) => s.id === id) : null;
}

$("#btn-add").addEventListener("click", () => openModal());

/* 排序按钮：默认 → 金额 ↑ → 金额 ↓ 循环（按折算后金额） */
const SORT_LABEL = () => ({ "": t("sortDefault"), asc: t("sortAsc"), desc: t("sortDesc") });
$("#btn-sort").addEventListener("click", () => {
  const order = ["", "asc", "desc"];
  state.sort = order[(order.indexOf(state.sort) + 1) % order.length];
  $("#btn-sort").textContent = SORT_LABEL()[state.sort];
  renderSubs();
});
$("#btn-cancel").addEventListener("click", () => $("#modal-mask").classList.add("hidden"));

/* ---------------- 回收记录（v1.6.20 回血口径） ---------------- */
/* 金额展示复用 fmtMoney（符号前缀格式，44 行定义）。回收按订阅币种记账。 */
const rebateCurrency = (subId) => (state.subs || []).find((x) => x.id === subId)?.currency || "CNY";
/* 1.6.22-beta.1：本周期超过阈值折叠为汇总条（笔数+合计），记一笔后保持展开 */
const REBATE_FOLD_MAX = 5;
let rebateCurOpen = false;

async function renderRebates(subId) {
  const list = $("#rebate-list");
  try {
    const d = await api(`/api/subscriptions/${subId}/rebates`);
    const cur = rebateCurrency(subId);
    if (!d.rebates.length) { list.innerHTML = `<div class="muted small">${t("rebateEmpty")}</div>`; return; }
    // v1.6.20-beta.8 周期归属：本周期参与扣减，往期折叠为汇总条（对齐银行对账单的当前期明细化 + 历史收起模式）
    const row = (r, past) => `
      <div class="rebate-row${past ? " rebate-past" : ""}">
        <span class="rebate-date">${past ? fmtDateY(r.date) : fmtDate(r.date)}</span>
        <span class="rebate-note" title="${esc(r.note)}">${esc(r.note || t("rebateDefaultNote"))}${past ? `<em class="rebate-flag">${t("rebatePrevCycle")}</em>` : ""}</span>
        <span class="rebate-amt">-${fmtMoney(r.amount, cur)}</span>
        <button type="button" class="icon-btn" data-rebate-del="${r.id}" title="${t("actDelete")}"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M5 7h14M9 7V5h6v2m-7 0 1 13h6l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
      </div>`;
    const curRows = d.rebates.filter((r) => r.in_current_cycle);
    const pastRows = d.rebates.filter((r) => !r.in_current_cycle);
    const curBody = curRows.length
      ? curRows.map((r) => row(r, false)).join("")
        + `<div class="rebate-row rebate-total"><span>${t("rebateCurTotal")}</span><b>${fmtMoney(d.total, cur)}</b></div>`
      : `<div class="muted small" style="padding:4px 0;">${t("rebateCurEmpty")}</div>`;
    let html = curRows.length > REBATE_FOLD_MAX
      ? `<details class="rebate-fold rebate-fold-cur"${rebateCurOpen ? " open" : ""}>
          <summary>${t("rebateCurFold", curRows.length)} <b>${fmtMoney(d.total, cur)}</b><span class="fold-arrow" aria-hidden="true"></span></summary>
          ${curBody}
        </details>`
      : `<div class="rebate-group-label">${t("rebateCurLabel")}</div>${curBody}`;
    if (pastRows.length) {
      html += `
      <details class="rebate-fold">
        <summary>${t("rebatePastFold", pastRows.length)} ${fmtMoney(d.past_total, cur)}<span class="fold-arrow" aria-hidden="true"></span></summary>
        ${pastRows.map((r) => row(r, true)).join("")}
      </details>`;
    }
    list.innerHTML = html;
  } catch { list.innerHTML = `<div class="muted small">${t("rebateLoadFail")}</div>`; }
}

/* toggle 不冒泡，用捕获监听把本周期折叠条的展开状态带到下一次重渲染 */
$("#rebate-list").addEventListener("toggle", (e) => {
  const fold = e.target.closest?.(".rebate-fold-cur");
  if (fold) rebateCurOpen = fold.open;
}, true);

$("#rebate-list").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-rebate-del]");
  if (!btn) return;
  const subId = parseInt($("#f-id").value, 10);
  if (!subId) { toast(t("saveFirstRebate")); return; }
  try {
    await api(`/api/subscriptions/${subId}/rebates/${btn.dataset.rebateDel}`, { method: "DELETE" });
    toast(t("rebateDeleted"));
    renderRebates(subId);
  } catch (err) { toastErr("rebateDelFail", err); }
});

$("#btn-add-rebate").addEventListener("click", async () => {
  const subId = parseInt($("#f-id").value, 10);
  if (!subId) { toast(t("saveFirstRebate2")); return; }   // beta.10：新建未保存时订阅尚无 id
  const date = $("#f-rebate-date").value, amount = parseFloat($("#f-rebate-amount").value);
  if (!date || !amount || amount <= 0) { toast(t("rebateNeedDateAmt")); return; }
  try {
    await api(`/api/subscriptions/${subId}/rebates`,
      { method: "POST", body: { date, amount, note: $("#f-rebate-note").value.trim() } });
    $("#f-rebate-amount").value = ""; $("#f-rebate-note").value = "";
    toast(t("rebateSaved"));
    rebateCurOpen = true;   // 记完展开，新记录即时可见
    renderRebates(subId);
  } catch (err) { toastErr("rebateSaveFail", err); }
});
$("#modal-mask").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) $("#modal-mask").classList.add("hidden");
});

$("#btn-clear-logo").addEventListener("click", () => {
  state.form.logoFile = null; state.form.logoPreview = null; state.form.clearLogo = true;
  $("#f-logo").value = "";
  renderLogoPreview(currentSub());
  toast(t("logoCleared"));
});

$("#f-logo").addEventListener("change", () => {
  const file = $("#f-logo").files[0];
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { toast(t("logoInvalid")); return; }
  if (file.size > 2 * 1024 * 1024) { toast(t("logoTooBig")); return; }
  state.form.logoFile = file;
  state.form.clearLogo = false;
  const reader = new FileReader();
  reader.onload = () => { state.form.logoPreview = reader.result; renderLogoPreview(currentSub()); };
  reader.readAsDataURL(file);
});

$("#sub-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("#f-id").value;
  const name = $("#f-name").value.trim(), amount = $("#f-amount").value;
  if (!name || amount === "") { toast(t("needNameAmount")); return; }
  const body = {
    name, amount: Number(amount),
    currency: $("#f-currency").value.trim().toUpperCase(),
    cycle: cycleSel.get(),
    next_billing_date: $("#f-date").value,
    payment_method: document.querySelector('input[name="f-pay"]:checked').value,
    category: $("#f-category").value.trim(),
    url: $("#f-url").value.trim(),
    notes: $("#f-notes").value,
    color: state.form.color,
    active: $("#f-active").checked ? 1 : 0,
    share_count: Math.max(0, parseInt($("#f-share").value, 10) || 0),
    my_paid: Math.max(0, parseFloat($("#f-mypaid").value) || 0),
  };
  try {
    let saved;
    if (id) saved = await api(`/api/subscriptions/${id}`, { method: "PUT", body });
    else saved = await api("/api/subscriptions", { method: "POST", body });
    if (state.form.logoFile)
      await api(`/api/subscriptions/${saved.id}/logo`,
        { method: "POST", body: (() => { const fd = new FormData(); fd.append("file", state.form.logoFile); return fd; })() });
    else if (state.form.clearLogo && id)
      await api(`/api/subscriptions/${id}/logo`, { method: "DELETE" });
    $("#modal-mask").classList.add("hidden");
    toast(t("saved"));
    await refreshData(); renderAll();
  } catch (err) { toastErr("subSaveFail", err); }
});

$("#btn-delete").addEventListener("click", async () => {
  const sub = currentSub();
  if (!sub) return;
  try {
    await api(`/api/subscriptions/${sub.id}`, { method: "DELETE" });
    $("#modal-mask").classList.add("hidden");
    showUndoBar(sub.name, sub.id);
    await refreshData(); renderAll();
  } catch (err) { if (err.message !== "unauthorized") toast(err.message || t("actFail")); }
});

/* ---------------- 设置 ---------------- */
function currencyOptionList() {
  return state.ratesInfo.rates && Object.keys(state.ratesInfo.rates).length
    ? Object.keys(state.ratesInfo.rates).sort()
    : ["CNY", "USD", "EUR", "JPY", "GBP", "HKD", "TWD", "KRW", "SGD"];
}
let baseSel = null;
function renderSettings() {
  if (!baseSel)
    baseSel = buildSelect($("#set-base-currency"), {
      options: currencyOptionList().map((c) => ({ val: c, label: c })),
      value: state.settings.base_currency,
    });
  else
    baseSel.set(state.settings.base_currency);
  $("#set-remind-days").value = state.settings.remind_days;
  langSel.set(LANG);
  // 邮箱提醒（v1.4.0）
  $("#f-notify-enabled").checked = !!state.settings.notify_enabled;
  $("#f-notify-emails").value = state.settings.notify_emails || "";
  $("#f-notify-lead").value = state.settings.notify_lead_days;
  $("#notify-lead-preview").textContent = state.settings.notify_lead_days;
  $("#f-notify-hour").value = state.settings.notify_hour;
  $("#f-smtp-host").value = state.settings.smtp_host || "";
  $("#f-smtp-port").value = state.settings.smtp_port;
  $("#f-smtp-ssl").checked = !!state.settings.smtp_ssl;
  $("#f-smtp-user").value = state.settings.smtp_user || "";
  $("#f-smtp-pass").value = state.settings.smtp_pass || "";
  $("#rates-status").textContent = state.ratesInfo.updated_at
    ? t("rateStatusUpd", state.ratesInfo.updated_at) : t("rateStatusNone");
  api("/api/ics-url").then((r) => { $("#ics-url").value = location.origin + r.url; })
    .catch(() => { $("#ics-url").value = location.origin + "/api/calendar.ics"; });
  renderAppearanceControls();
  renderLoginControls();
  renderCatChips();
  renderCustomRates();   // 手动汇率面板（v1.6.1）
  loadPasswordUI();      // 登录密码面板（v1.7.2）
}

/* ---------------- 手动汇率面板（v1.6.1） ---------------- */
async function renderCustomRates() {
  const panel = $("#panel-custom-rates");
  if (!panel) return;
  let d;
  try { d = await api("/api/rates/custom"); } catch { return; }
  const hasMissing = d.missing.length > 0;
  const hasCustom = Object.keys(d.custom).length > 0;
  const superseded = new Set(d.superseded || []);
  // 三层显隐：无事=整块隐藏；有待折算或已设手动汇率才露面
  panel.style.display = (hasMissing || hasCustom) ? "" : "none";

  const missBox = $("#custom-rates-missing"), missList = $("#custom-rates-missing-list");
  missBox.style.display = hasMissing ? "" : "none";
  if (hasMissing) {
    $("#custom-rates-missing-title").textContent =
      t("crMissingTitle2", d.missing.length);
    missList.innerHTML = d.missing.map((c) => `
      <div class="cr-row" data-cur="${c}" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-weight:500;min-width:52px;">${c}</span>
        <span class="muted small">1 ${c} =</span>
        <input type="number" class="cr-rate" min="0" step="any" inputmode="decimal"
               style="width:110px;text-align:right;" placeholder="0.00">
        <span class="muted small">${d.base_currency}</span>
        <button class="btn small" data-action="cr-set" data-cur="${c}">${t("crConvert")}</button>
      </div>`).join("");
  }

  const actBox = $("#custom-rates-active"), actList = $("#custom-rates-active-list");
  actBox.style.display = hasCustom ? "" : "none";
  if (hasCustom) {
    actList.innerHTML = Object.entries(d.custom).map(([c, v]) => {
      const taken = superseded.has(c);
      const badge = taken
        ? `<span class="cr-badge cr-badge-auto">${t("crAutoTaken")}</span>`
        : `<span class="cr-badge cr-badge-manual">${t("crManual")}</span>`;
      return `
      <div class="cr-row" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-weight:500;min-width:0;">1 ${c} = ${v} ${d.base_currency}</span>
        ${badge}
        <button class="btn small ghost" data-action="cr-del" data-cur="${c}">${t("crRemove")}</button>
      </div>`;
    }).join("");
  }
}

$("#panel-custom-rates").addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const cur = btn.dataset.cur;
  try {
    if (btn.dataset.action === "cr-set") {
      const row = btn.closest(".cr-row");
      const v = parseFloat(row.querySelector(".cr-rate").value);
      if (!(v > 0)) { toast(t("crNeedPositive")); return; }
      const d = await api("/api/rates/custom", { method: "POST", body: { currency: cur, rate: v } });
      toast(t("crSetOk", cur, d.custom[cur] + " " + d.base_currency));
    } else if (btn.dataset.action === "cr-del") {
      await api(`/api/rates/custom/${cur}`, { method: "DELETE" });
      toast(t("crRemoveOk", cur));
    }
    await refreshData();      // 统计金额实时更新
    renderCustomRates();      // 面板刷新（含空态隐藏）
  } catch (err) { toast(err.message || t("actFail")); }
});

/* ---------------- 登录页设置面板（v1.5.0） ---------------- */
function renderLoginControls() {
  const s = state.settings;
  $("#f-login-title").value = s.login_title || "";
  $("#f-login-welcome").value = s.login_welcome || "";
  $("#login-mask").value = s.login_bg_mask;
  $("#login-mask-value").textContent = `${s.login_bg_mask}%`;
  const isUpload = s.login_bg && !s.login_bg.startsWith("preset:") && s.login_bg !== "none";
  document.querySelectorAll("#login-bg-picker .bg-card").forEach((b) => {
    const v = b.dataset.bg || "";
    b.classList.toggle("on",
      isUpload ? false : v === (s.login_bg || ""));   // 自定义上传后由 upload-line 呈现选中态
  });
  $("#login-bg-upload-line").classList.toggle("hidden", !isUpload);
  if (isUpload) $("#login-bg-upload-name").textContent = `✓ ${s.login_bg}`;
  const pv = $("#login-icon-preview");
  if (s.login_icon) pv.innerHTML = `<img src="/api/brand/login-icon?v=${encodeURIComponent(s.login_icon)}" alt="">`;
  else if (s.brand_icon) pv.innerHTML = `<img src="/api/brand/icon" alt="">`;
  else pv.textContent = (s.login_title || s.app_name || "S").trim().charAt(0).toUpperCase() || "S";
}

/* 背景卡即改即存（与外观预设一致） */
$("#login-bg-picker").addEventListener("click", (e) => {
  const b = e.target.closest("button.bg-card");
  if (!b) return;
  saveAppearance({ login_bg: b.dataset.bg || "" }, t("loginBgSaved"));
});

/* 遮罩滑条：拖动实时预览，松手落库 */
$("#login-mask").addEventListener("input", () => {
  $("#login-mask-value").textContent = `${$("#login-mask").value}%`;
  $("#login-view").style.setProperty("--login-mask-a", String($("#login-mask").value / 100));
});
$("#login-mask").addEventListener("change", () => {
  saveAppearance({ login_bg_mask: Number($("#login-mask").value) }, t("loginMaskSaved"));
});

/* 自定义登录页背景上传 / 删除 */
$("#login-bg-file").addEventListener("change", async () => {
  const f = $("#login-bg-file").files[0];
  if (!f) return;
  const fd = new FormData(); fd.append("file", f);
  try {
    const r = await api("/api/brand/login-background", { method: "POST", body: fd });
    state.settings.login_bg = r.login_bg;   // 上传接口已写入设置，前端只同步状态
    applyAppearance(); renderLoginControls();
    toast(t("loginBgSaved"));
  } catch (err) { toastErr("loginUploadFail", err); }
  $("#login-bg-file").value = "";
});
$("#btn-login-bg-clear").addEventListener("click", async () => {
  try {
    await api("/api/brand/login-background", { method: "DELETE" });
    state.settings.login_bg = "";
    applyAppearance(); renderLoginControls();
    toast(t("loginBgRemoved"));
  } catch (err) { toastErr("rebateDelFail", err); }
});

/* 登录页标题 / 欢迎语保存 */
$("#btn-save-login").addEventListener("click", async () => {
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: {
      login_title: $("#f-login-title").value,
      login_welcome: $("#f-login-welcome").value,
    }});
    applyAppearance(); renderLoginControls();
    toast(t("loginSaved"));
  } catch (err) { toastErr("subSaveFail", err); }
});

/* 登录页图标上传 / 删除（回落：品牌图标 → 标题首字母） */
$("#login-icon-file").addEventListener("change", async () => {
  const f = $("#login-icon-file").files[0];
  if (!f) return;
  const fd = new FormData(); fd.append("file", f);
  try {
    const r = await api("/api/brand/login-icon", { method: "POST", body: fd });
    state.settings.login_icon = r.login_icon;
    applyAppearance(); renderLoginControls();
    toast(t("loginIconSaved"));
  } catch (err) { toastErr("loginUploadFail", err); }
  $("#login-icon-file").value = "";
});
$("#btn-login-icon-clear").addEventListener("click", async () => {
  try {
    await api("/api/brand/login-icon", { method: "DELETE" });
    state.settings.login_icon = "";
    applyAppearance(); renderLoginControls();
    toast(t("loginIconRemoved"));
  } catch (err) { toastErr("rebateDelFail", err); }
});

/* ---------------- 分类管理（v1.5.0） ---------------- */
const BUILT_IN_CATS = CAT_KEYS.map((k) => [k, catLabel(k)]);   // [key, label]

function renderCatChips() {
  const box = $("#cat-chips");
  const custom = state.settings?.custom_categories || [];
  const builtIn = BUILT_IN_CATS.map(([k, label]) => `<span class="chip" title="${t("catBuiltIn")}">${label}</span>`).join("");
  if (!custom.length) { box.innerHTML = builtIn; return; }
  // A 案分组式（2026-12-30 拍板）：内置在前，自定义固定收尾成组不随流漂移，为空时整组隐藏
  box.innerHTML =
    builtIn +
    `<div class="chip-group"><div class="chip-group-label">${t("catCustomLabel")}</div>` +
    `<div class="chip-row">` +
    custom.map((c) =>
      `<span class="chip custom">${esc(c)}<button type="button" class="chip-del" data-cat="${esc(c)}" title="${t("catDelTitle")}">✕</button></span>`
    ).join("") +
    `</div></div>`;
}

async function saveCustomCats(cats, msg) {
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: { custom_categories: cats } });
  renderCatChips();
  if (msg) toast(msg);
  } catch (err) { toastErr("subSaveFail", err); }
}

async function addCustomCat() {
  const name = $("#f-new-cat").value.trim();
  if (!name) return;
  const custom = state.settings?.custom_categories || [];
  const dupBuiltIn = BUILT_IN_CATS.some(([k, label]) => k === name || label === name);
  if (dupBuiltIn || custom.includes(name)) { toast(t("catExists")); return; }
  if (custom.length >= 20) { toast(t("catMax20")); return; }
  await saveCustomCats([...custom, name], t("catAdded", name));
  $("#f-new-cat").value = "";
}

$("#btn-add-cat").addEventListener("click", addCustomCat);
$("#f-new-cat").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addCustomCat(); } });
$("#cat-chips").addEventListener("click", (e) => {
  const del = e.target.closest(".chip-del");
  if (!del) return;
  const cat = del.dataset.cat;
  const custom = (state.settings?.custom_categories || []).filter((c) => c !== cat);
  saveCustomCats(custom, t("catDeleted", cat));
})

/* 外观面板控件赋值（服务端值 → 控件） */
function renderAppearanceControls() {
  const s = state.settings;
  $("#set-app-name").value = s.app_name;
  $("#theme-color-input").value = s.theme_color || "";
  document.querySelectorAll('input[name="set-skin"]').forEach((r) => r.checked = r.value === (s.skin || "glass"));
  document.querySelectorAll("#chart-seg .seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.chart === (s.chart_style || "bars")));
  $("#bg-mask").value = s.bg_mask;
  $("#bg-mask-value").textContent = `${s.bg_mask}%`;
  document.querySelectorAll("#bg-presets .preset-swatch").forEach((b) =>
    b.classList.toggle("active", b.dataset.preset === (s.bg_image || "")));
  const bgPrev = $("#bg-preview");
  if (s.bg_image) {
    const url = s.bg_image.startsWith("preset:")
      ? `/assets/bg/${s.bg_image.slice(7)}.jpg`
      : "/api/brand/background";
    bgPrev.style.backgroundImage = `url("${url}")`;
    bgPrev.textContent = "";
  } else { bgPrev.style.backgroundImage = ""; bgPrev.textContent = t("bgNoImage"); }
  renderThemeSwatches();
}

function renderThemeSwatches() {
  const cur = state.settings.theme_color || "";
  /* v1.6.15 双色预览：左上=浅色模式色，右下=深色模式色（与 applyAccentColor 的 L+8/上限78 提亮规则一致） */
  const grad = (c) => {
    const [h, s, l] = hexToHsl(c);
    return `linear-gradient(135deg, ${c} 50%, hsl(${h | 0} ${s | 0}% ${Math.min(l + 8, 78).toFixed(1)}%) 50%)`;
  };
  $("#theme-swatches").innerHTML =
    `<button type="button" class="theme-swatch default ${!cur ? "active" : ""}" data-color="" title="${t("themeDefaultBlue")}"></button>` +
    THEME_PRESETS.map((c) =>
      `<button type="button" class="theme-swatch ${c === cur ? "active" : ""}" data-color="${c}" style="background:${grad(c)}" title="${c}"></button>`
    ).join("");
}

/* 外观即改即存：改一项立刻持久化 + 应用，多端下一次打开自动一致 */
async function saveAppearance(patch, msg) {
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: patch });
    applyAppearance();
    if ("chart_style" in patch) {
      document.querySelectorAll("#chart-seg .seg-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.chart === (state.settings.chart_style || "bars")));
      renderCategoryChart();   // v1.6.12 修复：切换图表样式后立即重绘（此前仅刷新页面才生效）
    }
    if ("theme_color" in patch) renderThemeSwatches();
    if ("bg_image" in patch || "skin" in patch) renderAppearanceControls();   // v1.6.19 修复：切预设背景后立即刷新选中外环；1.7.0 起皮肤变更也刷新（联动实色提示）
    if (msg) toast(msg);
  } catch (err) { toastErr("subSaveFail", err); }
}

$("#theme-swatches").addEventListener("click", (e) => {
  const sw = e.target.closest(".theme-swatch");
  if (sw) saveAppearance({ theme_color: sw.dataset.color }, t("themeSaved"));
});
$("#theme-color-input").addEventListener("change", (e) => {
  const v = e.target.value.trim();
  if (v && !/^#[0-9a-fA-F]{6}$/.test(v)) { toast(t("colorInvalid")); return; }
  saveAppearance({ theme_color: v }, t("themeSaved"));
});
$("#btn-theme-reset").addEventListener("click", () => saveAppearance({ theme_color: "" }, t("themeSaved")));
$("#skin-row").addEventListener("change", (e) => {
  if (e.target.name === "set-skin") saveAppearance({ skin: e.target.value }, t("skinSaved"));
});
$("#chart-seg").addEventListener("click", (e) => {
  const btn = e.target.closest(".seg-btn");
  if (btn) saveAppearance({ chart_style: btn.dataset.chart }, t("chartSaved"));
});
$("#set-app-name").addEventListener("change", (e) => {
  const v = e.target.value.trim();
  if (!v || v.length > 12) { toast(t("nameInvalid")); return; }
  saveAppearance({ app_name: v }, t("nameSaved"));
});
$("#btn-name-reset").addEventListener("click", () => saveAppearance({ app_name: "SubDeck" }, t("nameSaved")));
$("#bg-mask").addEventListener("input", (e) => {
  $("#bg-mask-value").textContent = `${e.target.value}%`;   // 实时预览，不落库
  $("#bg-layer").style.setProperty("--bg-mask-a", e.target.value / 100);
});
$("#bg-mask").addEventListener("change", (e) => saveAppearance({ bg_mask: Number(e.target.value) }));
$("#bg-presets").addEventListener("click", (e) => {
  const b = e.target.closest(".preset-swatch");
  if (!b) return;
  if (b.dataset.preset) {          // 预设：点选即用（覆盖上传背景）
    saveAppearance({ bg_image: b.dataset.preset }, t("bgPresetSaved"));
  } else {                          // 无背景：走 DELETE 清理上传文件并置空
    api("/api/brand/background", { method: "DELETE" }).then(() => {
      state.settings.bg_image = "";
      applyAppearance(); renderAppearanceControls();
      toast(t("bgCleared"));
    }).catch((err) => { toastErr("opFailPrefix", err); });
  }
});
$("#btn-bg-clear").addEventListener("click", async () => {
  try {
    await api("/api/brand/background", { method: "DELETE" });
    state.settings.bg_image = "";
    applyAppearance(); renderAppearanceControls();
    toast(t("bgCleared"));
  } catch (err) { toastErr("opFailPrefix", err); }
});
$("#btn-icon-clear").addEventListener("click", async () => {
  try {
    await api("/api/brand/icon", { method: "DELETE" });
    state.settings.brand_icon = "";
    applyAppearance();
    toast(t("iconCleared"));
  } catch (err) { toastErr("opFailPrefix", err); }
});

/* 大图自动压缩：长边 ≤1920、JPEG 0.85，手机拍的照片也能直接传 */
function compressImage(file, maxEdge = 1920, quality = 0.85) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxEdge / Math.max(im.naturalWidth, im.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(im.naturalWidth * scale);
      canvas.height = Math.round(im.naturalHeight * scale);
      canvas.getContext("2d").drawImage(im, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => blob ? res(new File([blob], "bg.jpg", { type: "image/jpeg" })) : rej(new Error("compress")),
        "image/jpeg", quality);
    };
    im.onerror = rej;
    im.src = url;
  });
}

$("#set-bg-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { toast(t("logoInvalid")); return; }
  if (file.size > 4 * 1024 * 1024) { toast(t("bgTooBig")); return; }
  try {
    const fd = new FormData();
    fd.append("file", await compressImage(file));
    const r = await api("/api/brand/background", { method: "POST", body: fd });
    state.settings.bg_image = r.bg_image;
    applyAppearance(); renderAppearanceControls();
    toast(t("bgUploaded"));
  } catch (err) { toastErr("uploadFail", err); }
});
$("#set-icon-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { toast(t("logoInvalid")); return; }
  if (file.size > 2 * 1024 * 1024) { toast(t("logoTooBig")); return; }
  try {
    const fd = new FormData();
    fd.append("file", file);   // 图标保持原图（清晰度优先），大小由后端兜底
    const r = await api("/api/brand/icon", { method: "POST", body: fd });
    state.settings.brand_icon = r.brand_icon;
    applyAppearance();
    toast(t("iconUploaded"));
  } catch (err) { toastErr("uploadFail", err); }
});

$("#btn-save-settings").addEventListener("click", async () => {
  try {
    const oldBase = state.settings.base_currency;
    state.settings = await api("/api/settings", { method: "PUT", body: {
      base_currency: baseSel.get(),
      remind_days: Number($("#set-remind-days").value),
    }});
    toast(t("settingsSaved"));
    if (state.settings.base_currency !== oldBase) {
      toast(t("baseCurrencySwitched", state.settings.base_currency));
    }
    await refreshData(); renderAll();
  } catch (err) { toastErr("subSaveFail", err); }
});

/* ---------------- 邮箱提醒（v1.4.0） ---------------- */
$("#btn-save-notify").addEventListener("click", async () => {
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: {
      notify_enabled: $("#f-notify-enabled").checked,
      notify_emails: $("#f-notify-emails").value,
      notify_lead_days: Number($("#f-notify-lead").value),
      notify_hour: Number($("#f-notify-hour").value),
      smtp_host: $("#f-smtp-host").value,
      smtp_port: Number($("#f-smtp-port").value),
      smtp_ssl: $("#f-smtp-ssl").checked,
      smtp_user: $("#f-smtp-user").value,
      smtp_pass: $("#f-smtp-pass").value,
    }});
    renderSettings();   // 回填服务端规范化后的值
    toast(state.settings.notify_enabled ? t("notifySavedOn") : t("notifySavedOff"));
  } catch (err) { toastErr("subSaveFail", err); }
});

$("#btn-test-notify").addEventListener("click", async () => {
  const r = $("#notify-test-result");
  r.classList.remove("hidden");
  r.textContent = t("testMailSending");
  try {
    const res = await api("/api/notify/test", { method: "POST", body: {
      notify_emails: $("#f-notify-emails").value,
      smtp_host: $("#f-smtp-host").value,
      smtp_port: Number($("#f-smtp-port").value),
      smtp_ssl: $("#f-smtp-ssl").checked,
      smtp_user: $("#f-smtp-user").value,
      smtp_pass: $("#f-smtp-pass").value,
    }});
    r.textContent = "✓ " + res.info;
  } catch (err) {
    if (err.message !== "unauthorized") r.textContent = "✗ " + err.message;
  }
});

$("#f-notify-lead").addEventListener("input", () => {
  $("#notify-lead-preview").textContent = $("#f-notify-lead").value || 3;
});

$("#ics-url").addEventListener("click", () => $("#ics-url").select());   // 点击全选整条 URL，防止只复制到尾部 token

$("#btn-copy-ics").addEventListener("click", async () => {
  const url = $("#ics-url").value;
  try { await navigator.clipboard.writeText(url); toast(t("copied")); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = url; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove(); toast(t("copied"));
  }
});

// 重置日历订阅链接（v1.6.19）：二次确认，旧链接立即作废
$("#btn-reset-ics").addEventListener("click", () => $("#ics-reset-mask").classList.remove("hidden"));
$("#btn-ics-reset-cancel").addEventListener("click", () => $("#ics-reset-mask").classList.add("hidden"));
$("#ics-reset-mask").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) $("#ics-reset-mask").classList.add("hidden");
});
$("#btn-ics-reset-go").addEventListener("click", async () => {
  try {
    const r = await api("/api/ics-token/reset", { method: "POST" });
    $("#ics-url").value = location.origin + r.url;
    $("#ics-reset-mask").classList.add("hidden");
    toast(t("icsResetOk"));
  } catch {
    toast(t("icsResetFail"));
  }
});

$("#btn-logout").addEventListener("click", async () => {
  await api("/api/logout", { method: "POST" });
  toast(t("logoutOk"));
  showLogin();
});

/* ---------------- 登录密码面板（v1.7.2，移植自 Specus 密码模块） ---------------- */
async function loadPasswordUI() {
  try {
    const d = await api("/api/auth-password");
    const src = { custom: t("pwSourceCustom"), env: t("pwSourceEnv"), none: t("pwSourceNone") };
    $("#pw-source").textContent = src[d.source] || d.source;
    $("#pw-reset-warn").classList.toggle("hidden", !d.reset_pending);
  } catch (e) {
    $("#pw-source").textContent = t("pwSourceFail");
  }
}

(function () {
  function pwStrengthLabel(pw) {
    /* 非阻断式强度提示：只给建议，不强拦 */
    const classes = /[a-z]/.test(pw) + /[A-Z]/.test(pw) + /\d/.test(pw) + /[^a-zA-Z0-9]/.test(pw);
    if (pw.length >= 12 && classes >= 3) return [t("pwStrengthStrong"), "var(--ok)"];
    if (pw.length >= 8 && classes >= 2) return [t("pwStrengthMid"), "var(--warn, #c8a24a)"];
    return [t("pwStrengthWeak"), "var(--danger)"];
  }

  function generatePassword() {
    /* 系统密码学随机源；四类字符各至少一个，避开外观歧义字符 */
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ", lower = "abcdefghijkmnpqrstuvwxyz";
    const digits = "23456789", symbols = "!@#$%^&*-_=+";
    const all = upper + lower + digits + symbols;
    const buf = new Uint32Array(48);
    crypto.getRandomValues(buf);
    let idx = 0;
    const pick = set => set[buf[idx++ % buf.length] % set.length];
    const chars = [pick(upper), pick(lower), pick(digits), pick(symbols)];
    for (let i = 4; i < 20; i++) chars.push(pick(all));
    /* Fisher-Yates 打乱（同一随机源），避免类字符位置固定 */
    for (let i = chars.length - 1; i > 0; i--) {
      const j = buf[idx++ % buf.length] % (i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join("");
  }

  async function copyToClipboard(text) {
    /* 剪贴板三级策略：安全上下文用 Clipboard API；非安全上下文（局域网 http 直连）
       降级 execCommand + 移出视口的 textarea（iOS 需 setSelectionRange）；均失败返回 false。 */
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* 降级 */ }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.style.top = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  async function savePassword() {
    const pw = $("#pw-new").value;
    if (!pw || pw.length < 8 || pw.length > 128) { toast(t("pwLenInvalid")); return; }
    openConfirm(t("pwConfirmBody"), async () => {
      try {
        await api("/api/auth-password", { method: "PUT", body: { password: pw } });
        /* 与退出登录同口径：改密后当前设备也回登录页，当场用新密码验证 */
        await api("/api/logout", { method: "POST" });
        showLogin();
        $("#login-password").value = "";
        toast(t("pwSaved"));
      } catch (e) {
        const msg = $("#pw-msg");
        msg.textContent = t("pwSaveFail") + (e.message || "");
        msg.classList.remove("hidden");
      }
    }, t("pwConfirmTitle"));
  }

  $("#pw-generate").addEventListener("click", () => {
    $("#pw-new").value = generatePassword();
    $("#pw-new").dispatchEvent(new Event("input"));
  });
  $("#pw-show").addEventListener("click", () => {
    const on = $("#pw-show").getAttribute("aria-pressed") !== "true";
    $("#pw-show").setAttribute("aria-pressed", String(on));
    $("#pw-show").classList.toggle("on", on);
    $("#pw-show").title = on ? t("pwShowOn") : t("pwShowOff");
    $("#pw-new").type = on ? "text" : "password";
  });
  $("#pw-copy").addEventListener("click", async () => {
    const pw = $("#pw-new").value;
    if (!pw) return;
    const ok = await copyToClipboard(pw);
    if (ok) {
      toast(t("pwCopyOk"));
    } else {
      toast(t("pwCopyFail"));
    }
  });
  $("#pw-new").addEventListener("input", () => {
    const st = $("#pw-strength"), pw = $("#pw-new").value;
    if (!pw) { st.hidden = true; return; }
    const [label, color] = pwStrengthLabel(pw);
    st.textContent = t("pwStrengthPrefix") + label;
    st.style.color = color;
    st.hidden = false;
  });
  $("#pw-save").addEventListener("click", savePassword);
})();

/* ---------------- 启动 ---------------- */
boot().catch((err) => {
  toastErr("loadFailPrefix", err);
});

/* ---------- 数据备份：导出 / 导入 / 回滚（v1.6.11） ---------- */
(function () {
  const mask = document.getElementById("export-mask");
  const btnExport = document.getElementById("btn-export");
  if (!btnExport || !mask) return;
  const btnRollback = document.getElementById("btn-rollback");
  const note = document.getElementById("backup-note");

  // 回滚按钮显隐：有存档才显示
  api("/api/import-status").then((r) => {
    if (r.has_rollback) btnRollback.classList.remove("hidden");
  }).catch(() => {});

  /* 导出：弹选项 → 下载 → 按是否含敏感给出对应提醒 */
  btnExport.addEventListener("click", () => mask.classList.remove("hidden"));
  document.getElementById("btn-export-cancel").addEventListener("click", () => mask.classList.add("hidden"));
  mask.addEventListener("click", (e) => { if (e.target === mask) mask.classList.add("hidden"); });
  document.getElementById("btn-export-go").addEventListener("click", async () => {
    const sensitive = document.getElementById("export-sensitive").checked ? 1 : 0;
    mask.classList.add("hidden");
    try {
      const resp = await fetch(`/api/export?sensitive=${sensitive}`, { credentials: "same-origin" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const blob = await resp.blob();
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `subdeck-backup-${stamp}.zip`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      toast(sensitive
        ? t("exportOkSensitive")
        : t("exportOkClean"));
    } catch { toast(t("exportFail")); }
  });

  /* 导入：选文件 → 确认覆盖 → 上传 → 全量刷新 */
  const fileInput = document.getElementById("import-file");
  document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    fileInput.value = "";
    if (!file) return;
    openConfirm(t("importConfirm", file.name), async () => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await fetch("/api/import", { method: "POST", body: fd, credentials: "same-origin" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.detail || "HTTP " + r.status);
      toast(j.sensitive
        ? t("importOkSensitive")
        : t("importOkClean"));
      await refreshData(); renderAll();
      btnRollback.classList.remove("hidden");
      note.textContent = t("lastImportNote", (j.exported_at || "").slice(0, 10), j.subscriptions, j.assets);
    } catch (e) { toast(t("importFail") + e.message); }
    });
  });

  /* 回滚：恢复到最近一次导入前 */
  btnRollback.addEventListener("click", () => {
    openConfirm(t("rollbackConfirm"), async () => {
    try {
      const r = await fetch("/api/import/rollback", { method: "POST", credentials: "same-origin" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.detail || "HTTP " + r.status);
      toast(t("rollbackOk"));
      await refreshData(); renderAll();
      btnRollback.classList.add("hidden");
      note.textContent = "";
    } catch (e) { toast(t("rollbackFail") + e.message); }
    });
  });
})();

/* ---------- 设置页左导航：点击平滑滚动 + 滚动高亮联动（v1.6.9，仅 ≥1024 显示） ---------- */
(function () {
  const nav = document.getElementById("settings-nav");
  if (!nav) return;
  // 点击：拦截默认跳转，平滑滚动 + 不污染浏览器历史
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", a.getAttribute("href"));
  });
  // scrollspy：以视口 15% 高度线为参考，压在哪张卡片上就高亮哪项（rAF 节流，确定性取位无竞态）
  const links = [...nav.querySelectorAll("a")];
  const targets = links
    .map((a) => ({ a, el: document.getElementById(a.getAttribute("href").slice(1)) }))
    .filter((x) => x.el);
  let ticking = false;
  function spy() {
    ticking = false;
    let cur = null;
    // 已滚动到页面底部：强制高亮最后一项（否则末尾卡片永远到不了参考线）
    const doc = document.documentElement;
    if (scrollY + innerHeight >= doc.scrollHeight - 4 && targets.length) {
      cur = targets[targets.length - 1].a;
    } else {
      const line = window.innerHeight * 0.15;
      for (const { a, el } of targets) {
        if (el.style.display === "none") continue;
        if (el.getBoundingClientRect().top <= line) cur = a;
      }
    }
    links.forEach((a) => a.classList.toggle("on", a === cur));
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(spy); }
  }, { passive: true });
  spy();
  // 「手动汇率」面板按需显示/隐藏时，导航项同步显隐
  const mr = document.getElementById("panel-custom-rates");
  const mrLink = targets.find((x) => x.el.id === "panel-custom-rates")?.a;
  if (mr && mrLink) {
    const sync = () => { mrLink.style.display = mr.style.display === "none" ? "none" : ""; };
    sync();
    new MutationObserver(sync).observe(mr, { attributes: true, attributeFilter: ["style"] });
  }
})();
