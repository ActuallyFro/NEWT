/**
 * NEWT v1.0 - The Mega Merge
 * Integrates logic from Prototypes 02, 03, and 04.
 * Primary Data Model: Based on '04' (Contracting Data Schema)
 */

const STORAGE_KEY = "newt_v1_data";

// Default State (AAA Schema compatible)
let appState = {
    version: "1.0.0",
    datasetName: "New Dataset",
    // AAA Schema Arrays
    entries: [], 
    edges: [],
    // Schema Definitions (Populate these nicely by default or import)
    xAxis: {}, 
    yAxis: [],
    // View/Settings
    newtSettings: {
        layout: "TD",
        currentView: "all"
    }
};

let editingObj = null; // { kind: 'node'|'edge', id: '...' }

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
    loadState();
    setupDoubleClicks();
    renderAll();
});

// --- 1. State Management ---

function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
        try {
            const data = JSON.parse(raw);
            if (Array.isArray(data.entries)) {
                appState = data;
                // Safety checks
                if (!appState.edges) appState.edges = [];
                if (!appState.newtSettings) appState.newtSettings = { layout: "TD", currentView: "all" };
            }
        } catch (e) { 
            console.error("Load failed, using default state", e); 
        }
    }
}

// Ensure properties exist on nodes
function ensureLPGStructure(node) {
    if (!node.properties) node.properties = { type: "generic" }; // strict LPG mode
    if (!node.customProps) node.customProps = {}; // for flexible Key-Value pairs
    return node;
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function hardReset() {
    if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

// --- 2. Interactions (Menu & Double Click) ---

function toggleMenu() {
    const menu = document.getElementById('appMenu');
    menu.hidden = !menu.hidden;
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
    editingObj = null;
}

function openAddMenu() {
    document.getElementById('addMenuModal').style.display = 'flex';
}

function openGlobalSettings() {
    document.getElementById('settingsModal').style.display = 'flex';
}

function setupDoubleClicks() {
    const container = document.getElementById('diagram-wrapper');
    // Mermaid Click (Single) -> Handled via global callback 
    window.onNodeClick = (id) => openObjectModal('node', id);

    // PAN / DRAG LOGIC (Simple mouse drag scroll)
    let isDown = false;
    let startX, startY, scrollLeft, scrollTop;

    container.addEventListener('mousedown', (e) => {
        // Only drag if not clicking a node/interactive element (approximated)
        if (e.target.closest('.node') || e.target.closest('.edgeLabel')) return;
        
        isDown = true;
        container.style.cursor = 'grabbing';
        startX = e.pageX - container.offsetLeft;
        startY = e.pageY - container.offsetTop;
        scrollLeft = container.scrollLeft;
        scrollTop = container.scrollTop;
    });

    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.style.cursor = 'default';
    });

    container.addEventListener('mouseup', () => {
        isDown = false;
        container.style.cursor = 'default';
    });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const y = e.pageY - container.offsetTop;
        const walkX = (x - startX) * 1; // scroll-fast
        const walkY = (y - startY) * 1; 
        container.scrollLeft = scrollLeft - walkX;
        container.scrollTop = scrollTop - walkY;
    });

    // ROBUST DOUBLE CLICK
    // Mermaid sucks single click events often. We will override.
    container.addEventListener('click', (e) => {
        // ... handled via native click binding derived from graph definition ...
    });

    container.addEventListener('dblclick', (e) => {
        const nodeGroup = e.target.closest('.node');
        if (nodeGroup) {
            // New logic: ID is "flowchart-node_X-..."
            // We need to extract X and lookup in window.visibleNodes
            const match = nodeGroup.id.match(/node_(\d+)/);
            if (match && window.visibleNodes) {
                const idx = parseInt(match[1]);
                const node = window.visibleNodes[idx];
                if (node) {
                    openObjectModal('node', node.id);
                    e.stopPropagation();
                }
            }
        }
    });

}

// --- 3. Navigation & Filtering ---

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

function applyView(viewId, cardEl) {
    appState.newtSettings.currentView = viewId;
    
    // UI Update
    document.querySelectorAll('.view-card').forEach(c => c.classList.remove('active'));
    if(cardEl) cardEl.classList.add('active');
    else {
        // find button for this view
        // (implied for initial load)
    }

    saveState();
    renderGraph(); // Re-render graph with filter
}

// --- 4. Logic & Rendering ---

function renderAll() {
    renderGraph();
    renderList();
    renderViewCards(); // Dynamic based on schema
    document.getElementById('jsonDebugView').value = JSON.stringify(appState, null, 2);
}

