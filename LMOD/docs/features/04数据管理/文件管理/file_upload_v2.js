// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    renderFolderTree();
    renderFileTable();
    renderBindLists();
    renderSingleBindSelects();
    populateFolderBindSelect();

    // 点击其他地方关闭右键菜单
    document.addEventListener('click', () => {
        document.getElementById('folderContextMenu').classList.remove('show');
    });

    // 全页拖拽阻止默认
    document.addEventListener('dragover', (e) => e.preventDefault());
    document.addEventListener('drop', (e) => e.preventDefault());
});

// ==================== 文件夹树 ====================
function renderFolderTree() {
    const container = document.getElementById('folderTree');
    container.innerHTML = renderFolderNodes(folders, 0);
}

function renderFolderNodes(nodes, level) {
    return nodes.map(node => {
        const hasChildren = node.children && node.children.length > 0;
        const isActive = node.id === state.currentFolder;
        let patientHtml = '';
        if (node.patient) {
            const badgeClass = node.patientInherited ? 'inherited' : 'direct';
            const tip = node.patientInherited ? `继承自父级` : '';
            patientHtml = `<span class="patient-badge ${badgeClass}" title="${tip}">${node.patient}${node.patientInherited ? ' (继承)' : ''}</span>`;
        }

        return `
        <div>
            <div class="folder-node ${isActive ? 'active' : ''}"
                 onclick="selectFolder('${node.id}')"
                 oncontextmenu="showFolderContext(event, '${node.id}')">
                ${hasChildren
                ? `<span class="folder-toggle expanded" onclick="event.stopPropagation(); toggleFolder('${node.id}')"><i class="ph ph-chevron-right"></i></span>`
                : '<span style="width:16px; display:inline-block;"></span>'}
                <i class="ph ph-folder${isActive ? '-open' : ''} folder-icon text-sm"></i>
                <span class="flex-1 truncate text-xs">${node.name}</span>
                ${patientHtml}
                <button class="text-gray-400 hover:text-gray-600" style="opacity: 0; transition: opacity 0.2s; margin-left: auto;"
                    onclick="event.stopPropagation(); showFolderContext(event, '${node.id}')"
                    onmouseenter="this.style.opacity=1" onmouseleave="this.style.opacity=0">
                    <i class="ph ph-ellipsis-vertical text-xs"></i>
                </button>
            </div>
            ${hasChildren ? `<div class="folder-children" id="folder-children-${node.id}">${renderFolderNodes(node.children, level + 1)}</div>` : ''}
        </div>
    `;
    }).join('');
}

function selectFolder(folderId) {
    state.currentFolder = folderId;
    state.selectedFiles.clear();
    updateBatchBar();
    renderFolderTree();
    renderFileTable();
    updateBreadcrumb();
}

function toggleFolder(folderId) {
    const childrenEl = document.getElementById(`folder-children-${folderId}`);
    if (childrenEl) {
        childrenEl.classList.toggle('hidden');
        const toggleEl = childrenEl.previousElementSibling?.querySelector('.folder-toggle');
        if (toggleEl) toggleEl.classList.toggle('expanded');
    }
}

function updateBreadcrumb() {
    const name = findFolderName(folders, state.currentFolder);
    document.getElementById('breadcrumbCurrent').textContent = name || '全部文件';
}

function findFolderName(nodes, id) {
    for (const node of nodes) {
        if (node.id === id) return node.name;
        if (node.children) {
            const found = findFolderName(node.children, id);
            if (found) return found;
        }
    }
    return null;
}

function findFolderPath(nodes, id, path) {
    for (const node of nodes) {
        if (node.id === id) return [...path, node.name];
        if (node.children) {
            const found = findFolderPath(node.children, id, [...path, node.name]);
            if (found) return found;
        }
    }
    return null;
}

