(() => {
    const STORAGE_KEY = 'newt_graph_data';
    const DEFAULT_SETTINGS = {
        defaultNodeTypes: ['block', 'class', 'state', 'entity'],
        defaultEdgeTypes: ['association', 'composition', 'aggregation', 'inheritance', 'dependency'],
        viewFilters: {}
    };

    const nodeForm = document.getElementById('nodeForm');
    const edgeForm = document.getElementById('edgeForm');
    const nodesTable = document.getElementById('nodesTable');
    const edgesTable = document.getElementById('edgesTable');
    const nodeCountEl = document.getElementById('nodeCount');
    const edgeCountEl = document.getElementById('edgeCount');
    const metadataStampEl = document.getElementById('metadataStamp');
    const localSummaryEl = document.getElementById('localSummary');
    const mermaidPreview = document.getElementById('mermaidPreview');
    const mermaidCode = document.getElementById('mermaidCode');
    const importInput = document.getElementById('importInput');
    const helpDialog = document.getElementById('helpDialog');
    const helpButton = document.getElementById('helpButton');
    const importButton = document.getElementById('importButton');
    const exportButton = document.getElementById('exportButton');
    const clearButton = document.getElementById('clearButton');
    const menuButton = document.getElementById('menuButton');
    const appMenu = document.getElementById('appMenu');
    const toggleCode = document.getElementById('toggleCode');
    const copyCode = document.getElementById('copyCode');
    const codeArea = document.querySelector('.code-area');
    const sourceSelect = edgeForm.elements['source'];
    const targetSelect = edgeForm.elements['target'];

    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'base' });

    let graph = loadGraph();

    function getTimestamp() {
        return new Date().toISOString();
    }

    function loadGraph() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return createEmptyGraph();
        }
        try {
            const parsed = JSON.parse(stored);
            return normalizeGraph(parsed);
        } catch (err) {
            console.warn('Failed to parse stored graph, resetting', err);
            return createEmptyGraph();
        }
    }

    function createEmptyGraph() {
        return {
            nodes: [],
            edges: [],
            metadata: {
                created: getTimestamp(),
                modified: getTimestamp(),
                version: '1.0'
            },
            settings: { ...DEFAULT_SETTINGS }
        };
    }

    function normalizeGraph(raw) {
        const nodes = Array.isArray(raw.nodes) ? raw.nodes : [];
        const edges = Array.isArray(raw.edges) ? raw.edges : [];
        const metadata = raw.metadata || {};
        const settings = raw.settings || {};
        metadata.created = metadata.created || getTimestamp();
        metadata.modified = metadata.modified || metadata.created;
        metadata.version = metadata.version || '1.0';
        return {
            nodes,
            edges,
            metadata,
            settings: { ...DEFAULT_SETTINGS, ...settings }
        };
    }

    function persistGraph() {
        graph.metadata.modified = getTimestamp();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(graph));
        render();
    }

    function render() {
        updateTables();
        renderMermaid();
        updateStatus();
    }

    function updateTables() {
        nodesTable.innerHTML = '';
        edgesTable.innerHTML = '';
        graph.nodes.forEach((node) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${node.label}</td>
                <td>${node.properties?.type || 'custom'}</td>
                <td>${(node.properties?.tags || []).join(', ')}</td>
                <td><button data-node-id="${node.id}" class="ghost" type="button">Remove</button></td>
            `;
            tr.querySelector('button').addEventListener('click', () => removeNode(node.id));
            nodesTable.appendChild(tr);
        });
        graph.edges.forEach((edge) => {
            const sourceLabel = (graph.nodes.find((n) => n.id === edge.source) || {}).label || 'missing';
            const targetLabel = (graph.nodes.find((n) => n.id === edge.target) || {}).label || 'missing';
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${sourceLabel} → ${targetLabel}</td>
                <td>${edge.type}</td>
                <td><button data-edge-id="${edge.id}" class="ghost" type="button">Remove</button></td>
            `;
            tr.querySelector('button').addEventListener('click', () => removeEdge(edge.id));
            edgesTable.appendChild(tr);
        });
        refreshEdgeOptions();
    }

    function updateStatus() {
        nodeCountEl.textContent = `Nodes: ${graph.nodes.length}`;
        edgeCountEl.textContent = `Edges: ${graph.edges.length}`;
        metadataStampEl.textContent = `Modified ${new Date(graph.metadata.modified).toLocaleString()}`;
        localSummaryEl.textContent = `Created ${new Date(graph.metadata.created).toLocaleString()} · v${graph.metadata.version}`;
    }

    function removeNode(nodeId) {
        graph.nodes = graph.nodes.filter((node) => node.id !== nodeId);
        graph.edges = graph.edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId);
        persistGraph();
    }

    function removeEdge(edgeId) {
        graph.edges = graph.edges.filter((edge) => edge.id !== edgeId);
        persistGraph();
    }

    function refreshEdgeOptions() {
        [sourceSelect, targetSelect].forEach((select) => {
            select.innerHTML = '';
            graph.nodes.forEach((node) => {
                const option = document.createElement('option');
                option.value = node.id;
                option.textContent = node.label;
                select.appendChild(option);
            });
            if (!graph.nodes.length) {
                const placeholder = document.createElement('option');
                placeholder.disabled = true;
                placeholder.selected = true;
                placeholder.textContent = 'Add a node first';
                select.appendChild(placeholder);
            }
        });
    }

    function handleNodeSubmit(event) {
        event.preventDefault();
        const form = event.target;
        const label = form.elements['label'].value.trim() || `Node ${graph.nodes.length + 1}`;
        const type = form.elements['type'].value;
        const tags = form.elements['tags'].value
            .split(',')
            .map((token) => token.trim())
            .filter(Boolean);
        const id = generateId('node');
        graph.nodes.push({
            id,
            label,
            properties: { type, tags }
        });
        form.reset();
        persistGraph();
    }

    function handleEdgeSubmit(event) {
        event.preventDefault();
        if (!graph.nodes.length) {
            return;
        }
        const form = event.target;
        const source = form.elements['source'].value;
        const target = form.elements['target'].value;
        if (!source || !target || source === target) {
            return;
        }
        const label = form.elements['label'].value.trim();
        const type = form.elements['type'].value;
        const directed = form.elements['directed'].checked;
        const edgeId = generateId('edge');
        graph.edges.push({
            id: edgeId,
            source,
            target,
            label,
            type,
            directed
        });
        form.reset();
        persistGraph();
    }

    function generateId(prefix) {
        return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    }

    function nodeRef(id) {
        return `n_${id.replace(/[^a-zA-Z0-9_]/g, '_')}`;
    }

    function generateMermaidCode() {
        const lines = ['graph TD'];
        graph.nodes.forEach((node) => {
            const safeId = nodeRef(node.id);
            const label = node.label.replace(/\[/g, '\\[').replace(/\]/g, '\\]');
            lines.push(`${safeId}[${label}]`);
        });
        graph.edges.forEach((edge) => {
            const sourceNode = graph.nodes.find((node) => node.id === edge.source);
            const targetNode = graph.nodes.find((node) => node.id === edge.target);
            if (!sourceNode || !targetNode) {
                return;
            }
            const arrow = edge.directed ? '-->' : '---';
            const labelPart = edge.label ? `|${edge.label}|` : '';
            const connector = edge.label
                ? (edge.directed ? `-->|${edge.label}|` : `---|${edge.label}|`)
                : arrow;
            lines.push(`${nodeRef(edge.source)}${connector}${nodeRef(edge.target)}`);
        });
        // append link style so connectors are visible in dark themes (uses --link-color CSS variable)
        const linkColor = getComputedStyle(document.documentElement).getPropertyValue('--link-color').trim() || '#fff';
        lines.push(`linkStyle default stroke:${linkColor}`);
        return lines.join('\n');
    }

    async function renderMermaid() {
        if (!graph.nodes.length) {
            mermaidCode.value = 'graph TD';
            mermaidPreview.innerHTML = '<p class="placeholder">Add nodes to see your Mermaid graph.</p>';
            return;
        }
        const code = generateMermaidCode();
        mermaidCode.value = code;
        try {
            const { svg } = await mermaid.render(`newt-${Date.now()}`, code);
            mermaidPreview.innerHTML = svg;
        } catch (error) {
            mermaidPreview.innerHTML = `<pre class="mermaid-error">Mermaid failed: ${error.message}</pre>`;
        }
    }

    function clearGraph() {
        if (!confirm('Clear all nodes and edges?')) {
            return;
        }
        graph.nodes = [];
        graph.edges = [];
        graph.metadata = {
            ...graph.metadata,
            modified: getTimestamp()
        };
        persistGraph();
    }

    function handleImport(files) {
        if (!files.length) {
            return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(event.target.result);
                graph = normalizeGraph(parsed);
                persistGraph();
            } catch (err) {
                alert('Import failed: invalid JSON');
                console.error(err);
            }
        };
        reader.readAsText(files[0]);
    }

    function exportGraph() {
        const data = JSON.stringify(graph, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'newt-graph.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    nodeForm.addEventListener('submit', handleNodeSubmit);
    edgeForm.addEventListener('submit', handleEdgeSubmit);
    clearButton.addEventListener('click', clearGraph);
    exportButton.addEventListener('click', exportGraph);
    importButton.addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (event) => {
        handleImport(event.target.files);
        importInput.value = '';
    });
    helpButton.addEventListener('click', () => helpDialog.showModal());
    helpDialog.querySelector('[data-action="close"]').addEventListener('click', () => helpDialog.close());

    // menu toggle
    if (menuButton && appMenu) {
        menuButton.addEventListener('click', (e) => {
            const isOpen = appMenu.hasAttribute('hidden') === false;
            if (isOpen) {
                appMenu.setAttribute('hidden', '');
                menuButton.setAttribute('aria-expanded', 'false');
            } else {
                appMenu.removeAttribute('hidden');
                menuButton.setAttribute('aria-expanded', 'true');
            }
        });
        // close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!appMenu) return;
            const path = e.composedPath ? e.composedPath() : (e.path || []);
            if (!path.includes(appMenu) && e.target !== menuButton && !menuButton.contains(e.target)) {
                appMenu.setAttribute('hidden', '');
                menuButton.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // toggle the code area
    if (toggleCode && codeArea) {
        toggleCode.addEventListener('click', () => {
            const expanded = codeArea.classList.toggle('expanded');
            toggleCode.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            toggleCode.textContent = expanded ? '-' : '+ Show .mmd';
        });
    }

    // copy mermaid code to clipboard
    if (copyCode && mermaidCode) {
        copyCode.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(mermaidCode.value || '');
                const orig = copyCode.textContent;
                copyCode.textContent = 'Copied!';
                setTimeout(() => { copyCode.textContent = orig; }, 1400);
            } catch (err) {
                console.warn('Copy failed', err);
            }
        });
    }

    render();
})();
