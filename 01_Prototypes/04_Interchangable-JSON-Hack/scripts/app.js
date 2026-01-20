/* NEWT - Alamo Array App Integration (Sprint 1) */

const STORAGE_KEY = "newt_aaa_data";

// Default Empty State (AAA Structure)
let appState = {
    version: "1.0.0",
    datasetName: "New Dataset",
    // AAA Schema
    entries: [],
    xAxis: { "General": ["Item 1", "Item 2"] }, // Default placeholders
    yAxis: ["Category A", "Category B"],
    // NEWT Extensions
    edges: [], 
    newtSettings: {
        layout: "TD"
    }
};

let editingObj = null; // { kind: 'node'|'edge', id: '...' }

document.addEventListener('DOMContentLoaded', () => {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
    loadState();
    setupInteractions();
    renderAll();
});

/* --- 1. State & Persistence --- */
function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
        try {
            const data = JSON.parse(raw);
            if (Array.isArray(data.entries)) {
                appState = data;
                // Ensure NEWT extensions exist if importing raw AAA data
                if (!appState.edges) appState.edges = [];
                if (!appState.newtSettings) appState.newtSettings = { layout: "TD" };
            }
        } catch (e) { console.error("Load failed", e); }
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function hardReset() {
    if (confirm("This will delete all data. Are you sure?")) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

/* --- 2. Import / Export --- */
function importJSON(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const json = JSON.parse(e.target.result);
            if (!json.entries) throw new Error("Invalid AAA Schema: Missing 'entries'");
            
            // Merge Import
            appState = json;
            if (!appState.edges) appState.edges = [];
            if (!appState.newtSettings) appState.newtSettings = { layout: "TD" };
            
            saveState();
            renderAll();
            closeModal('settingsModal');
            alert(`Loaded ${appState.entries.length} entries.`);
        } catch (err) {
            alert("Error parsing JSON: " + err.message);
        }
    };
    reader.readAsText(file);
}

function exportJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", (appState.datasetName || "data") + "_newt.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

/* --- 3. UI Navigation --- */
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    
    document.getElementById('tab-' + tabId).classList.add('active');
    document.querySelector(`button[onclick="switchTab('${tabId}')"]`).classList.add('active');

    if (tabId === 'edit') renderGraph();
}

function toggleLayout() {
    const isLR = document.getElementById('layoutSwitch').checked;
    appState.newtSettings.layout = isLR ? "LR" : "TD";
    saveState();
    renderGraph();
}

function renderAll() {
    renderGraph();
    renderList();
    document.getElementById('jsonDebugView').value = JSON.stringify(appState, null, 2);
}

