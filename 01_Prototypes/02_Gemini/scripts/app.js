/* SysML v2 Webtool - Sprint 3.2 (General View & Filters Fix) */

const SCHEMA = {
    // Basic types + Block (crucial for structural context)
    nodeTypes: [
        "Block", "Package", "PartDefinition", "Part", "InterfaceBlock", "InterfacePoint", 
        "RequirementDefinition", "Requirement", "ActionDefinition", "Action", 
        "StateDefinition", "State", "Constraint", "View", "Item"
    ],
    edgeTypes: [
        "contains", "partOf", "decomposes", "specializes", "imports", 
        "connects", "typedBy", "satisfies", "verifies", "performs", "calls", "occursAt"
    ]
};

const STORAGE_KEY = "sysml_v2_webtool";
let appState = {
    nodes: [], 
    edges: [],
    layout: "TD",
    currentView: "general" // Default changed to General
};

let editingObj = null;

document.addEventListener('DOMContentLoaded', () => {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
    loadState();
    setupInteractions();
    renderGraph();
    renderObjectList();
});

/* --- 1. State & Persistence --- */
function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) {
        try {
            const data = JSON.parse(raw);
            if(Array.isArray(data.nodes) && Array.isArray(data.edges)) {
                appState = data;
                // Force default if missing
                if(!appState.currentView) appState.currentView = "general";
            } else {
                console.warn("Corrupt data, reset.");
                resetState();
            }
        } catch(e) { resetState(); }
    } else {
        resetState();
    }
}