// Filter Logic (From 02/04 Hybrid)
function getFilteredData() {
    const view = appState.newtSettings.currentView;
    const allEntries = appState.entries;
    const allEdges = appState.edges;

    if (!view || view === 'all') {
        return { nodes: allEntries, edges: allEdges };
    }

    // Filter Logic:
    // If view matches an Axis Category (e.g. "Cloud"), show nodes with that X-Axis value
    // Or if view matches a Y-Axis value.
    
    // Let's support filtering by top-level schema categories if they exist
    // Or just simple filtering.
    
    // For this implementation, we will check if the Node's xAxis OR yAxis contains the view string.
    const filteredNodes = allEntries.filter(n => {
        const inX = (n.xAxis || []).includes(view);
        const inY = (n.yAxis || []).includes(view);
        return inX || inY;
    });

    const visibleIds = filteredNodes.map(n => n.id);
    const filteredEdges = allEdges.filter(e => visibleIds.includes(e.source) && visibleIds.includes(e.target));

    return { nodes: filteredNodes, edges: filteredEdges };
}

async function renderGraph() {
    const element = document.getElementById('mermaid-view');
    const { nodes, edges } = getFilteredData();
    // Expose for Double-Click handler
    window.visibleNodes = nodes;

    const layout = appState.newtSettings.layout || "TD";

    if (nodes.length === 0) {
        element.innerHTML = `<div style="text-align:center;color:#999;margin-top:50px">No entries found for this view.<br>Add an object or switch views.</div>`;
        return;
    }

    // MAP SAFE IDs (Fix for "Syntax Error" with old/dirty data)
    const idMap = new Map();
    nodes.forEach((n, i) => {
        // Create a safe ID like "node_0", "node_1" to ensure Mermaid syntax validity
        idMap.set(n.id, `node_${i}`);
    });

    let mmd = `graph ${layout}\n`;
    mmd += `    classDef default fill:#fff,stroke:#333,stroke-width:1px,rx:5px,ry:5px;\n`;

    nodes.forEach(node => {
        const safeId = idMap.get(node.id); // Guaranteed to exist
        
        // Label Text
        let label = node.title || node.id;
        label = label.replace(/"/g, "'"); // Sanitize quotes for label
        // Truncate
        if(label.length > 25) label = label.substring(0, 22) + "...";

        // Styling based on AAA "bubbleColor" if present
        let styleClass = "";
        if (node.style && node.style.bubbleColor) {
            // Use safeId for the class definition too!
            const fill = node.style.bubbleColor;
            const text = node.style.textColor || '#000';
            mmd += `    classDef cls_${safeId} fill:${fill},color:${text},stroke:#666;\n`;
            styleClass = `:::cls_${safeId}`;
        }

        const nodeText = `"${label}"`;
        mmd += `    ${safeId}[${nodeText}]${styleClass}\n`;
        
        // Setup click callback
        // Use 'call' syntax to pass the ORIGINAL ID safely
        // Escape quotes in the ID just in case
        const safeOrigId = node.id.replace(/"/g, '\\"');
        mmd += `    click ${safeId} call onNodeClick("${safeOrigId}") "Edit"\n`;
    });

    edges.forEach(edge => {
        const sSafe = idMap.get(edge.source);
        const tSafe = idMap.get(edge.target);

        // Only draw edge if both nodes are in the current filtered view
        if (sSafe && tSafe) {
            const label = edge.label ? `|${edge.label.replace(/"/g, "'")}|` : "";
            mmd += `    ${sSafe} -->${label} ${tSafe}\n`;
        }
    });

    try {
        const { svg } = await mermaid.render('gen-svg-' + Date.now(), mmd);
        element.innerHTML = svg;
    } catch(err) {
        console.warn("Mermaid Render Error", err);
        element.innerHTML = `<div style="color:red; padding:20px;">Render Error: ${err.message}<br><pre>${mmd}</pre></div>`;
    }
}

function renderList() {
    const tbody = document.getElementById('objectTableBody');
    tbody.innerHTML = '';
    
    appState.entries.forEach(n => {
        const tr = document.createElement('tr');
        const xTags = (n.xAxis || []).map(t => `<span class="tag-badge">${t}</span>`).join('');
        const yTags = (n.yAxis || []).map(t => `<span class="tag-badge" style="background:#dbeafe;color:#1e40af;">${t}</span>`).join('');

        tr.innerHTML = `
            <td><code>${n.id}</code></td>
            <td><strong>${n.title || "Untitled"}</strong></td>
            <td>${yTags}</td>
            <td>${xTags}</td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="openObjectModal('node', '${n.id}')">Edit</button>
            </td>
        `;
        // Row double click -> Edit
        tr.ondblclick = () => openObjectModal('node', n.id);
        tbody.appendChild(tr);
    });
}

function renderViewCards() {
    const container = document.getElementById('viewCardsContainer');
    // Keep the "All" card
    let html = `
        <div class="view-card ${appState.newtSettings.currentView === 'all' ? 'active' : ''}" onclick="applyView('all', this)">
            <h4>Everything <span class="info-icon">ℹ</span></h4>
            <p>Show all entries.</p>
        </div>
    `;

    // Generate cards from Y-Axis tags if available
    const yOptions = appState.yAxis || [];
    yOptions.forEach(opt => {
         const isActive = appState.newtSettings.currentView === opt ? 'active' : '';
         html += `
            <div class="view-card ${isActive}" onclick="applyView('${opt}', this)">
                <h4>${opt}</h4>
                <p>Filter by classification.</p>
            </div>
         `;
    });

    // We can also add X-Axis groups
    // But let's keep it simple for now to avoid specific "Contracting" hardcoding if schema changes.

    container.innerHTML = html;
}

// --- 5. Modal & Form Logic ---

function processAdd(type) {
    document.getElementById('addMenuModal').style.display = 'none';
    if (type === 'node') {
        const id = "n" + Date.now().toString(36);
        const newEntry = {
            id: id,
            title: "New Entry",
            description: "",
            xAxis: [],
            yAxis: [],
            style: { bubbleColor: "#ffffff" },
            properties: { type: "generic" },
            customProps: {}
        };
        appState.entries.push(newEntry);
        saveState();
        renderAll();
        openObjectModal('node', id);
    } else {
        if(appState.entries.length < 2) return alert("You need at least two nodes to create an edge.");
        const id = "e" + Date.now().toString(36);
        const newEdge = {
            id: id,
            source: appState.entries[0].id,
            target: appState.entries[1].id,
            label: ""
        };
        appState.edges.push(newEdge);
        saveState();
        renderGraph();
        openObjectModal('edge', id);
    }
}

function openObjectModal(kind, id) {
    editingObj = { kind, id };
    const modal = document.getElementById('objectModal');
    
    // UI Elements
    const nameInput = document.getElementById('objName');
    const descInput = document.getElementById('objDesc');
    const nodeConfig = document.getElementById('nodeConfigSection');
    const edgeConfig = document.getElementById('edgeConfigSection');
    const descGroup = document.getElementById('descGroup');

    if (kind === 'node') {
        const n = appState.entries.find(x => x.id === id);
        if (!n) return;
        ensureLPGStructure(n);

        document.getElementById('objModalTitle').innerText = "Edit Node Entry";
        nodeConfig.style.display = 'block';
        edgeConfig.style.display = 'none';
        descGroup.style.display = 'block';
        
        // New LPG Sections
        document.getElementById('nodeTypeGroup').style.display = 'block';
        document.getElementById('customPropsGroup').style.display = 'block';

        nameInput.value = n.title || "";
        descInput.value = n.description || "";
        document.getElementById('nodeColorPicker').value = (n.style && n.style.bubbleColor) ? n.style.bubbleColor : "#ffffff";
        
        // Type Select
        const typeSelect = document.getElementById('nodeTypeSelect');
        typeSelect.value = (n.properties && n.properties.type) ? n.properties.type : "generic";

        // Custom Props Render
        renderCustomProps(n.customProps);

        // Generate Y-Axis Select
        const ySelect = document.getElementById('yAxisSelect');
        ySelect.innerHTML = '<option value="">-- None --</option>';
        (appState.yAxis || []).forEach(opt => {
            const isSel = (n.yAxis && n.yAxis.includes(opt));
            ySelect.add(new Option(opt, opt, false, isSel));
        });

        // Generate X-Axis Checkboxes
        const xContainer = document.getElementById('xAxisContainer');
        xContainer.innerHTML = '';
        const xDefs = appState.xAxis || {};
        const hasXDefs = Array.isArray(xDefs) ? xDefs.length > 0 : Object.keys(xDefs).length > 0;

        if (!hasXDefs) {
             xContainer.innerHTML = '<div style="color:#999;font-style:italic;padding:5px;">No categories defined. Import a schema JSON to enable tagging.</div>';
        }
        
        // Handle if xDefs is Array (legacy?) or Object (Categorized)
        if (Array.isArray(xDefs)) {
             // Fallback if schema is simple array
             xDefs.forEach(opt => {
                const checked = (n.xAxis && n.xAxis.includes(opt));
                renderCheckbox(xContainer, opt, opt, checked);
             });
        } else {
            // Categorized Object
            Object.keys(xDefs).forEach(cat => {
                const header = document.createElement('div');
                header.style.cssText = "grid-column: 1/-1; font-weight:bold; color:#666; margin-top:5px; font-size:0.8rem;";
                header.innerText = cat;
                xContainer.appendChild(header);
                
                const opts = xDefs[cat] || [];
                opts.forEach(opt => {
                    const checked = (n.xAxis && n.xAxis.includes(opt));
                    renderCheckbox(xContainer, opt, opt, checked);
                });

            });
        }

    } else {
        // Edge
        const e = appState.edges.find(x => x.id === id);
        if (!e) return;

        document.getElementById('objModalTitle').innerText = "Edit Relationship (Edge)";
        nodeConfig.style.display = 'none';
        edgeConfig.style.display = 'block';
        descGroup.style.display = 'block'; // edges can have descriptions? sure.

        nameInput.value = e.label || "";
        descInput.value = ""; 

        // Populate Source/Target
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

function renderCheckbox(container, label, value, checked) {
    const div = document.createElement('label');
    div.className = "checkbox-item";
    div.innerHTML = `<input type="checkbox" value="${value}" ${checked ? "checked" : ""}> ${label}`;
    container.appendChild(div);
}

function saveObjectChanges() {
    if (!editingObj) return;
    const nameVal = document.getElementById('objName').value;
    const descVal = document.getElementById('objDesc').value;

    if (editingObj.kind === 'node') {
        const n = appState.entries.find(x => x.id === editingObj.id);
        if (n) {
            n.title = nameVal;
            n.description = descVal;
            if(!n.style) n.style = {};
            n.style.bubbleColor = document.getElementById('nodeColorPicker').value;

            // LPG Props
            ensureLPGStructure(n);
            n.properties.type = document.getElementById('nodeTypeSelect').value;
            
            // Y-Axis
            const yVal = document.getElementById('yAxisSelect').value;
            n.yAxis = yVal ? [yVal] : [];

            // X-Axis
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

// --- Custom Props Helpers ---
function renderCustomProps(props) {
    const container = document.getElementById('customPropsContainer');
    container.innerHTML = '';
    if(!props) return;
    
    Object.keys(props).forEach(key => {
        const div = document.createElement('div');
        div.style.cssText = "display:flex; justify-content:space-between; font-size:0.85rem; padding:2px; border-bottom:1px solid #eee;";
        div.innerHTML = `
            <span><b>${key}:</b> ${props[key]}</span>
            <span style="color:red; cursor:pointer;" onclick="deleteCustomProp('${key}')">&times;</span>
        `;
        container.appendChild(div);
    });
}

function addCustomProp() {
    if(!editingObj || editingObj.kind !== 'node') return;
    const n = appState.entries.find(x => x.id === editingObj.id);
    if (!n) return;
    ensureLPGStructure(n);

    const k = document.getElementById('newPropKey').value.trim();
    const v = document.getElementById('newPropVal').value.trim();
    if(k) {
        n.customProps[k] = v;
        renderCustomProps(n.customProps);
        document.getElementById('newPropKey').value = '';
        document.getElementById('newPropVal').value = '';
    }
}

// Make global so onclick works
window.deleteCustomProp = function(key) {
    if(!editingObj || editingObj.kind !== 'node') return;
    const n = appState.entries.find(x => x.id === editingObj.id);
    if (n && n.customProps) {
        delete n.customProps[key];
        renderCustomProps(n.customProps);
    }
};

function deleteCurrentObject() {
    closeModal('objectModal');
}

function deleteCurrentObject() {
    if (!editingObj || !confirm("Delete this object?")) return;
    if (editingObj.kind === 'node') {
        appState.entries = appState.entries.filter(n => n.id !== editingObj.id);
        // Clean edges
        appState.edges = appState.edges.filter(e => e.source !== editingObj.id && e.target !== editingObj.id);
    } else {
        appState.edges = appState.edges.filter(e => e.id !== editingObj.id);
    }
    saveState();
    renderAll();
    closeModal('objectModal');
}

// --- 6. I/O ---

function importJSON(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const json = JSON.parse(e.target.result);
            if (!json.entries && !json.nodes) throw new Error("Invalid structure");
            
            // Allow importing either generic NEWT format (03) or AAA format (04)
            // If it has 'nodes' but not 'entries', map it.
            if(json.nodes && !json.entries) {
                json.entries = json.nodes.map(n => ({
                    id: n.id,
                    title: n.label || n.name,
                    description: n.description,
                    xAxis: n.tags || [],
                    yAxis: [],
                    style: { bubbleColor: n.color || "#fff" }
                }));
            }
            if(!json.edges) json.edges = [];

            // Merge safely
            appState = {
                ...appState,
                ...json,
                entries: json.entries || appState.entries,
                edges: json.edges || appState.edges
            };

            // Reset view
            appState.newtSettings.currentView = 'all';

            saveState();
            renderAll();
            closeModal('settingsModal');
            alert(`Successfully imported ${appState.entries.length} entries.`);
        } catch (err) {
            alert("Import failed: " + err.message);
        }
    };
    reader.readAsText(file);
}

function exportJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `NEWT_${Date.now()}.json`);
    dlAnchorElem.click();
}
