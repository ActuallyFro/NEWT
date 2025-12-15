// Initialize Mermaid
mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'default'
});

// Data Model
const graphData = {
    nodes: [],
    edges: []
};

const STORAGE_KEY = 'sysml_enterprise_diagram';
let currentEditingId = null;
let currentEditingType = null; // 'node' or 'edge'

// UUID Generator
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            graphData.nodes = data.nodes || [];
            graphData.edges = data.edges || [];
        } catch (e) {
            console.error('Failed to load data:', e);
        }
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(graphData));
}

// Generate Mermaid diagram code
function generateMermaidCode() {
    let code = 'graph TD\n';
    
    // Add nodes
    graphData.nodes.forEach(node => {
        const shape = getNodeShape(node);
        const style = node.color || '#4A90E2';
        const label = node.label || 'Untitled';
        
        code += `    ${node.id}${shape[0]}${label}${shape[1]}\n`;
        code += `    style ${node.id} fill:${style}\n`;
    });
    
    // Add edges
    graphData.edges.forEach(edge => {
        const connector = getEdgeConnector(edge);
        const label = edge.label ? `|${edge.label}|` : '';
        code += `    ${edge.sourceId} ${connector[0]}${label}${connector[1]} ${edge.targetId}\n`;
    });
    
    return code;
}

// Get Mermaid shape syntax based on node settings
function getNodeShape(node) {
    if (node.roundedShape) return ['(', ')'];
    if (node.stadiumShape) return ['([', '])'];
    if (node.diamondShape) return ['{', '}'];
    return ['[', ']']; // default rectangle
}

// Get Mermaid connector syntax based on edge settings
function getEdgeConnector(edge) {
    if (edge.dottedArrow) return ['-.->', ''];
    if (edge.solidArrow) return ['-->', ''];
    if (edge.dottedLine) return ['-.-', ''];
    return ['---', '']; // default solid line
}

// Render diagram
async function renderDiagram() {
    const canvas = document.getElementById('mermaidCanvas');
    const code = generateMermaidCode();
    
    try {
        const { svg } = await mermaid.render('diagram', code);
        canvas.innerHTML = svg;
        attachCanvasListeners();
        attachEdgeLabelListeners();
    } catch (e) {
        canvas.innerHTML = `<pre style="color: red; padding: 20px;">Mermaid Error:\n${e}</pre>`;
    }
}

// Attach double-click listener to canvas
function attachCanvasListeners() {
    const canvas = document.getElementById('mermaidCanvas');
    const svg = canvas.querySelector('svg');
    
    if (!svg) return;
    
    // Double-click on canvas background to add node
    canvas.addEventListener('dblclick', (e) => {
        if (e.target === canvas || e.target === svg || e.target.tagName === 'g') {
            openNodeModal();
        }
    });
    
    // Double-click on nodes to edit
    const nodes = svg.querySelectorAll('.node');
    nodes.forEach(nodeEl => {
        nodeEl.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            const nodeId = nodeEl.id.replace('flowchart-', '').replace('-', '');
            
            // Find matching node
            const node = graphData.nodes.find(n => nodeEl.id.includes(n.id));
            if (node) {
                openNodeModal(node.id);
            }
        });
    });
}

// Attach listeners to edge labels
function attachEdgeLabelListeners() {
    const canvas = document.getElementById('mermaidCanvas');
    const edgeLabels = canvas.querySelectorAll('.edgeLabel');
    
    edgeLabels.forEach(label => {
        label.style.cursor = 'pointer';
        label.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            
            // Find edge by label text
            const labelText = label.textContent.trim();
            const edge = graphData.edges.find(e => e.label === labelText);
            
            if (edge) {
                openEdgeModal(edge.id);
            }
        });
    });
}

// Open Node Modal
function openNodeModal(nodeId = null) {
    const modal = document.getElementById('nodeModal');
    const isNew = !nodeId;
    
    if (isNew) {
        // Create new node
        currentEditingId = generateUUID();
        currentEditingType = 'node';
        
        document.getElementById('nodeLabel').value = '';
        document.getElementById('nodeDescription').value = '';
        document.getElementById('nodeColor').value = '#4A90E2';
        document.querySelector('input[name="shape"][value="rectangle"]').checked = true;
        
        // Clear all checkboxes
        document.querySelectorAll('#nodeModal input[type="checkbox"]').forEach(cb => cb.checked = false);
        
        document.getElementById('deleteNodeBtn').style.display = 'none';
    } else {
        // Edit existing node
        currentEditingId = nodeId;
        currentEditingType = 'node';
        
        const node = graphData.nodes.find(n => n.id === nodeId);
        if (!node) return;
        
        document.getElementById('nodeLabel').value = node.label || '';
        document.getElementById('nodeDescription').value = node.description || '';
        document.getElementById('nodeColor').value = node.color || '#4A90E2';
        
        // Set shape
        if (node.roundedShape) document.querySelector('input[name="shape"][value="rounded"]').checked = true;
        else if (node.stadiumShape) document.querySelector('input[name="shape"][value="stadium"]').checked = true;
        else if (node.diamondShape) document.querySelector('input[name="shape"][value="diamond"]').checked = true;
        else document.querySelector('input[name="shape"][value="rectangle"]').checked = true;
        
        // Set checkboxes
        ['package', 'requirement', 'requirementDef', 'part', 'partDef', 'constraint', 'constraintDef'].forEach(tag => {
            const cb = document.getElementById(`tag-${tag}`);
            if (cb) cb.checked = !!node[tag];
        });
        
        document.getElementById('deleteNodeBtn').style.display = 'inline-block';
    }
    
    // Populate Link To dropdown
    populateLinkToDropdown(nodeId);
    
    modal.classList.add('active');
}

