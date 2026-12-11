(function () {
    const STORAGE_KEY = 'optipack_lang';

    const DICT = {
        zh: {
            'app.pageTitle': 'OptiPack 3D - 智能装箱系统',
            'app.subtitle': '智能装箱系统',
            'nav.tour': '新手导览',
            'nav.changelog': '更新日志',
            'nav.demo': '加载演示数据',
            'nav.import': 'Excel导入清单',
            'nav.optimize': '智能一键装箱优化',
            'nav.optimizing': '计算中...',
            'tooltip.formatTitle': '请按图所示格式制作清单',
            'tooltip.formatNote': '提示：标准 Excel 需包含 <strong>型号、尺寸(长*宽*高)、数量</strong> 表头。',
            'panel.container': '容器空间设置',
            'container.presetLabel': '标准预设规格',
            'preset.40HQ.SPECIAL': '40尺专用特殊规格 (40HQ.SPECIAL: 11.8m x 2.35m x 2.65m)',
            'preset.20GP': '20尺集装箱 (20GP: 5.9m x 2.35m x 2.39m)',
            'preset.40GP': '40尺集装箱 (40GP: 12.0m x 2.35m x 2.39m)',
            'preset.40HQ': '40尺高柜 (40HQ: 12.0m x 2.35m x 2.70m)',
            'preset.TRUCK42': '标准4.2米厢式货车 (4.2m x 2.1m x 2.1m)',
            'preset.PALLET': '标准欧洲托盘 (1.2m x 0.8m x 1.5m)',
            'preset.BOX_L': '大型物流周转箱 (60cm x 40cm x 35cm)',
            'preset.CUSTOM': '自定义容器尺寸...',
            'container.width': '宽度W(mm)',
            'container.height': '高度H(mm)',
            'container.length': '长度L(mm)',
            'container.maxWeight': '最大承重(kg)',
            'panel.items': '待装货物清单',
            'mode.box': '长方体货物',
            'mode.cylinder': '圆柱体货物',
            'table.name': '名称 / 色块',
            'table.dimBox': '尺寸 (W×H×L mm)',
            'table.dimCyl': '尺寸 (直径D × 长度L mm)',
            'table.qty': '数量',
            'table.weight': '单重',
            'table.rot': '旋转',
            'table.ops': '操作',
            'opt.uniform': '数量递减',
            'opt.volume': '体积递减',
            'opt.transverse': '柜门横竖填充',
            'opt.reset': '恢复默认',
            'stat.utilization': '总体空间利用率',
            'stat.volume': '占用体积 / 总容量',
            'stat.weight': '已载重 / 最大承重',
            'stat.items': '已装件数 / 总件数',
            'toast.overflowPre': '空间/承重不足，有',
            'toast.overflowPost': '件物品未能装入当前容器！',
            'toast.successPre': '完美匹配：当前清单所有',
            'toast.successPost': '件货物已经全部装入！',
            'view.iso': '透视轴测',
            'view.top': '顶视图',
            'view.side': '侧视图',
            'view.front': '正视图',
            'view.wireframe': '容器外框',
            'tip.step': '装箱序号:',
            'tip.dim': '规格尺寸:',
            'tip.weight': '单件重量:',
            'tip.coord': '摆放坐标:',
            'player.step': '步骤',
            'speed.05': '0.5x 慢速',
            'speed.10': '1.0x 正常',
            'speed.20': '2.0x 快速',
            'speed.50': '5.0x 极速',
            'btn.manifest': '查看放入/未放入清单',
            'btn.exportExcel': '导出Excel明细',
            'modal.title': '装箱作业明细清单报表',
            'modal.packedTabPre': '📊 各尺寸规格装箱详单 (共',
            'modal.packedTabPost': '种尺寸)',
            'modal.unpackedTabPre': '❌ 未放入/剩余汇总 (',
            'modal.unpackedTabPost': '件)',
            'modal.thIdx': '序号',
            'modal.thColor': '颜色',
            'modal.thName': '物品名称',
            'modal.thDim': '单件尺寸 (W×H×L) mm',
            'modal.thWeight': '单重 (kg)',
            'modal.thPlanned': '应装总数',
            'modal.thPacked': '放入件数(a) (精准锁定)',
            'modal.thUnpacked': '未放件数(b)',
            'modal.thStatus': '装载状态',
            'modal.thUnpackedCount': '未放入总件数',
            'modal.thReason': '原因 / 状态说明',
            'modal.footerNote': '随意加减<strong>放入件数(a)</strong>后，该物品将被锁定剔除削减权重，完成独立的精准个数装箱',
            'modal.repack': '确定修改并重新智能装箱',
            'status.all': '全部装入 ✅',
            'status.none': '未能装入 ❌',
            'status.partial': '部分装入 ⚠️',
            'msg.clearConfirm': '确认清空所有待装货物清单吗？',
            'msg.needOptimize': '请先执行智能装箱优化',
            'msg.needItems': '请先添加待装物品清单',
            'msg.loadingLib': '正在按需加载导出组件...',
            'msg.libFailed': '组件加载失败，请检查网络连接后重试',
            'msg.customContainer': '自定义规格',
            'msg.defaultCargo': '货物',
            'msg.newItemPrefix': '新物品_',
            'msg.pieceUnit': '件',
            'msg.defaultReason': '容器空间或承重限制超标',
            'msg.lockedTitle': '已锁定为精准个数，不参与数量/体积递减',
            'msg.customRepack': '🎯 定制数量重装',
            'lang.toggleText': 'EN'
        },
        en: {
            'app.pageTitle': 'OptiPack 3D - 3D Container Loading Optimizer',
            'app.subtitle': '3D Container Loading',
            'nav.tour': 'Tour',
            'nav.changelog': 'Changelog',
            'nav.demo': 'Load Demo',
            'nav.import': 'Import Excel',
            'nav.optimize': 'Optimize Loading',
            'nav.optimizing': 'Packing...',
            'tooltip.formatTitle': 'Expected Spreadsheet Columns',
            'tooltip.formatNote': 'Tip: Include <strong>Model, Dimensions (L*W*H), Quantity</strong> headers.',
            'panel.container': 'Container Settings',
            'container.presetLabel': 'Standard Presets',
            'preset.40HQ.SPECIAL': '40ft Special HQ (40HQ.SPECIAL: 11.8m x 2.35m x 2.65m)',
            'preset.20GP': '20ft Container (20GP: 5.9m x 2.35m x 2.39m)',
            'preset.40GP': '40ft Container (40GP: 12.0m x 2.35m x 2.39m)',
            'preset.40HQ': '40ft High Cube (40HQ: 12.0m x 2.35m x 2.70m)',
            'preset.TRUCK42': '4.2m Box Truck (4.2m x 2.1m x 2.1m)',
            'preset.PALLET': 'Euro Pallet Stack (1.2m x 0.8m x 1.5m)',
            'preset.BOX_L': 'Large Logistics Crate (60cm x 40cm x 35cm)',
            'preset.CUSTOM': 'Custom Dimensions...',
            'container.width': 'Width W (mm)',
            'container.height': 'Height H (mm)',
            'container.length': 'Length L (mm)',
            'container.maxWeight': 'Max Payload (kg)',
            'panel.items': 'Cargo List',
            'mode.box': 'Box Cargo',
            'mode.cylinder': 'Cylinder Rolls',
            'table.name': 'Name / Color',
            'table.dimBox': 'Size (W×H×L mm)',
            'table.dimCyl': 'Size (Dia D × Len L mm)',
            'table.qty': 'Qty',
            'table.weight': 'Unit Wt',
            'table.rot': 'Rotate',
            'table.ops': 'Del',
            'opt.uniform': 'Qty Reduce',
            'opt.volume': 'Vol Reduce',
            'opt.transverse': 'Door Fill',
            'opt.reset': 'Reset',
            'stat.utilization': 'Space Utilization',
            'stat.volume': 'Volume Used / Cap',
            'stat.weight': 'Weight / Max Load',
            'stat.items': 'Packed / Total',
            'toast.overflowPre': 'Capacity exceeded:',
            'toast.overflowPost': 'item(s) could not fit.',
            'toast.successPre': 'Optimal fit: all',
            'toast.successPost': 'item(s) loaded!',
            'view.iso': 'Isometric',
            'view.top': 'Top',
            'view.side': 'Side',
            'view.front': 'Front',
            'view.wireframe': 'Wireframe',
            'tip.step': 'Step:',
            'tip.dim': 'Dimensions:',
            'tip.weight': 'Unit Weight:',
            'tip.coord': 'Coords (mm):',
            'player.step': 'Step',
            'speed.05': '0.5x Slow',
            'speed.10': '1.0x Normal',
            'speed.20': '2.0x Fast',
            'speed.50': '5.0x Turbo',
            'btn.manifest': 'View Manifest',
            'btn.exportExcel': 'Export Excel',
            'modal.title': 'Container Loading Manifest',
            'modal.packedTabPre': '📊 Packed Breakdown (',
            'modal.packedTabPost': 'SKUs)',
            'modal.unpackedTabPre': '❌ Unpacked Summary (',
            'modal.unpackedTabPost': 'pcs)',
            'modal.thIdx': '#',
            'modal.thColor': 'Color',
            'modal.thName': 'Item Name',
            'modal.thDim': 'Dimensions (W×H×L) mm',
            'modal.thWeight': 'Unit Wt (kg)',
            'modal.thPlanned': 'Planned',
            'modal.thPacked': 'Packed (a) (Locked)',
            'modal.thUnpacked': 'Unpacked (b)',
            'modal.thStatus': 'Status',
            'modal.thUnpackedCount': 'Unpacked Qty',
            'modal.thReason': 'Reason / Note',
            'modal.footerNote': 'Adjusting <strong>Packed (a)</strong> locks that SKU against auto-reduction for exact count control.',
            'modal.repack': 'Apply & Repack',
            'status.all': 'All Packed ✅',
            'status.none': 'Unpacked ❌',
            'status.partial': 'Partial ⚠️',
            'msg.clearConfirm': 'Clear all cargo rows?',
            'msg.needOptimize': 'Please run packing optimization first.',
            'msg.needItems': 'Please add cargo items first.',
            'msg.loadingLib': 'Loading export module...',
            'msg.libFailed': 'Failed to load library. Check your network and retry.',
            'msg.customContainer': 'Custom Container',
            'msg.defaultCargo': 'Cargo',
            'msg.newItemPrefix': 'Item_',
            'msg.pieceUnit': 'pcs',
            'msg.defaultReason': 'Space or weight limit exceeded',
            'msg.lockedTitle': 'Locked to exact count (excluded from auto-reduction)',
            'msg.customRepack': '🎯 Custom Lock Repack',
            'lang.toggleText': '中文'
        }
    };

    let currentLang = 'zh';
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'zh') currentLang = saved;
    } catch (_) {}

    function t(key, fallback) {
        const table = DICT[currentLang] || DICT.zh;
        if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
        if (Object.prototype.hasOwnProperty.call(DICT.zh, key)) return DICT.zh[key];
        return fallback !== undefined ? fallback : key;
    }

    function applyDOM() {
        document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
        document.title = t('app.pageTitle', document.title);

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (!key) return;
            const val = t(key);
            if (el.getAttribute('data-i18n-html') === '1') {
                el.innerHTML = val;
            } else {
                el.textContent = val;
            }
        });

        const langBtn = document.getElementById('btn-lang-toggle');
        if (langBtn) {
            langBtn.textContent = t('lang.toggleText', currentLang === 'en' ? '中文' : 'EN');
        }
    }

    function setLang(next) {
        currentLang = next === 'en' ? 'en' : 'zh';
        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {}
        applyDOM();
        return currentLang;
    }

    function getLang() {
        return currentLang;
    }

    window.OptiI18n = {
        getLang,
        setLang,
        t,
        applyDOM
    };
})();