/* --- 4. Mermaid Graph Rendering --- */
async function renderGraph() {
    const element = document.getElementById('mermaid-view');
    const { entries, edges, newtSettings } = appState;

    if (entries.length === 0) {
        element.innerHTML = `<div style="text-align:center;color:#999;margin-top:50px">No entries found.<br>Import a JSON file or add an object.</div>`;
        return;
    }

    let mmd = `graph ${newtSettings.layout}\n`;
    
    // Default styling
    mmd += `    classDef default fill:#fff,stroke:#333,stroke-width:1px,rx:5px,ry:5px;\n`;

    // Render Entries (Nodes)
    entries.forEach(node => {
        let label = node.title || node.id;
        // Sanitize quotes
        label = label.replace(/"/g, "'");
        
        // Truncate if too long (visual helper)
        if(label.length > 25) label = label.substring(0, 22) + "...";

        // Style handling
        let styleClass = "";
        let inlineStyle = "";
        if (node.style && node.style.bubbleColor) {
            // Mermaid classDef generator for custom colors would be verbose.
            // Using inline styling if possible, but Mermaid flowcharts prefer classes.
            // We'll generate a unique class for colored nodes.
            const colorId = node.style.bubbleColor.replace('#', '');
            const textCol = node.style.textColor || '#000';
            mmd += `    classDef c${node.id} fill:${node.style.bubbleColor},color:${textCol},stroke:#666;\n`;
            styleClass = `:::c${node.id}`;
        }

        // Sublabel (e.g. Type/Y-Axis)
        // const sub = node.yAxis && node.yAxis.length > 0 ? `<br/><small>${node.yAxis[0]}</small>` : "";
        const nodeText = `"${label}"`;

        mmd += `    ${node.id}[${nodeText}]${styleClass}\n`;
        mmd += `    click ${node.id} onNodeClick "Select"\n`;
    });

    // Render Edges
    edges.forEach(edge => {
        // Validate endpoints exist
        if (entries.find(n => n.id === edge.source) && entries.find(n => n.id === edge.target)) {
            const label = edge.label ? `|${edge.label}|` : "";
            mmd += `    ${edge.source} -->${label} ${edge.target}\n`;
        }
    });

    try {
        const { svg } = await mermaid.render('gen-svg-' + Date.now(), mmd);
        element.innerHTML = svg;
    } catch(err) {
        console.warn("Mermaid Render Error", err);
        element.innerHTML = `<div style="color:red">Render Error: ${err.message}</div>`;
    }
}

function renderList() {
    const tbody = document.getElementById('objectTableBody');
    tbody.innerHTML = '';
    appState.entries.forEach(n => {
        const tr = document.createElement('tr');
        
        const xTags = (n.xAxis || []).map(t => `<span class="tag-badge">${t}</span>`).join('');
        const yTags = (n.yAxis || []).map(t => `<span class="tag-badge">${t}</span>`).join('');

        tr.innerHTML = `
            <td><code>${n.id}</code></td>
            <td><strong>${n.title || "Untitled"}</strong></td>
            <td>${xTags}</td>
            <td>${yTags}</td>
            <td><button class="btn-secondary" onclick="openObjectModal('node', '${n.id}')">Edit</button></td>
        `;
        tr.onclick = (e) => { 
            if(e.target.tagName !== 'BUTTON') openObjectModal('node', n.id); 
        };
        tbody.appendChild(tr);
    });
}

/* --- 5. Interactions & Modals --- */
function setupInteractions() {
    window.onNodeClick = (id) => openObjectModal('node', id);
    // Double click fallback
    document.getElementById('diagram-wrapper').addEventListener('dblclick', (e) => {
        const nodeGroup = e.target.closest('.node');
        if (nodeGroup) {
            // Try to extract ID from Mermaid's generated ID e.g., "flowchart-nodeKey-..."
            // This is brittle in Mermaid 10, relying on onNodeClick is better.
            // But if we colored it via classDef cID, maybe we can find it?
            // Actually, we embedded the ID in the node definition: id[...]
            // Mermaid assigns the ID attribute to the group if we are lucky.
            // Let's rely on single click which calls openObjectModal.
        }
    });
}

function openAddMenu() { document.getElementById('addMenuModal').style.display = 'flex'; }
function openGlobalSettings() { document.getElementById('settingsModal').style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function processAdd(type) {
    closeModal('addMenuModal');
    if (type === 'node') {
        const id = "n" + Date.now().toString(36);
        const newEntry = {
            id: id,
            title: "New Entry",
            description: "",
            xAxis: [],
            yAxis: [],
            style: { bubbleColor: "#ffffff", textColor: "#000000" }
        };
        appState.entries.push(newEntry);
        saveState();
        renderAll();
        openObjectModal('node', id);
    } else {
        if(appState.entries.length < 2) return alert("Need at least 2 nodes properly defined.");
        const id = "e" + Date.now().toString(36);
        const newEdge = {
            id: id,
            source: appState.entries[0].id,
            target: appState.entries[1].id,
            label: ""
        };
        appState.edges.push(newEdge);
        saveState();
        renderAll();
        openObjectModal('edge', id);
    }
}

function openObjectModal(kind, id) {
    editingObj = { kind, id };
    const modal = document.getElementById('objectModal');
    const nameInput = document.getElementById('objName');
    const descInput = document.getElementById('objDesc');
    
    // Switch Views
    const nodeConfig = document.getElementById('nodeConfigSection');
    const edgeConfig = document.getElementById('edgeConfigSection');
    const descGroup = document.getElementById('descGroup');

    if (kind === 'node') {
        const n = appState.entries.find(x => x.id === id);
        if (!n) return;

        document.getElementById('objModalTitle').innerText = "Edit Entry (Node)";
        nodeConfig.style.display = 'block';
        edgeConfig.style.display = 'none';
        descGroup.style.display = 'block';

        nameInput.value = n.title || "";
        descInput.value = n.description || "";
        document.getElementById('nodeColorPicker').value = (n.style && n.style.bubbleColor) ? n.style.bubbleColor : "#ffffff";

        // --- DYNAMIC AAA PROPERTY GENERATION ---
        
        // 1. Y-Axis Select
        const ySelect = document.getElementById('yAxisSelect');
        ySelect.innerHTML = '<option value="">(None)</option>';
        (appState.yAxis || []).forEach(opt => {
            const isSel = (n.yAxis && n.yAxis.includes(opt));
            const option = document.createElement('option');
            option.value = opt;
            option.text = opt;
            option.selected = isSel;
            ySelect.appendChild(option);
        });

        // 2. X-Axis Checkboxes (Grouped by Category)
        const xContainer = document.getElementById('xAxisContainer');
        xContainer.innerHTML = '';
        const xDefs = appState.xAxis || {};
        
        Object.keys(xDefs).forEach(category => {
            // Header for Category
            const catHeader = document.createElement('div');
            catHeader.style.gridColumn = "1 / -1";
            catHeader.style.fontSize = "0.8rem";
            catHeader.style.fontWeight = "bold";
            catHeader.style.marginTop = "5px";
            catHeader.style.color = "#555";
            catHeader.innerText = category;
            xContainer.appendChild(catHeader);

            const options = xDefs[category];
            if(Array.isArray(options)) {
                options.forEach(opt => {
                    const isChecked = (n.xAxis && n.xAxis.includes(opt)) ? "checked" : "";
                    const html = `
                        <label class="checkbox-item">
                            <input type="checkbox" value="${opt}" ${isChecked}> ${opt}
                        </label>
                    `;
                    // Basic HTML append
                    const wrapper = document.createElement('div');
                    wrapper.innerHTML = html;
                    xContainer.appendChild(wrapper.firstElementChild);
                });
            }
        });

    } else {
        // EDGE
        const e = appState.edges.find(x => x.id === id);
        if(!e) return;
        document.getElementById('objModalTitle').innerText = "Edit Edge";
        nodeConfig.style.display = 'none';
        edgeConfig.style.display = 'block';
        descGroup.style.display = 'none';

        nameInput.value = e.label || "";
        
        const sSel = document.getElementById('edgeSourceSelect');
        const tSel = document.getElementById('edgeTargetSelect');
        sSel.innerHTML = ''; tSel.innerHTML = '';
        appState.entries.forEach(n => {
            sSel.add(new Option(n.title || n.id, n.id, false, n.id === e.source));
            tSel.add(new Option(n.title || n.id, n.id, false, n.id === e.target));
        });
    }

    modal.style.display = 'flex';
}

function saveObjectChanges() {
    if (!editingObj) return;
    const nameVal = document.getElementById('objName').value;
    
    if (editingObj.kind === 'node') {
        const n = appState.entries.find(x => x.id === editingObj.id);
        if (n) {
            n.title = nameVal;
            n.description = document.getElementById('objDesc').value;
            
            // Save Color
            if(!n.style) n.style = { textColor: "#000" };
            n.style.bubbleColor = document.getElementById('nodeColorPicker').value;

            // Save Y-Axis (Single Select logic for now, though AAA supports array)
            const yVal = document.getElementById('yAxisSelect').value;
            n.yAxis = yVal ? [yVal] : [];

            // Save X-Axis
            const checkboxes = document.querySelectorAll('#xAxisContainer input:checked');
            n.xAxis = Array.from(checkboxes).map(cb => cb.value);
        }
    } else {
        const e = appState.edges.find(x => x.id === editingObj.id);
        if (e) {
            e.label = nameVal;
            e.source = document.getElementById('edgeSourceSelect').value;
            e.target = document.getElementById('edgeTargetSelect').value;
        }
    }
    
    saveState();
    renderAll();
    closeModal('objectModal');
}

function deleteCurrentObject() {
    if (!editingObj || !confirm("Are you sure you want to delete this?")) return;
    
    if (editingObj.kind === 'node') {
        // Remove Node
        appState.entries = appState.entries.filter(n => n.id !== editingObj.id);
        // Remove connected edges
        appState.edges = appState.edges.filter(e => e.source !== editingObj.id && e.target !== editingObj.id);
    } else {
        // Remove Edge
        appState.edges = appState.edges.filter(e => e.id !== editingObj.id);
    }
    
    saveState();
    renderAll();
    closeModal('objectModal');
}