// Populate Link To dropdown
function populateLinkToDropdown(excludeId) {
    const select = document.getElementById('linkToSelect');
    select.innerHTML = '<option value="">-- Select node to link --</option>';
    
    graphData.nodes.forEach(node => {
        if (node.id !== excludeId) {
            const option = document.createElement('option');
            option.value = node.id;
            option.textContent = node.label || node.id;
            select.appendChild(option);
        }
    });
}

// Open Edge Modal
function openEdgeModal(edgeId) {
    const modal = document.getElementById('edgeModal');
    currentEditingId = edgeId;
    currentEditingType = 'edge';
    
    const edge = graphData.edges.find(e => e.id === edgeId);
    if (!edge) return;
    
    const sourceNode = graphData.nodes.find(n => n.id === edge.sourceId);
    const targetNode = graphData.nodes.find(n => n.id === edge.targetId);
    
    document.getElementById('edgeSource').value = sourceNode ? sourceNode.label : edge.sourceId;
    document.getElementById('edgeTarget').value = targetNode ? targetNode.label : edge.targetId;
    document.getElementById('edgeLabel').value = edge.label || '';
    
    // Set style
    if (edge.dottedLine) document.querySelector('input[name="edgeStyle"][value="dotted"]').checked = true;
    else if (edge.solidArrow) document.querySelector('input[name="edgeStyle"][value="arrow"]').checked = true;
    else if (edge.dottedArrow) document.querySelector('input[name="edgeStyle"][value="dottedArrow"]').checked = true;
    else document.querySelector('input[name="edgeStyle"][value="solid"]').checked = true;
    
    // Set checkboxes
    ['satisfy', 'partOf', 'require', 'composedOf', 'references'].forEach(tag => {
        const cb = document.getElementById(`edge-${tag}`);
        if (cb) cb.checked = !!edge[tag];
    });
    
    modal.classList.add('active');
}

// Save Node
function saveNode() {
    const label = document.getElementById('nodeLabel').value.trim();
    if (!label) {
        alert('Label is required');
        return;
    }
    
    const shape = document.querySelector('input[name="shape"]:checked').value;
    
    const nodeData = {
        id: currentEditingId,
        label: label,
        description: document.getElementById('nodeDescription').value.trim(),
        color: document.getElementById('nodeColor').value,
        flowchartNode: true,
        rectangleShape: shape === 'rectangle',
        roundedShape: shape === 'rounded',
        stadiumShape: shape === 'stadium',
        diamondShape: shape === 'diamond'
    };
    
    // Add SysML tags
    ['package', 'requirement', 'requirementDef', 'part', 'partDef', 'constraint', 'constraintDef'].forEach(tag => {
        const cb = document.getElementById(`tag-${tag}`);
        if (cb && cb.checked) nodeData[tag] = true;
    });
    
    // Check if node exists
    const existingIndex = graphData.nodes.findIndex(n => n.id === currentEditingId);
    if (existingIndex >= 0) {
        graphData.nodes[existingIndex] = nodeData;
    } else {
        graphData.nodes.push(nodeData);
    }
    
    saveData();
    closeModal('nodeModal');
    renderDiagram();
    updateObjectListing();
}

// Delete Node
function deleteNode() {
    if (!confirm('Delete this node and all connected edges?')) return;
    
    graphData.nodes = graphData.nodes.filter(n => n.id !== currentEditingId);
    graphData.edges = graphData.edges.filter(e => e.sourceId !== currentEditingId && e.targetId !== currentEditingId);
    
    saveData();
    closeModal('nodeModal');
    renderDiagram();
    updateObjectListing();
}

// Create Link
function createLink() {
    const targetId = document.getElementById('linkToSelect').value;
    if (!targetId) {
        alert('Please select a target node');
        return;
    }
    
    const newEdge = {
        id: generateUUID(),
        sourceId: currentEditingId,
        targetId: targetId,
        label: '',
        solidLine: true
    };
    
    graphData.edges.push(newEdge);
    saveData();
    renderDiagram();
    updateObjectListing();
    
    alert('Link created successfully');
}