// ==================== 文件表格 ====================
function renderFileTable() {
    const tbody = document.getElementById('fileTableBody');
    const filteredFiles = getFilesForCurrentFolder();

    if (filteredFiles.length === 0) {
        tbody.innerHTML = '';
        document.getElementById('emptyState').classList.remove('hidden');
        document.getElementById('totalCount').textContent = '0';
        return;
    }

    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('totalCount').textContent = filteredFiles.length;

    tbody.innerHTML = filteredFiles.map(file => {
        const isSelected = state.selectedFiles.has(file.id);
        const isPaired = !!file.pairId;
        const pairedFile = isPaired ? files.find(f => f.id === file.pairId) : null;
        const isVCF = file.format === 'vcf';
        const statusHtml = getStatusHtml(file.status);
        const formatIcon = getFormatIcon(file.format);
        const folderPath = findFolderPath(folders, file.folder, []);

        return `
        <tr class="${isSelected ? 'selected' : ''} slide-up" data-id="${file.id}">
            <td>
                <div class="ck-box ${isSelected ? 'checked' : ''}" onclick="toggleFileSelect(${file.id})">
                    <i class="ph ph-check"></i>
                </div>
            </td>
            <td>
                <div>
                    <div class="flex items-center gap-2">
                        <i class="ph ${formatIcon} text-sm opacity-60"></i>
                        <span class="font-medium" style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${file.name}">${file.name}</span>
                        ${isPaired ? `<span class="pair-badge" title="配对文件: ${pairedFile ? pairedFile.name : ''}"><i class="ph ph-link"></i> 配对</span>` : (file.format.startsWith('fastq') ? '<span class="pair-badge unpaired" title="未找到配对文件"><i class="ph ph-warning"></i> 未配对</span>' : '')}
                    </div>
                    ${folderPath ? `<div class="file-path mt-1">${folderPath.join(' / ')}</div>` : ''}
                </div>
            </td>
            <td><span class="text-xs text-gray-500">${file.format}</span></td>
            <td><span class="text-xs text-gray-500">${formatFileSize(file.size)}</span></td>
            <td>
                ${file.tag !== '-' ? `<span class="text-xs px-2 py-0.5 rounded-full" style="background: #ede9fe; color: #7c3aed;">${file.tag}</span>` : '<span class="text-xs text-gray-300">-</span>'}
            </td>
            <td><span class="text-xs text-gray-500">${file.source}</span></td>
            <td><span class="text-xs text-gray-500">${file.category}</span></td>
            <td>
                ${file.patient ? `<span class="text-xs font-medium" style="color: #2563eb;">${file.patient}</span>` : '<span class="text-xs text-gray-300">-</span>'}
            </td>
            <td><span class="text-xs text-gray-500">${file.vendor}</span></td>
            <td>${statusHtml}</td>
            <td>
                <div class="flex items-center gap-1">
                    <button class="action-btn primary tooltip" data-tip="预览" onclick="previewFile(${file.id})">
                        <i class="ph ph-eye"></i>
                    </button>
                    <button class="action-btn tooltip" data-tip="移动" onclick="moveFile(${file.id})">
                        <i class="ph ph-arrows-up-down-left-right"></i>
                    </button>
                    <button class="action-btn tooltip" data-tip="重命名" onclick="renameFile(${file.id})">
                        <i class="ph ph-pen"></i>
                    </button>
                    <button class="action-btn primary tooltip" data-tip="绑定" onclick="openSingleBindModal(${file.id})">
                        <i class="ph ph-link"></i>
                    </button>
                    ${isVCF ? `<button class="action-btn tooltip" data-tip="${file.status === 'parsed' ? '查看日志' : '解析'}" onclick="${file.status === 'parsed' ? `showParseLog(${file.id})` : `openParseConfirm(${file.id})`}">
                        <i class="ph ${file.status === 'parsed' ? 'ph-file-text' : 'ph-gear'}"></i>
                    </button>` : ''}
                    <button class="action-btn danger tooltip" data-tip="删除" onclick="deleteFile(${file.id})">
                        <i class="ph ph-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `;
    }).join('');
}

function getFilesForCurrentFolder() {
    if (state.currentFolder === 'lanwei') return files;
    return files.filter(f => f.folder === state.currentFolder);
}

function formatFileSize(sizeKB) {
    const kb = parseFloat(sizeKB);
    if (isNaN(kb)) return sizeKB;
    if (kb >= 1024 * 1024) return (kb / 1024 / 1024).toFixed(2) + ' GB';
    if (kb >= 1024) return (kb / 1024).toFixed(2) + ' MB';
    return kb.toFixed(2) + ' KB';
}

function getStatusHtml(status) {
    const map = {
        'pending': '<span class="status-tag pending"><i class="ph ph-circle" style="font-size: 6px;"></i> 待绑定</span>',
        'bound': '<span class="status-tag bound"><i class="ph ph-check-circle" style="font-size: 10px;"></i> 已绑定</span>',
        'parsing': '<span class="status-tag parsing pulse"><i class="ph ph-spinner" style="font-size: 10px;"></i> 解析中</span>',
        'parsed': '<span class="status-tag parsed"><i class="ph ph-check-circle" style="font-size: 10px;"></i> 已解析</span>',
        'error': '<span class="status-tag error"><i class="ph ph-exclamation-circle" style="font-size: 10px;"></i> 解析失败</span>',
    };
    return map[status] || map['pending'];
}