function resetState() {
    appState = { nodes: [], edges: [], layout: "TD", currentView: "general" };
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function clearGraph() {
    if(confirm("Hard Reset: This will clear all data and reload.")) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

/* --- 2. Add Object Workflow --- */
function openAddMenu() { document.getElementById('addMenuModal').style.display = 'flex'; }

function processAdd(type) {
    closeModal('addMenuModal');
    if(type === 'node') {
        const id = "n" + Math.random().toString(36).substr(2, 5);
        appState.nodes.push({ id, name: "New Node", tags: [] }); // No tags by default = Generic
        saveAndRefresh(id, 'node');
    } else if (type === 'edge') {
        if(appState.nodes.length < 2) return alert("Need 2 nodes first.");
        const id = "e" + Math.random().toString(36).substr(2, 5);
        appState.edges.push({ id, source: appState.nodes[0].id, target: appState.nodes[1].id, type: "connects", label: "" });
        saveAndRefresh(id, 'edge');
    }
}

function saveAndRefresh(idToOpen, kind) {
    saveState();
    renderGraph();
    renderObjectList();
    if(idToOpen) openObjectModal(kind, idToOpen);
}

/* --- 3. Rendering Logic --- */

async function renderGraph() {
    const data = getFilteredData();
    const element = document.getElementById('mermaid-view');
    
    if(data.nodes.length === 0) {
        element.innerHTML = `<div style="text-align:center;color:#999;margin-top:50px">Graph is empty in this view.<br>Switch to 'General View' or Add Object.</div>`;
        return;
    }

    let mmd = `graph ${data.layout}\n`;
    
    // Only apply SysML styling if NOT in General View
    if(appState.currentView !== 'general') {
        mmd += `    classDef default fill:#fff,stroke:#333,stroke-width:1px;\n`;
        mmd += `    classDef req fill:#ffe,stroke:#d48806,stroke-width:1px,stroke-dasharray: 5 5;\n`;
    } else {
        // General View: Minimal styling
        mmd += `    classDef default fill:#fff,stroke:#333,stroke-width:1px,rx:5px,ry:5px;\n`;
    }

    // Render Nodes
    data.nodes.forEach(n => {
        const safeLabel = n.name ? n.name.replace(/"/g, "'") : "Unnamed";
        let shapeL = '[', shapeR = ']';
        let styleClass = '';

        // SysML Shape Logic (Only apply in non-general views)
        if(appState.currentView !== 'general') {
            if(n.tags.includes('Action') || n.tags.includes('State')) { shapeL = '('; shapeR = ')'; }
            if(n.tags.includes('Requirement')) { shapeL = '>'; shapeR = ']'; styleClass = ':::req'; }
            if(n.tags.includes('Package')) { shapeL = '{{'; shapeR = '}}'; }
        }

        const stereo = (n.tags.length > 0 && appState.currentView !== 'general') ? `«${n.tags[0]}»` : '';
        const labelText = stereo ? `"${safeLabel}<br/><small>${stereo}</small>"` : `"${safeLabel}"`;

        mmd += `    ${n.id}${shapeL}${labelText}${shapeR}${styleClass}\n`;
        // Standard click for single selection
        mmd += `    click ${n.id} onNodeClick "Select"\n`;
    });

    // Render Edges
    data.edges.forEach(e => {
        // Double check existence in filtered set
        if(data.nodes.find(n=>n.id===e.source) && data.nodes.find(n=>n.id===e.target)) {
            let arrow = '-->';
            // SysML Edge Styles (Only non-general)
            if(appState.currentView !== 'general') {
                if (e.type === 'satisfies' || e.type === 'verifies') arrow = '-.->';
                if (e.type === 'partOf' || e.type === 'decomposes') arrow = '==>';
            }
            const label = (e.type && appState.currentView !== 'general') ? `|${e.type}|` : '';
            mmd += `    ${e.source} ${arrow}${label} ${e.target}\n`;
        }
    });

    try {
        const { svg } = await mermaid.render('gen-svg-' + Date.now(), mmd);
        element.innerHTML = svg;
    } catch(err) { console.warn(err); }
}

function getFilteredData() {
    // Fix: "General" means everything.
    if (appState.currentView === 'general') return appState;

    let allowedEdge = [], allowedNode = [];

    if(appState.currentView === 'structure') {
        allowedEdge = ['partOf', 'decomposes', 'contains', 'specializes', 'typedBy', 'connects'];
        // Fix: Broaden nodes to include Block/Package so structure doesn't disappear
        allowedNode = ['Package', 'PartDefinition', 'Part', 'Block', 'InterfaceBlock', 'InterfacePoint'];
    } else if(appState.currentView === 'requirements') {
        allowedEdge = ['satisfies', 'verifies'];
        // Fix: Include 'Context' nodes (Block, Part) so we see WHAT satisfies the requirement
        allowedNode = ['Requirement', 'RequirementDefinition', 'Part', 'Block', 'PartDefinition']; 
    } else if(appState.currentView === 'behavior') {
        allowedEdge = ['calls', 'performs', 'occursAt', 'connects'];
        // Fix: Include 'Context' nodes (Part, Block) so we see WHO performs action
        allowedNode = ['Action', 'ActionDefinition', 'State', 'StateDefinition', 'Part', 'Block'];
    }

    // 1. Filter Nodes
    const filteredNodes = appState.nodes.filter(n => {
        // If node has NO tags, treat as generic. 
        // Strategy: In specific views, maybe we hide generic? 
        // User Fix: User wants to see context. If a node is untagged, we usually hide it in strict views
        // UNLESS we want "Change Center" logic. 
        // For now: Show if tag matches list.
        if (!n.tags || n.tags.length === 0) return false; 
        return n.tags.some(t => allowedNode.includes(t));
    });
    const visibleIds = filteredNodes.map(n => n.id);

    // 2. Filter Edges
    const filteredEdges = appState.edges.filter(e => {
        const typeMatch = !e.type || allowedEdge.includes(e.type);
        const endpointMatch = visibleIds.includes(e.source) && visibleIds.includes(e.target);
        return typeMatch && endpointMatch;
    });

    return { nodes: filteredNodes, edges: filteredEdges, layout: appState.layout };
}

/* --- 4. Interactions (Double Click Fix) --- */
function setupInteractions() {
    // 1. Mermaid Click (Single) -> mapped to window.onNodeClick
    window.onNodeClick = (id) => openObjectModal('node', id);

    // 2. DOM Double Click (Robust)
    const container = document.getElementById('diagram-wrapper'); // Wrapper, not just SVG
    container.addEventListener('dblclick', (e) => {
        // Look for Mermaid node class
        const nodeGroup = e.target.closest('.node');
        if(nodeGroup) {
            // Mermaid IDs in DOM are "flowchart-{ID}-{index}"
            // We rely on the fact that we set the ID in the graph definition
            // But Mermaid 10+ is tricky with ID generation.
            // fallback: Trigger the same logic as single click if we can identify it.
            // Better strategy: The Single Click (Mermaid) works. 
            // The user wants Double Click.
            // If the user double clicks, they trigger single click twice.
            // BUT, if Mermaid didn't catch it, we do this:
            const rawId = nodeGroup.id; 
            // Parsing our ID (nXXXXX) from "flowchart-nXXXXX-..."
            const match = rawId.match(/(n[a-z0-9]+)/i); 
            if(match) openObjectModal('node', match[1]);
        }
    });
}

/* --- 5. Modal Logic --- */
function openObjectModal(kind, id) {
    editingObj = { kind, id };
    const modal = document.getElementById('objectModal');
    const nameInput = document.getElementById('objName');
    const tagsContainer = document.getElementById('schemaTagsContainer');
    const edgeConfig = document.getElementById('edgeConfigSection');

    tagsContainer.innerHTML = '';

    if(kind === 'node') {
        const n = appState.nodes.find(x => x.id === id);
        if(!n) return;
        nameInput.value = n.name;
        document.getElementById('lblName').innerText = "Name";
        edgeConfig.style.display = 'none';

        SCHEMA.nodeTypes.forEach(t => {
            const chk = n.tags.includes(t) ? 'checked' : '';
            tagsContainer.innerHTML += `<label class="checkbox-item"><input type="checkbox" value="${t}" ${chk}> ${t}</label>`;
        });
    } else {
        const e = appState.edges.find(x => x.id === id);
        if(!e) return;
        nameInput.value = e.label;
        document.getElementById('lblName').innerText = "Label";
        edgeConfig.style.display = 'block';
        
        // Populate Edge Endpoints
        const sSel = document.getElementById('edgeSourceSelect');
        const tSel = document.getElementById('edgeTargetSelect');
        sSel.innerHTML = ''; tSel.innerHTML = '';
        appState.nodes.forEach(n => {
            sSel.add(new Option(n.name, n.id, false, n.id === e.source));
            tSel.add(new Option(n.name, n.id, false, n.id === e.target));
        });

        SCHEMA.edgeTypes.forEach(t => {
            const chk = e.type === t ? 'checked' : '';
            tagsContainer.innerHTML += `<label class="checkbox-item"><input type="radio" name="eType" value="${t}" ${chk}> ${t}</label>`;
        });
    }
    modal.style.display = 'flex';
}

function saveObjectChanges() {
    if(!editingObj) return;
    const nameVal = document.getElementById('objName').value;
    
    if(editingObj.kind === 'node') {
        const n = appState.nodes.find(x => x.id === editingObj.id);
        if(n) {
            n.name = nameVal;
            n.tags = Array.from(document.querySelectorAll('#schemaTagsContainer input:checked')).map(c=>c.value);
        }
    } else {
        const e = appState.edges.find(x => x.id === editingObj.id);
        if(e) {
            e.label = nameVal;
            const typeChk = document.querySelector('#schemaTagsContainer input:checked');
            e.type = typeChk ? typeChk.value : "";
            e.source = document.getElementById('edgeSourceSelect').value;
            e.target = document.getElementById('edgeTargetSelect').value;
        }
    }
    saveState();
    renderGraph();
    renderObjectList();
    closeModal('objectModal');
}

function deleteCurrentObject() {
    if(!editingObj || !confirm("Delete?")) return;
    if(editingObj.kind === 'node') {
        appState.nodes = appState.nodes.filter(n => n.id !== editingObj.id);
        appState.edges = appState.edges.filter(e => e.source !== editingObj.id && e.target !== editingObj.id);
    } else {
        appState.edges = appState.edges.filter(e => e.id !== editingObj.id);
    }
    saveAndRefresh(null, null);
    closeModal('objectModal');
}

function navigateModal(dir) {
    const all = [...appState.nodes.map(n=>({k:'node',id:n.id})), ...appState.edges.map(e=>({k:'edge',id:e.id}))];
    let idx = all.findIndex(x => x.k === editingObj.kind && x.id === editingObj.id);
    if(idx === -1) idx = 0;
    let next = idx + dir;
    if(next >= all.length) next = 0;
    if(next < 0) next = all.length - 1;
    openObjectModal(all[next].k, all[next].id);
}

/* --- 6. UI Helpers --- */
function switchTab(t) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    // Simple mapping based on order in HTML
    const btns = document.querySelectorAll('.tab-btn');
    if(t==='edit') btns[0].classList.add('active');
    if(t==='list') btns[1].classList.add('active');
    if(t==='views') btns[2].classList.add('active');
    document.getElementById(`tab-${t}`).classList.add('active');
    if(t==='list') renderObjectList();
}

function renderObjectList() {
    const tbody = document.getElementById('objectTableBody');
    tbody.innerHTML = '';
    appState.nodes.forEach(n => {
        const tr = document.createElement('tr');
        tr.ondblclick = () => openObjectModal('node', n.id);
        tr.innerHTML = `<td>NODE</td><td>${n.name}</td><td>${n.tags.join(', ')}</td>
            <td><button class="btn-secondary btn-sm" onclick="openObjectModal('node','${n.id}')">Edit</button></td>`;
        tbody.appendChild(tr);
    });
    appState.edges.forEach(e => {
        const tr = document.createElement('tr');
        tr.ondblclick = () => openObjectModal('edge', e.id);
        const s = appState.nodes.find(n=>n.id===e.source)?.name || '?';
        const t = appState.nodes.find(n=>n.id===e.target)?.name || '?';
        tr.innerHTML = `<td>EDGE</td><td>${e.label}</td><td>${s} &rarr; ${t} (${e.type})</td>
            <td><button class="btn-secondary btn-sm" onclick="openObjectModal('edge','${e.id}')">Edit</button></td>`;
        tbody.appendChild(tr);
    });
}

function changeView(v, el) {
    appState.currentView = v;
    document.querySelectorAll('.view-card').forEach(c=>c.classList.remove('active'));
    el.classList.add('active');
    saveState(); switchTab('edit'); renderGraph();
}

function toggleLayout() { appState.layout = document.getElementById('layoutSwitch').checked ? "LR" : "TD"; saveState(); renderGraph(); }
function openGlobalSettings() { document.getElementById('settingsModal').style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// SysML Export (unchanged logic, just re-included for completeness)
function generateSysML() {
    let t = `// SysML v2 Export [${appState.currentView}]\npackage Model {\n`;
    appState.nodes.forEach(n => {
        t += `    part def ${n.name.replace(/\s+/g,'_')} { // ${n.tags.join(', ')}\n    }\n`;
    });
    appState.edges.forEach((e,i) => {
        const s = appState.nodes.find(n=>n.id===e.source)?.name.replace(/\s+/g,'_');
        const tg = appState.nodes.find(n=>n.id===e.target)?.name.replace(/\s+/g,'_');
        if(s&&tg) t += `    connection c${i} connect ${s} to ${tg}; // ${e.type}\n`;
    });
    t += `}`;
    document.getElementById('sysmlOutput').value = t;
    document.getElementById('sysmlModal').style.display = 'flex';
    closeModal('settingsModal');
}
function copySysML() { document.getElementById('sysmlOutput').select(); document.execCommand('copy'); }
function exportJSON() { const b = new Blob([JSON.stringify(appState,null,2)],{type:"application/json"}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download="model.json"; a.click(); }
function importJSON(input) { const f=input.files[0]; if(f){ const r=new FileReader(); r.onload=(e)=>{try{appState=JSON.parse(e.target.result);saveAndRefresh(null,null);closeModal('settingsModal');}catch(x){alert("Error")}}; r.readAsText(f); } }