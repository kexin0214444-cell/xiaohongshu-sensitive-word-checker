// 2025年小红书敏感词库 - 分类存储
const sensitiveWords = {
    // 绝对化用语
    absolute: [
        '最', '第一', '唯一', '顶级', '极致', '完美', '最好', '最佳', '最强', '最快',
        '最便宜', '最贵', '最有效', '最安全', '最专业', '最权威', '最受欢迎', '最畅销',
        '全球第一', '全国第一', '行业第一', '世界第一', '史上第一', '史上最', '史上唯一',
        '100%', '百分百', '绝对', '必定', '一定', '肯定', '必然', '必须', '完全',
        '全部', '所有', '任何', '永远', '永久', '终身', '一辈子', '无限', '无穷',
        '无与伦比', '无可替代', '无懈可击', '无与伦比', '独一无二', '绝无仅有'
    ],
    
    // 权威性词汇
    authority: [
        '国家领导人', '国家认证', '国家免检', '国家专利', '国家批准', '国家推荐',
        '政府认证', '政府推荐', '政府批准', '官方认证', '官方推荐', '官方授权',
        '质量免检', '免检产品', '免检标志', '免检认证', '免检证书',
        '权威认证', '权威机构', '权威专家', '权威推荐', '权威认可',
        '国际认证', '国际标准', '国际专利', '国际认可', '国际推荐',
        'FDA认证', 'CE认证', 'ISO认证', 'GMP认证', 'QS认证',
        '专家推荐', '医生推荐', '教授推荐', '院士推荐', '大师推荐',
        '央视推荐', '央视认证', '央视广告', '央视合作', '央视指定',
        '人民日报', '新华社', '人民网', '新华网', '央视网'
    ],
    
    // 虚假承诺
    promise: [
        '包过', '稳赚', '稳赚不赔', '保证', '保证有效', '保证成功', '保证赚钱',
        '包治', '包好', '包退', '包换', '包满意', '包成功', '包见效',
        '无效退款', '无效退钱', '无效退货', '无效赔偿', '无效全额退款',
        '零风险', '无风险', '低风险', '风险为零', '风险全无',
        '稳赚', '稳赚不赔', '稳赚不亏', '稳赚保本', '稳赚保利',
        '一夜暴富', '快速致富', '轻松赚钱', '躺着赚钱', '日赚', '月赚',
        '立即见效', '马上见效', '立刻见效', '瞬间见效', '秒见效',
        '100%有效', '百分百有效', '绝对有效', '必定有效', '一定有效',
        '承诺', '保证', '担保', '确保', '确保有效', '确保成功'
    ],
    
    // 医疗功效夸大
    medical: [
        '防脱发', '生发', '治疗脱发', '治愈脱发', '根治脱发',
        '改善睡眠', '治疗失眠', '治愈失眠', '根治失眠',
        '治疗', '治愈', '根治', '康复', '痊愈', '恢复',
        '抗癌', '防癌', '抗癌细胞', '杀死癌细胞', '抑制癌细胞',
        '降血压', '降血糖', '降血脂', '治疗高血压', '治疗糖尿病',
        '减肥', '瘦身', '减脂', '燃脂', '快速减肥', '快速瘦身',
        '美白', '祛斑', '去皱', '抗衰老', '抗老化', '延缓衰老',
        '增强免疫力', '提高免疫力', '改善免疫力', '修复免疫力',
        '排毒', '清毒', '解毒', '净化', '清理毒素', '排出毒素',
        '壮阳', '补肾', '补气', '补血', '补脑', '补钙', '补锌',
        '消炎', '抗菌', '杀菌', '消毒', '灭菌', '除菌',
        '止痛', '镇痛', '止痒', '止泻', '止血', '止咳',
        '预防疾病', '预防癌症', '预防心脏病', '预防糖尿病',
        '延年益寿', '长生不老', '返老还童', '青春永驻'
    ],
    
    // 其他违禁词
    other: [
        '免费', '免费送', '免费领取', '免费试用', '免费体验', '免费获取',
        '限时', '限时抢购', '限时优惠', '限时特价', '限时折扣', '限时秒杀',
        '抢购', '秒杀', '抢', '抢购中', '秒杀中', '限时抢',
        '特价', '特惠', '超低价', '超值', '超便宜', '超划算',
        '最后', '最后机会', '最后一天', '最后期限', '最后期限',
        '仅限', '仅此一次', '仅限今天', '仅限今日', '仅限本周',
        '错过', '错过后悔', '错过就没有', '错过不再有',
        '立即', '马上', '立刻', '现在', '现在购买', '立即购买',
        '点击', '点击购买', '点击领取', '点击获取', '点击下载',
        '加微信', '加V', '加QQ', '扫码', '扫一扫', '二维码',
        '代理', '加盟', '招商', '招代理', '招加盟', '招代理',
        '投资', '理财', '赚钱', '月入', '年入', '收入',
        '贷款', '借款', '借钱', '放贷', '高利贷', '网贷',
        '赌博', '博彩', '彩票', '投注', '下注', '押注',
        '色情', '黄色', '成人', '18禁', '限制级',
        '政治', '敏感', '反动', '分裂', '独立',
        '暴力', '血腥', '恐怖', '惊悚', '吓人',
        '迷信', '算命', '占卜', '风水', '看相',
        '传销', '直销', '拉人头', '发展下线', '金字塔',
        '假货', '山寨', '仿冒', '假冒', '伪劣',
        '刷单', '刷量', '刷赞', '刷评论', '刷粉丝',
        '代购', '走私', '逃税', '避税', '偷税'
    ]
};