function getFormatIcon(format) {
    const map = {
        'fastq.gz': 'ph-dna',
        'fastq': 'ph-dna',
        'vcf': 'ph-file-text',
        'bam': 'ph-dna',
        'sam': 'ph-dna',
        'xlsx': 'ph-file-spreadsheet',
        'csv': 'ph-file-csv',
        'xls': 'ph-file-spreadsheet',
    };
    return map[format] || 'ph-file';
}

// ==================== 文件选择 ====================
function toggleFileSelect(fileId) {
    if (state.selectedFiles.has(fileId)) {
        state.selectedFiles.delete(fileId);
    } else {
        state.selectedFiles.add(fileId);
    }
    updateBatchBar();
    renderFileTable();
}

function toggleSelectAll() {
    const filteredFiles = getFilesForCurrentFolder();
    if (state.selectedFiles.size === filteredFiles.length) {
        state.selectedFiles.clear();
    } else {
        filteredFiles.forEach(f => state.selectedFiles.add(f.id));
    }
    updateBatchBar();
    renderFileTable();
}

function clearSelection() {
    state.selectedFiles.clear();
    updateBatchBar();
    renderFileTable();
}

function updateBatchBar() {
    const bar = document.getElementById('batchBar');
    const count = state.selectedFiles.size;
    if (count > 0) {
        bar.classList.remove('hidden');
        document.getElementById('selectedCount').textContent = count;
    } else {
        bar.classList.add('hidden');
    }
}

// ==================== 拖拽上传 ====================
function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
        state.uploadFiles = droppedFiles;
        state.uploadStep = 1;
        showUploadModal();
    }
}

function handleModalDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleModalDragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleModalDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const droppedFiles = Array.from(e.dataTransfer.files);
    addUploadFiles(droppedFiles);
}

function triggerFileInput() {
    document.getElementById('fileInput').click();
}

function triggerModalFileInput() {
    document.getElementById('modalFileInput').click();
}

function handleFileSelect(e) {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
        state.uploadFiles = selectedFiles;
        state.uploadStep = 1;
        showUploadModal();
    }
}

function handleModalFileSelect(e) {
    const selectedFiles = Array.from(e.target.files);
    addUploadFiles(selectedFiles);
}

function addUploadFiles(newFiles) {
    state.uploadFiles = [...state.uploadFiles, ...newFiles];
    renderUploadFileList();
}