// Save Edge
function saveEdge() {
    const edge = graphData.edges.find(e => e.id === currentEditingId);
    if (!edge) return;
    
    edge.label = document.getElementById('edgeLabel').value.trim();
    
    // Reset style flags
    edge.solidLine = false;
    edge.dottedLine = false;
    edge.solidArrow = false;
    edge.dottedArrow = false;
    
    // Set selected style
    const style = document.querySelector('input[name="edgeStyle"]:checked').value;
    if (style === 'solid') edge.solidLine = true;
    else if (style === 'dotted') edge.dottedLine = true;
    else if (style === 'arrow') edge.solidArrow = true;
    else if (style === 'dottedArrow') edge.dottedArrow = true;
    
    // Update SysML tags
    ['satisfy', 'partOf', 'require', 'composedOf', 'references'].forEach(tag => {
        const cb = document.getElementById(`edge-${tag}`);
        edge[tag] = cb && cb.checked;
    });
    
    saveData();
    closeModal('edgeModal');
    renderDiagram();
    updateObjectListing();
}

// Delete Edge
function deleteEdge() {
    if (!confirm('Delete this edge?')) return;
    
    graphData.edges = graphData.edges.filter(e => e.id !== currentEditingId);
    
    saveData();
    closeModal('edgeModal');
    renderDiagram();
    updateObjectListing();
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    currentEditingId = null;
    currentEditingType = null;
}

// Navigate through objects
function navigateObjects(direction) {
    const allObjects = [
        ...graphData.nodes.map(n => ({...n, type: 'node'})),
        ...graphData.edges.map(e => ({...e, type: 'edge'}))
    ];
    
    if (allObjects.length === 0) return;
    
    const currentIndex = allObjects.findIndex(obj => obj.id === currentEditingId);
    let newIndex;
    
    if (direction === 'next') {
        newIndex = (currentIndex + 1) % allObjects.length;
    } else {
        newIndex = currentIndex <= 0 ? allObjects.length - 1 : currentIndex - 1;
    }
    
    const newObj = allObjects[newIndex];
    
    // Close current modal and open appropriate one
    closeModal('nodeModal');
    closeModal('edgeModal');
    
    if (newObj.type === 'node') {
        openNodeModal(newObj.id);
    } else {
        openEdgeModal(newObj.id);
    }
}

// Update Object Listing Table
function updateObjectListing() {
    const tbody = document.getElementById('objectTableBody');
    tbody.innerHTML = '';
    
    // Add nodes
    graphData.nodes.forEach(node => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = node.label || 'Untitled';
        row.insertCell(1).textContent = 'Node';
        row.insertCell(2).textContent = node.id;
        
        const actionsCell = row.insertCell(3);
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => openNodeModal(node.id);
        actionsCell.appendChild(editBtn);
    });
    
    // Add edges
    graphData.edges.forEach(edge => {
        const row = tbody.insertRow();
        const sourceNode = graphData.nodes.find(n => n.id === edge.sourceId);
        const targetNode = graphData.nodes.find(n => n.id === edge.targetId);
        const label = edge.label || `${sourceNode?.label || '?'} → ${targetNode?.label || '?'}`;
        
        row.insertCell(0).textContent = label;
        row.insertCell(1).textContent = 'Edge';
        row.insertCell(2).textContent = edge.id;
        
        const actionsCell = row.insertCell(3);
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => openEdgeModal(edge.id);
        actionsCell.appendChild(editBtn);
    });
}

// Export JSON
function exportJSON() {
    const dataStr = JSON.stringify(graphData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diagram.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Import JSON
function importJSON() {
    document.getElementById('importFile').click();
}

function handleImportFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            graphData.nodes = data.nodes || [];
            graphData.edges = data.edges || [];
            saveData();
            renderDiagram();
            updateObjectListing();
            alert('Diagram imported successfully');
        } catch (err) {
            alert('Failed to import: Invalid JSON file');
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Load data
    loadData();
    renderDiagram();
    updateObjectListing();
    
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Update active tab
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active pane
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            document.getElementById(`${targetTab}Tab`).classList.add('active');
        });
    });
    
    // Settings modal
    document.getElementById('settingsBtn').addEventListener('click', () => {
        document.getElementById('settingsModal').classList.add('active');
    });
    
    // Export/Import
    document.getElementById('exportBtn').addEventListener('click', exportJSON);
    document.getElementById('importBtn').addEventListener('click', importJSON);
    document.getElementById('importFile').addEventListener('change', handleImportFile);
    
    // Node modal
    document.getElementById('saveNodeBtn').addEventListener('click', saveNode);
    document.getElementById('deleteNodeBtn').addEventListener('click', deleteNode);
    document.getElementById('createLinkBtn').addEventListener('click', createLink);
    document.getElementById('nodePrev').addEventListener('click', () => navigateObjects('prev'));
    document.getElementById('nodeNext').addEventListener('click', () => navigateObjects('next'));
    
    // Edge modal
    document.getElementById('saveEdgeBtn').addEventListener('click', saveEdge);
    document.getElementById('deleteEdgeBtn').addEventListener('click', deleteEdge);
    document.getElementById('edgePrev').addEventListener('click', () => navigateObjects('prev'));
    document.getElementById('edgeNext').addEventListener('click', () => navigateObjects('next'));
    
    // Close modal buttons
    document.querySelectorAll('.close-btn, .cancel-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) closeModal(modal.id);
        });
    });
    
    // Close modal on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
});