// 检测敏感词
function detectSensitiveWords(text) {
    const results = [];
    const foundWords = new Set();
    
    // 遍历所有分类
    Object.keys(sensitiveWords).forEach(category => {
        sensitiveWords[category].forEach(word => {
            // 使用正则表达式匹配（支持中文和英文）
            const regex = new RegExp(word, 'gi');
            const matches = text.matchAll(regex);
            
            for (const match of matches) {
                const wordKey = `${word}-${category}-${match.index}`;
                if (!foundWords.has(wordKey)) {
                    foundWords.add(wordKey);
                    results.push({
                        word: match[0],
                        category: category,
                        index: match.index,
                        length: match[0].length
                    });
                }
            }
        });
    });
    
    // 按位置排序
    results.sort((a, b) => a.index - b.index);
    
    return results;
}

// 高亮显示敏感词
function highlightSensitiveWords(text, results) {
    if (results.length === 0) {
        return text;
    }
    
    // 从后往前替换，避免索引变化
    let highlightedText = text;
    const sortedResults = [...results].sort((a, b) => b.index - a.index);
    
    sortedResults.forEach(result => {
        const before = highlightedText.substring(0, result.index);
        const match = highlightedText.substring(result.index, result.index + result.length);
        const after = highlightedText.substring(result.index + result.length);
        
        const highlightClass = result.category;
        const highlighted = `<span class="highlight ${highlightClass}" title="${getCategoryName(result.category)}">${match}</span>`;
        
        highlightedText = before + highlighted + after;
    });
    
    return highlightedText;
}

// 获取分类名称
function getCategoryName(category) {
    const names = {
        'absolute': '绝对化用语',
        'authority': '权威性词汇',
        'promise': '虚假承诺',
        'medical': '医疗功效夸大',
        'other': '其他违禁词'
    };
    return names[category] || '违禁词';
}

// 统计各类敏感词数量
function getStatistics(results) {
    const stats = {
        absolute: 0,
        authority: 0,
        promise: 0,
        medical: 0,
        other: 0,
        total: results.length
    };
    
    results.forEach(result => {
        stats[result.category]++;
    });
    
    return stats;
}

// 显示统计信息
function displayStatistics(stats) {
    const statisticsDiv = document.getElementById('statistics');
    
    if (stats.total === 0) {
        statisticsDiv.innerHTML = '<p style="color: #27ae60; font-weight: 600;">✅ 恭喜！未检测到敏感词，您的文案可以安全发布。</p>';
        return;
    }
    
    const categoryNames = {
        'absolute': '绝对化用语',
        'authority': '权威性词汇',
        'promise': '虚假承诺',
        'medical': '医疗功效夸大',
        'other': '其他违禁词'
    };
    
    let html = '<h4 style="margin-bottom: 10px; color: #e74c3c;">⚠️ 检测到敏感词：</h4>';
    html += `<p style="margin-bottom: 10px;"><strong>总计：${stats.total} 个敏感词</strong></p>`;
    
    Object.keys(stats).forEach(key => {
        if (key !== 'total' && stats[key] > 0) {
            html += `<div class="statistics-item">${categoryNames[key]}：<strong>${stats[key]}</strong> 个</div>`;
        }
    });
    
    statisticsDiv.innerHTML = html;
}

// 主检测函数
function performCheck() {
    const textInput = document.getElementById('textInput');
    const resultOutput = document.getElementById('resultOutput');
    const text = textInput.value.trim();
    
    if (!text) {
        resultOutput.innerHTML = '<p class="placeholder" style="color: #e74c3c;">⚠️ 请输入要检测的文案内容</p>';
        document.getElementById('statistics').innerHTML = '';
        return;
    }
    
    // 检测敏感词
    const results = detectSensitiveWords(text);
    
    // 高亮显示
    const highlightedText = highlightSensitiveWords(text, results);
    resultOutput.innerHTML = highlightedText;
    
    // 显示统计
    const stats = getStatistics(results);
    displayStatistics(stats);
}

// 清空输入
function clearInput() {
    document.getElementById('textInput').value = '';
    document.getElementById('charCount').textContent = '0';
    document.getElementById('resultOutput').innerHTML = '<p class="placeholder">检测结果将显示在这里...</p>';
    document.getElementById('statistics').innerHTML = '';
}

// 更新字符计数
function updateCharCount() {
    const textInput = document.getElementById('textInput');
    const charCount = document.getElementById('charCount');
    const count = textInput.value.length;
    charCount.textContent = count;
    
    if (count > 1800) {
        charCount.style.color = '#e74c3c';
    } else if (count > 1500) {
        charCount.style.color = '#f39c12';
    } else {
        charCount.style.color = '#999';
    }
}

// 事件监听
document.addEventListener('DOMContentLoaded', function() {
    const checkBtn = document.getElementById('checkBtn');
    const clearBtn = document.getElementById('clearBtn');
    const textInput = document.getElementById('textInput');
    
    checkBtn.addEventListener('click', performCheck);
    clearBtn.addEventListener('click', clearInput);
    textInput.addEventListener('input', updateCharCount);
    
    // 支持键盘快捷键
    textInput.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            performCheck();
        }
    });
});