function renderUploadFileList() {
    const container = document.getElementById('uploadFileItems');
    const countEl = document.getElementById('uploadFileCount');
    const sizeEl = document.getElementById('uploadTotalSize');
    const listEl = document.getElementById('uploadFileList');

    if (state.uploadFiles.length === 0) {
        listEl.classList.add('hidden');
        return;
    }

    listEl.classList.remove('hidden');
    countEl.textContent = state.uploadFiles.length;
    const totalBytes = state.uploadFiles.reduce((sum, f) => sum + (f.size || 0), 0);
    sizeEl.textContent = formatBytes(totalBytes);

    container.innerHTML = state.uploadFiles.map((file, idx) => {
        const size = formatBytes(file.size || 0);
        const path = file.webkitRelativePath || file.name;
        return `
        <div class="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg text-xs">
            <div class="flex items-center gap-2 flex-1 min-w-0">
                <i class="ph ph-file text-gray-400"></i>
                <span class="truncate" title="${path}">${path}</span>
            </div>
            <div class="flex items-center gap-3 ml-4">
                <span class="text-gray-400 whitespace-nowrap">${size}</span>
                <button onclick="removeUploadFile(${idx})" class="text-gray-400 hover:text-rose-500">
                    <i class="ph ph-xmark"></i>
                </button>
            </div>
        </div>
    `;
    }).join('');
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    if (bytes < 1024 * 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2) + ' MB';
    return (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';
}

function removeUploadFile(idx) {
    state.uploadFiles.splice(idx, 1);
    renderUploadFileList();
}

function clearUploadFiles() {
    state.uploadFiles = [];
    renderUploadFileList();
}

// ==================== 上传弹窗（三步流程） ====================
function showUploadModal() {
    state.uploadStep = 1;
    document.getElementById('uploadModal').classList.add('show');
    updateUploadSteps();
}

function closeUploadModal() {
    document.getElementById('uploadModal').classList.remove('show');
    state.uploadFiles = [];
    state.uploadStep = 1;
}

function updateUploadSteps() {
    const step = state.uploadStep;
    // 步骤指示器
    const s1 = document.getElementById('uploadStep1');
    const s2 = document.getElementById('uploadStep2');
    const s3 = document.getElementById('uploadStep3');
    s1.className = 'step-item ' + (step === 1 ? 'active' : (step > 1 ? 'done' : 'inactive'));
    s2.className = 'step-item ' + (step === 2 ? 'active' : (step > 2 ? 'done' : 'inactive'));
    s3.className = 'step-item ' + (step === 3 ? 'active' : 'inactive');
    if (step > 1) s1.style.borderRadius = '8px 0 0 8px';
    else s1.style.borderRadius = '8px 0 0 8px';
    if (step === 3) s3.style.borderRadius = '0 8px 8px 0';

    // 内容区
    document.getElementById('uploadStep1Content').classList.toggle('hidden', step !== 1);
    document.getElementById('uploadStep2Content').classList.toggle('hidden', step !== 2);
    document.getElementById('uploadStep3Content').classList.toggle('hidden', step !== 3);

    // 上一步按钮
    document.getElementById('uploadPrevBtn').classList.toggle('hidden', step === 1 || step === 3);

    // 确认按钮
    const confirmBtn = document.getElementById('uploadConfirmBtn');
    if (step === 3) {
        confirmBtn.classList.add('hidden');
    } else {
        confirmBtn.classList.remove('hidden');
    }
}

function uploadNextStep() {
    const step = state.uploadStep;
    if (step === 1) {
        if (state.uploadFiles.length === 0) {
            ElementUI.Message.warning('请先选择要上传的文件');
            return;
        }
        state.uploadStep = 2;
        renderUploadPreview();
    } else if (step === 2) {
        state.uploadStep = 3;
        startUpload();
    }
    updateUploadSteps();
}

function uploadPrevStep() {
    if (state.uploadStep > 1) {
        state.uploadStep--;
        updateUploadSteps();
    }
}

function renderUploadPreview() {
    const container = document.getElementById('uploadPreviewList');
    container.innerHTML = state.uploadFiles.slice(0, 10).map(file => {
        const path = file.webkitRelativePath || file.name;
        const size = formatBytes(file.size || 0);
        return `<div class="flex items-center gap-2 py-1"><i class="ph ph-file text-gray-400"></i><span>${path}</span><span class="text-gray-400 ml-auto">${size}</span></div>`;
    }).join('');
    if (state.uploadFiles.length > 10) {
        container.innerHTML += `<div class="text-gray-400">... 还有 ${state.uploadFiles.length - 10} 个文件</div>`;
    }
}

function startUpload() {
    const progressList = document.getElementById('uploadProgressList');
    progressList.innerHTML = state.uploadFiles.map((file, idx) => {
        const path = file.webkitRelativePath || file.name;
        return `
        <div class="flex items-center gap-3 py-2" id="upload-item-${idx}">
            <i class="ph ph-file text-gray-400"></i>
            <span class="text-sm flex-1 truncate">${path}</span>
            <span class="text-xs text-gray-400 upload-status" id="upload-status-${idx}">等待中</span>
            <div class="progress-track" style="width: 96px;">
                <div class="fill" id="upload-progress-${idx}" style="width: 0%"></div>
            </div>
        </div>
    `;
    }).join('');
    document.getElementById('uploadProgressText').textContent = '准备上传...';
    document.getElementById('uploadTotalProgress').style.width = '0%';
    document.getElementById('uploadTotalProgress').classList.remove('done');
    simulateUpload();
}

function simulateUpload() {
    let current = 0;
    const total = state.uploadFiles.length;

    function uploadNext() {
        if (current >= total) {
            document.getElementById('uploadProgressText').textContent = '全部上传完成！';
            document.getElementById('uploadTotalProgress').style.width = '100%';
            document.getElementById('uploadTotalProgress').classList.add('done');

            // 添加到文件列表
            state.uploadFiles.forEach((file, idx) => {
                const ext = getExtension(file.name);
                files.push({
                    id: Date.now() + idx,
                    name: file.name,
                    format: ext,
                    size: (file.size / 1024).toFixed(2),
                    tag: '-',
                    source: '本地上传',
                    category: extCategoryMap[ext] || '-',
                    patient: null,
                    vendor: '-',
                    status: 'pending',
                    pairId: null,
                    folder: state.currentFolder,
                });
            });

            // 自动检测 FASTQ 配对
            detectFastqPairs();

            renderFileTable();
            showUploadQueuePanel();
            return;
        }

        const statusEl = document.getElementById(`upload-status-${current}`);
        const progressEl = document.getElementById(`upload-progress-${current}`);
        statusEl.textContent = '上传中';
        statusEl.style.color = 'var(--life-red)';

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20 + 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                progressEl.style.width = '100%';
                progressEl.classList.add('done');
                statusEl.textContent = '完成';
                statusEl.style.color = '#10b981';

                current++;
                const totalProgress = ((current / total) * 100).toFixed(0);
                document.getElementById('uploadTotalProgress').style.width = totalProgress + '%';
                document.getElementById('uploadProgressText').textContent = `已上传 ${current}/${total} 个文件`;
                setTimeout(uploadNext, 200);
            } else {
                progressEl.style.width = progress + '%';
            }
        }, 150);
    }

    uploadNext();
}

function getExtension(filename) {
    const parts = filename.split('.');
    if (parts.length <= 1) return '';
    // 处理 .fastq.gz 等双后缀
    if (parts.length >= 3 && parts[parts.length - 1] === 'gz') {
        return parts[parts.length - 2] + '.' + parts[parts.length - 1];
    }
    return parts[parts.length - 1];
}

function showUploadQueuePanel() {
    document.getElementById('uploadQueuePanel').classList.add('show');
    document.getElementById('queueStatus').textContent = `${state.uploadFiles.length}/${state.uploadFiles.length}`;
}

function hideUploadPanel() {
    document.getElementById('uploadQueuePanel').classList.remove('show');
}

function minimizeUploadPanel() { }

// ==================== FASTQ 自动配对检测 ====================
function detectFastqPairs() {
    const fastqFiles = files.filter(f => f.format === 'fastq.gz' || f.format === 'fq.gz');
    const paired = new Set();

    for (const file of fastqFiles) {
        if (paired.has(file.id)) continue;
        if (file.pairId) continue;

        for (const pattern of pairPatterns) {
            const match = file.name.match(pattern.forward);
            if (match) {
                const baseName = match[1];
                const reverseName = baseName + file.name.substring(match[0].length - 6).replace(/R1/, 'R2').replace(/_1\./, '_2.').replace(/_forward\./, '_reverse.');
                // 简化匹配：查找同目录下对应的 R2 文件
                const r2File = fastqFiles.find(f =>
                    f.id !== file.id &&
                    f.folder === file.folder &&
                    !paired.has(f.id) &&
                    (f.name.includes(baseName + '_R2') || f.name.includes(baseName + '_2') || f.name.includes(baseName + '_reverse'))
                );
                if (r2File) {
                    file.pairId = r2File.id;
                    r2File.pairId = file.id;
                    paired.add(file.id);
                    paired.add(r2File.id);
                    break;
                }
            }
        }
    }
}

// ==================== 批量绑定 ====================
function openBatchBindModal(dim) {
    if (state.selectedFiles.size === 0) return;
    document.getElementById('bindModal').classList.add('show');
    document.getElementById('bindFileCount').textContent = state.selectedFiles.size;
    switchBindDim(dim || 'patient');
    renderBindPreview();
}

function closeBindModal() {
    document.getElementById('bindModal').classList.remove('show');
}

function switchBindDim(dim) {
    state.bindDim = dim;
    document.querySelectorAll('.dim-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.dim === dim);
    });
    document.getElementById('bindDimPatient').classList.toggle('hidden', dim !== 'patient');
    document.getElementById('bindDimCategory').classList.toggle('hidden', dim !== 'category');
    document.getElementById('bindDimVendor').classList.toggle('hidden', dim !== 'vendor');
    renderBindPreview();
}

function renderBindLists() {
    const patientList = document.getElementById('bindPatientList');
    patientList.innerHTML = patients.map(p => `
    <div class="select-list-item" data-id="${p.id}" onclick="toggleBindItem('patient', '${p.id}')">
        <div class="ck-box"><i class="ph ph-check"></i></div>
        <div class="flex-1">
            <div class="text-sm font-medium">${p.name}</div>
            <div class="text-xs text-gray-400">${p.code}</div>
        </div>
    </div>
`).join('');

    const categoryList = document.getElementById('bindCategoryList');
    categoryList.innerHTML = categories.map(c => `
    <div class="select-list-item" data-id="${c.id}" onclick="toggleBindItem('category', '${c.id}')">
        <div class="ck-box"><i class="ph ph-check"></i></div>
        <i class="ph ${c.icon} ${c.color} text-sm"></i>
        <span class="text-sm">${c.name}</span>
    </div>
`).join('');

    const vendorList = document.getElementById('bindVendorList');
    vendorList.innerHTML = vendors.map(v => `
    <div class="select-list-item" data-id="${v.id}" onclick="toggleBindItem('vendor', '${v.id}')">
        <div class="ck-box"><i class="ph ph-check"></i></div>
        <span class="text-sm">${v.name}</span>
    </div>
`).join('');
}

const bindSelections = { patient: null, category: null, vendor: null };

function toggleBindItem(dim, id) {
    bindSelections[dim] = bindSelections[dim] === id ? null : id;
    const listEl = document.getElementById(`bind${dim.charAt(0).toUpperCase() + dim.slice(1)}List`);
    listEl.querySelectorAll('.select-list-item').forEach(item => {
        const isSelected = item.dataset.id === bindSelections[dim];
        item.classList.toggle('selected', isSelected);
        item.querySelector('.ck-box').classList.toggle('checked', isSelected);
    });
    renderBindPreview();
}

function filterBindList(dim) {
    const search = document.getElementById(`bind${dim.charAt(0).toUpperCase() + dim.slice(1)}Search`).value.toLowerCase();
    const list = document.getElementById(`bind${dim.charAt(0).toUpperCase() + dim.slice(1)}List`);
    list.querySelectorAll('.select-list-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(search) ? '' : 'none';
    });
}

function renderBindPreview() {
    const preview = document.getElementById('bindPreview');
    const selectedFiles = files.filter(f => state.selectedFiles.has(f.id));
    const patient = bindSelections.patient ? patients.find(p => p.id === bindSelections.patient) : null;
    const category = bindSelections.category ? categories.find(c => c.id === bindSelections.category) : null;
    const vendor = bindSelections.vendor ? vendors.find(v => v.id === bindSelections.vendor) : null;

    preview.innerHTML = selectedFiles.slice(0, 5).map(f => {
        const parts = [];
        if (patient) parts.push(`患者: ${patient.name}`);
        if (category) parts.push(`分类: ${category.name}`);
        if (vendor) parts.push(`厂商: ${vendor.name}`);
        return `<div class="flex items-center gap-2"><span class="text-gray-600 truncate" style="max-width: 200px;">${f.name}</span>${parts.length ? '<span class="text-gray-400">→</span>' : ''}<span style="color: var(--life-red);">${parts.join(' | ')}</span></div>`;
    }).join('');
    if (selectedFiles.length > 5) {
        preview.innerHTML += `<div class="text-gray-400">... 还有 ${selectedFiles.length - 5} 个文件</div>`;
    }
    if (selectedFiles.length === 0) {
        preview.innerHTML = '<div class="text-gray-400">请先选择文件</div>';
    }
}

function applyBatchBind() {
    const patient = bindSelections.patient ? patients.find(p => p.id === bindSelections.patient) : null;
    const category = bindSelections.category ? categories.find(c => c.id === bindSelections.category) : null;
    const vendor = bindSelections.vendor ? vendors.find(v => v.id === bindSelections.vendor) : null;

    state.selectedFiles.forEach(fileId => {
        const file = files.find(f => f.id === fileId);
        if (file) {
            if (patient) file.patient = patient.name;
            if (category) file.category = category.name;
            if (vendor) file.vendor = vendor.name;
            if (patient || category || vendor) file.status = 'bound';
        }
    });

    closeBindModal();
    clearSelection();
    renderFileTable();
}

// ==================== 单文件绑定 ====================
function openSingleBindModal(fileId) {
    const file = files.find(f => f.id === fileId);
    if (!file) return;
    state.singleBindFile = file;
    document.getElementById('singleBindModal').classList.add('show');
    document.getElementById('singleBindFileName').textContent = file.name;

    document.getElementById('singleBindPatient').value = patients.find(p => p.name === file.patient)?.id || '';
    document.getElementById('singleBindCategory').value = categories.find(c => c.name === file.category)?.id || '';
    document.getElementById('singleBindVendor').value = vendors.find(v => v.name === file.vendor)?.id || '';

    // VCF文件时高亮厂商选择
    const vendorWrap = document.getElementById('singleBindVendorWrap');
    if (file.format === 'vcf') {
        vendorWrap.style.display = '';
    } else {
        vendorWrap.style.display = 'none';
    }

    const tagsContainer = document.getElementById('singleBindTags');
    tagsContainer.innerHTML = tags.map(tag => `
    <button class="tag-chip ${file.tag === tag ? 'selected' : ''}"
        onclick="toggleSingleTag(this, '${tag}')">
        ${tag}
    </button>
`).join('');
}

function closeSingleBindModal() {
    document.getElementById('singleBindModal').classList.remove('show');
}

function toggleSingleTag(el, tag) {
    el.classList.toggle('selected');
}

function renderSingleBindSelects() {
    const patientSelect = document.getElementById('singleBindPatient');
    const categorySelect = document.getElementById('singleBindCategory');
    const vendorSelect = document.getElementById('singleBindVendor');

    patients.forEach(p => {
        patientSelect.innerHTML += `<option value="${p.id}">${p.name} (${p.code})</option>`;
    });
    categories.forEach(c => {
        categorySelect.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
    vendors.forEach(v => {
        vendorSelect.innerHTML += `<option value="${v.id}">${v.name}</option>`;
    });
}

function applySingleBind() {
    const file = state.singleBindFile;
    if (!file) return;

    const patientId = document.getElementById('singleBindPatient').value;
    const categoryId = document.getElementById('singleBindCategory').value;
    const vendorId = document.getElementById('singleBindVendor').value;

    if (patientId) file.patient = patients.find(p => p.id === patientId)?.name;
    if (categoryId) file.category = categories.find(c => c.id === categoryId)?.name;
    if (vendorId) file.vendor = vendors.find(v => v.id === vendorId)?.name;
    if (patientId || categoryId || vendorId) file.status = 'bound';

    closeSingleBindModal();
    renderFileTable();
}

// ==================== 文件夹级绑定患者 ====================
function populateFolderBindSelect() {
    const select = document.getElementById('folderBindPatient');
    patients.forEach(p => {
        select.innerHTML += `<option value="${p.id}">${p.name} (${p.code})</option>`;
    });
}

function bindFolderToPatient() {
    document.getElementById('folderContextMenu').classList.remove('show');
    const folderId = state.contextFolder;
    if (!folderId) return;

    const folderName = findFolderName(folders, folderId);
    document.getElementById('folderBindName').textContent = folderName;
    document.getElementById('folderBindPatient').value = '';
    document.getElementById('folderBindModal').classList.add('show');
}

function closeFolderBindModal() {
    document.getElementById('folderBindModal').classList.remove('show');
}

function applyFolderBind() {
    const patientId = document.getElementById('folderBindPatient').value;
    if (!patientId) {
        ElementUI.Message.warning('请选择患者');
        return;
    }
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    // 递归绑定文件夹及其子节点
    function bindRecursive(nodes, targetId) {
        for (const node of nodes) {
            if (node.id === targetId) {
                node.patient = patient.name;
                node.patientInherited = false;
                // 递归设置子节点为继承
                function setChildren(childNodes) {
                    if (!childNodes) return;
                    for (const child of childNodes) {
                        child.patient = patient.name;
                        child.patientInherited = true;
                        setChildren(child.children);
                    }
                }
                setChildren(node.children);
                return true;
            }
            if (node.children && bindRecursive(node.children, targetId)) return true;
        }
        return false;
    }

    bindRecursive(folders, state.contextFolder);

    // 同时更新文件夹内文件的患者绑定
    files.forEach(f => {
        if (f.folder === state.contextFolder || isDescendant(state.contextFolder, f.folder)) {
            f.patient = patient.name;
            f.status = 'bound';
        }
    });

    closeFolderBindModal();
    renderFolderTree();
    renderFileTable();
}

function isDescendant(parentId, childId) {
    function findNode(nodes, id) {
        for (const node of nodes) {
            if (node.id === id) return node;
            if (node.children) {
                const found = findNode(node.children, id);
                if (found) return found;
            }
        }
        return null;
    }

    function checkDescendant(node, targetId) {
        if (!node.children) return false;
        for (const child of node.children) {
            if (child.id === targetId) return true;
            if (checkDescendant(child, targetId)) return true;
        }
        return false;
    }

    const parentNode = findNode(folders, parentId);
    if (!parentNode) return false;
    return checkDescendant(parentNode, childId);
}

// ==================== VCF 解析（混合模式） ====================
function openParseConfirm(fileId) {
    const file = files.find(f => f.id === fileId);
    if (!file) return;
    state.parseConfirmFile = file;
    document.getElementById('parseConfirmFileName').textContent = file.name;
    document.getElementById('parseConfirmVendor').textContent = file.vendor;
    document.getElementById('parseConfirmModal').classList.add('show');
}

function closeParseConfirmModal() {
    document.getElementById('parseConfirmModal').classList.remove('show');
    state.parseConfirmFile = null;
}

function confirmParse() {
    const file = state.parseConfirmFile;
    if (!file) return;
    closeParseConfirmModal();
    triggerParse(file.id);
}

function triggerParse(fileId) {
    const file = files.find(f => f.id === fileId);
    if (!file) return;
    file.status = 'parsing';
    renderFileTable();

    setTimeout(() => {
        file.status = 'parsed';
        renderFileTable();
        ElementUI.Message.success(`${file.name} 解析完成`);
    }, 3000);
}

function batchParseVCF() {
    state.selectedFiles.forEach(fileId => {
        const file = files.find(f => f.id === fileId);
        if (file && file.format === 'vcf' && file.status === 'bound') {
            openParseConfirm(fileId);
        }
    });
}

function showParseLog(fileId) {
    const file = files.find(f => f.id === fileId);
    if (!file) return;
    document.getElementById('parseLogFileName').textContent = file.name;

    const logContent = document.getElementById('parseLogContent');
    logContent.innerHTML = `
    <div class="log-line"><span class="log-time">[11:12:01]</span> <span class="log-info">INFO</span> 开始解析VCF文件...</div>
    <div class="log-line"><span class="log-time">[11:12:01]</span> <span class="log-info">INFO</span> 检测厂商: ${file.vendor}</div>
    <div class="log-line"><span class="log-time">[11:12:02]</span> <span class="log-info">INFO</span> 加载解析器: ${file.vendor === '华大遗传' ? 'huada_parser v2.1' : file.vendor === '海普' ? 'haipu_parser v1.8' : 'generic_parser v1.0'}</div>
    <div class="log-line"><span class="log-time">[11:12:03]</span> <span class="log-info">INFO</span> 读取VCF头部信息...</div>
    <div class="log-line"><span class="log-time">[11:12:04]</span> <span class="log-info">INFO</span> 共发现 12,847 条变异记录</div>
    <div class="log-line"><span class="log-time">[11:12:05]</span> <span class="log-success">SUCCESS</span> 解析完成，耗时 4.2s</div>
`;
    document.getElementById('parseLogModal').classList.add('show');
}

function closeParseLogModal() {
    document.getElementById('parseLogModal').classList.remove('show');
}

// ==================== 文件操作 ====================
function previewFile(fileId) {
    const file = files.find(f => f.id === fileId);
    if (file) alert(`预览文件: ${file.name}`);
}

function moveFile(fileId) {
    const file = files.find(f => f.id === fileId);
    if (file) alert(`移动文件: ${file.name}`);
}

function renameFile(fileId) {
    const file = files.find(f => f.id === fileId);
    if (file) {
        const newName = prompt('请输入新文件名:', file.name);
        if (newName && newName !== file.name) {
            file.name = newName;
            renderFileTable();
        }
    }
}

function deleteFile(fileId) {
    if (confirm('确定要删除该文件吗？')) {
        const idx = files.findIndex(f => f.id === fileId);
        if (idx > -1) files.splice(idx, 1);
        state.selectedFiles.delete(fileId);
        updateBatchBar();
        renderFileTable();
    }
}

function batchDelete() {
    if (confirm(`确定要删除选中的 ${state.selectedFiles.size} 个文件吗？`)) {
        state.selectedFiles.forEach(id => {
            const idx = files.findIndex(f => f.id === id);
            if (idx > -1) files.splice(idx, 1);
        });
        clearSelection();
        renderFileTable();
    }
}

// ==================== 文件夹操作 ====================
function showFolderContext(e, folderId) {
    e.preventDefault();
    e.stopPropagation();
    state.contextFolder = folderId;
    const menu = document.getElementById('folderContextMenu');
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
    menu.classList.add('show');
}

function showNewFolderDialog() {
    const name = prompt('请输入文件夹名称:');
    if (name) alert(`创建文件夹: ${name}`);
}

function newSubFolder() {
    document.getElementById('folderContextMenu').classList.remove('show');
    const name = prompt('请输入子文件夹名称:');
    if (name) alert(`在 ${state.contextFolder} 下创建子文件夹: ${name}`);
}

function renameFolder() {
    document.getElementById('folderContextMenu').classList.remove('show');
    const name = prompt('请输入新文件夹名称:');
    if (name) alert(`重命名文件夹为: ${name}`);
}

function deleteFolder() {
    document.getElementById('folderContextMenu').classList.remove('show');
    if (confirm('确定要删除该文件夹吗？')) {
        alert(`删除文件夹: ${state.contextFolder}`);
    }
}

// ==================== 搜索 ====================
function searchFiles() {
    const name = document.getElementById('searchName').value;
    const tag = document.getElementById('searchTag').value;
    const patient = document.getElementById('searchPatient').value;
    if (name || tag || patient) {
        ElementUI.Message.info(`搜索条件 - 文件名: ${name || '全部'}, 标签: ${tag || '全部'}, 患者: ${patient || '全部'}`);
    }
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchTag').value = '';
    document.getElementById('searchPatient').value = '';
    renderFileTable();
}

function showRecycleBin() { alert('回收站功能'); }
