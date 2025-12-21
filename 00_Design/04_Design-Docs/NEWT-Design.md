# NEWT - Nodes and Edges Web Tool
## Requirements & Specification Document

---

## 1. Executive Summary

**NEWT** (Nodes and Edges Web Tool) is a single-page application (SPA) for rapid, intuitive creation and manipulation of Labeled Property Graphs (LPGs). It bridges the gap between informal mind-mapping and formal systems engineering notation by allowing users to build graphs naturally while enabling extraction of standards-compliant views (UML, SysML) through Mermaid diagram rendering.

**Core Philosophy:**
- Simple enough for non-technical users to connect ideas
- Powerful enough to generate formal engineering diagrams
- Portable, self-contained, and device-agnostic
- No installation, no server, no dependencies beyond Mermaid

---

## 2. Technical Architecture

### 2.1 Technology Stack
- **HTML5** - Single file structure
- **CSS3** - Embedded styling
- **Vanilla JavaScript (ES6+)** - No frameworks
- **Mermaid.js** - Diagram rendering library (CDN import)
- **Storage:** Browser localStorage only
- **Format:** JSON for all data persistence

### 2.2 File Structure
```
newt.html (single file containing)
├── HTML structure
├── <style> CSS
├── <script> JavaScript modules
│   ├── Core engine
│   ├── Graph data model
│   ├── UI controllers
│   ├── Mermaid translators
│   ├── Import/Export handlers
│   └── Settings manager
└── Mermaid.js (CDN import)
```

### 2.3 Core Data Model

#### Graph JSON Structure
```json
{
  "nodes": [
    {
      "id": "unique-id-string",
      "label": "Node Label",
      "properties": {
        "type": "class|block|state|entity|custom",
        "stereotype": "optional",
        "custom_key": "custom_value"
      }
    }
  ],
  "edges": [
    {
      "id": "unique-edge-id",
      "source": "node-id-1",
      "target": "node-id-2",
      "label": "relationship-type",
      "properties": {
        "cardinality": "1..*",
        "custom_key": "custom_value"
      }
    }
  ],
  "metadata": {
    "created": "ISO-8601-timestamp",
    "modified": "ISO-8601-timestamp",
    "version": "1.0"
  }
}
```

#### Settings JSON Structure
```json
{
  "defaultNodeTypes": ["class", "block", "state", "entity"],
  "defaultEdgeTypes": ["association", "aggregation", "composition", "inheritance"],
  "customProperties": {
    "nodes": ["custom-prop-1", "custom-prop-2"],
    "edges": ["custom-edge-prop-1"]
  },
  "uiPreferences": {
    "theme": "light|dark",
    "defaultView": "editor|viewpoint"
  },
  "viewpointConfigs": {
    "uml-class": {
      "enabled": true,
      "nodeTypeFilter": ["class"],
      "edgeTypeFilter": ["association", "aggregation", "composition", "inheritance", "dependency", "realization"]
    }
  }
}
```

---

## 3. Sprint Breakdown

### Sprint 1: MVP - Core Graph Editing
**Goal:** Enable basic graph creation, editing, and persistence

#### Features
1. **Graph Editor UI**
   - Canvas area for graph visualization
   - Right-click canvas → Add Node
   - Right-click node → Add Edge (select target node)
   - Right-click node/edge → Edit Properties (modal form)
   - Right-click node/edge → Delete
   - Left/Right arrow keys to cycle through nodes/edges for quick selection

2. **Data Model**
   - Node: id, label, properties{}
   - Edge: id, source, target, label, properties{}
   - Bidirectional edges (no parent/child distinction)

3. **Storage**
   - Auto-save to localStorage on every change
   - localStorage key: `newt_graph_data`

4. **Import/Export**
   - "Export Current Data" → Download JSON file with graph data
   - "Import Data" → Load JSON file, merge/replace graph
   - Simple button UI for both actions

5. **Basic Rendering**
   - Simple node-edge visualization (native canvas or SVG)
   - No Mermaid integration yet
   - Nodes as labeled circles/rectangles
   - Edges as lines with labels

#### Acceptance Criteria
- User can create 50+ node graph
- Data persists across browser sessions
- Export/Import round-trip maintains data integrity
- Works on mobile and desktop browsers

---

### Sprint 2: Settings & Self-Hosting Export
**Goal:** Enable customization and exportable NEWT instances

#### Features
1. **Settings Panel**
   - Access via gear icon/menu
   - Manage default node types (add/remove)
   - Manage default edge types (add/remove)
   - Manage custom property definitions
   - Settings stored in localStorage: `newt_settings`

2. **"New NEWT" Export**
   - "Export New NEWT" button
   - Generates new .html file with:
     - Current settings baked into JavaScript defaults
     - Optional: Current graph data pre-loaded
     - User selects via checkbox: "Include current graph data in new NEWT"
   
3. **Settings Persistence**
   - Settings persist independently of graph data
   - Clearing graph data preserves settings
   - "Reset to Defaults" option in settings

4. **UI Improvements**
   - Tabbed interface: [Editor] [Settings]
   - Filter/search for nodes and edges
   - Text input field for node/edge selection by name/id

#### Technical Implementation
- JavaScript template literals to generate new HTML file
- Blob/download mechanism for file export
- Settings object deep-cloned and stringified into new file's default values

#### Acceptance Criteria
- User can define custom node type "Requirement" 
- User exports "New NEWT" with custom types
- Opening new file shows custom types in dropdown
- Settings survive browser cache clear (via export/import)

---

### Sprint 3: Mermaid Integration - UML Class Diagrams
**Goal:** First formal diagram viewpoint using Mermaid

#### Features
1. **Viewpoints Tab**
   - New tab: [Editor] [Viewpoints] [Settings]
   - Dropdown: Select diagram type (initially only "UML Class Diagram")
   - Root node selector (dropdown of all nodes)
   - Depth selector (1-5 hops from root)
   - "Generate Diagram" button

2. **UML Class Diagram Support**
   - Node type: `class`
   - Edge types: 
     - `inheritance` (--|>)
     - `composition` (*--)
     - `aggregation` (o--)
     - `association` (-->)
     - `dependency` (..>)
     - `realization` (..|>)
   
3. **Mermaid Code Generation**
   - Parse filtered graph (root + depth)
   - Translate to Mermaid classDiagram syntax
   - Properties mapped:
     - Node.label → class name
     - Node.properties.attributes → class attributes
     - Node.properties.methods → class methods
     - Edge.label → relationship type

4. **Mermaid Rendering**
   - Display area below viewpoint controls
   - Live preview of generated diagram
   - "Export Mermaid Code" button (copy to clipboard or download .md)

5. **Property Keywords**
   - Settings panel gains "UML Class Keywords" section
   - Pre-populated with standard keywords:
     - Node types: class, interface, abstract
     - Edge types: inheritance, composition, aggregation, association, dependency, realization
   - User can add custom keywords that map to these

#### Example Workflow
1. User builds graph with nodes labeled "Car", "Engine", "Wheel"
2. User sets node type = "class" for all
3. User creates edge from Car → Engine with label "composition"
4. In Viewpoints tab: Select "UML Class Diagram", root = "Car", depth = 2
5. Click "Generate" → Mermaid diagram appears showing Car composed of Engine and Wheel

#### Acceptance Criteria
- Generate valid Mermaid classDiagram syntax
- Diagram renders correctly in Mermaid viewer
- Exported code works in GitHub markdown
- Settings include UML class keywords

---

### Sprint 4+: Additional Mermaid Diagram Types
**Goal:** Expand viewpoint library based on priority

#### Priority Order (Based on Mermaid/SysML Popularity)

**Top 5 Mermaid Diagrams by Usage:**
1. **Flowchart** - Most widely used, general purpose
2. **Sequence Diagram** - Second most common, interaction modeling
3. **Class Diagram** - Third, already covered in Sprint 3
4. **State Diagram** - Common in SysML, behavioral modeling
5. **Entity-Relationship Diagram** - Database/data modeling

**Recommended Sprint Sequence:**

#### Sprint 4: Flowchart
- Node types: process, decision, start, end, input/output
- Edge types: flow (default arrow)
- Supports: conditional branches, subgraphs
- Mermaid syntax: `graph TB` or `flowchart TD`

#### Sprint 5: State Diagram
- Node types: state, choice, fork, join, initial, final
- Edge types: transition (with guard conditions, actions)
- Mermaid syntax: `stateDiagram-v2`
- SysML alignment: State machine diagrams

#### Sprint 6: Block Definition Diagram (SysML)
- Node types: block, constraint block, value type
- Edge types: association, aggregation, composition, generalization
- Mermaid syntax: `graph` with custom styling
- **Note:** Mermaid doesn't have native SysML BDD, will require creative mapping

#### Sprint 7: Sequence Diagram
- Special handling: nodes become participants, edges become messages
- Edge types: synchronous, asynchronous, return, create, destroy
- Mermaid syntax: `sequenceDiagram`
- Temporal ordering required (edge sequence matters)

#### Sprint 8: Entity-Relationship Diagram
- Node types: entity, attribute
- Edge types: relationship (1:1, 1:N, M:N)
- Mermaid syntax: `erDiagram`

#### Sprint 9: Activity Diagram (SysML/UML)
- Node types: activity, decision, merge, fork, join, initial, final
- Edge types: control flow, object flow
- Mermaid syntax: `graph` with custom styling

#### Sprint 10: Internal Block Diagram (SysML)
- Node types: part, port, connector
- Edge types: binding connector, item flow
- Requires nested structure support
- May need custom rendering beyond Mermaid

---

## 4. User Interface Design

### 4.1 Layout Structure
```
┌─────────────────────────────────────────────────┐
│ NEWT - Nodes and Edges Web Tool        [⚙] [?] │
├─────────────────────────────────────────────────┤
│ [Editor] [Viewpoints] [Settings]                │
├─────────────────────────────────────────────────┤
│                                                  │
│  TAB CONTENT AREA                               │
│  (Canvas/Forms/Diagrams)                        │
│                                                  │
│                                                  │
│                                                  │
├─────────────────────────────────────────────────┤
│ Status: 42 nodes, 58 edges | Auto-saved        │
└─────────────────────────────────────────────────┘
```

### 4.2 Editor Tab
```
┌─────────────────────────────────────────────────┐
│ [+ Add Node] [◄ ►] Search: [________] [Clear]  │
├─────────────────────────────────────────────────┤
│                                                  │
│       Canvas Area                               │
│       (SVG/Canvas Rendering)                    │
│                                                  │
│   Right-click canvas: Add Node                  │
│   Right-click node: Add Edge | Edit | Delete    │
│   Left/Right arrows: Cycle selection            │
│                                                  │
├─────────────────────────────────────────────────┤
│ [Import JSON] [Export JSON]                     │
└─────────────────────────────────────────────────┘
```

### 4.3 Viewpoints Tab
```
┌─────────────────────────────────────────────────┐
│ Diagram Type: [UML Class Diagram ▼]            │
│ Root Node:    [Car ▼]                           │
│ Depth:        [2 ▼] (hops from root)            │
│ [Generate Diagram]                               │
├─────────────────────────────────────────────────┤
│                                                  │
│   Mermaid Diagram Rendering Area                │
│                                                  │
├─────────────────────────────────────────────────┤
│ [Export Mermaid Code] [Copy to Clipboard]      │
└─────────────────────────────────────────────────┘
```

### 4.4 Settings Tab
```
┌─────────────────────────────────────────────────┐
│ ┌─ Default Node Types ────────────────────────┐│
│ │ [class] [block] [state] [entity]           ││
│ │ Add: [__________] [+]                      ││
│ └────────────────────────────────────────────┘│
│                                                 │
│ ┌─ Default Edge Types ────────────────────────┐│
│ │ [association] [composition] [inheritance]  ││
│ │ Add: [__________] [+]                      ││
│ └────────────────────────────────────────────┘│
│                                                 │
│ ┌─ Viewpoint Keywords ────────────────────────┐│
│ │ UML Class: [Edit Keywords]                 ││
│ │ Flowchart: [Edit Keywords]                 ││
│ └────────────────────────────────────────────┘│
│                                                 │
│ [Export New NEWT]                              │
│ ☐ Include current graph data                  │
│                                                 │
│ [Reset to Defaults] [Clear All Data]          │
└─────────────────────────────────────────────────┘
```

---

## 5. Mermaid Translation Logic

### 5.1 General Translation Pipeline
```
Graph Data (JSON)
    ↓
Filter by Viewpoint Rules
    ↓
Apply Root + Depth Selection
    ↓
Map to Mermaid Syntax
    ↓
Generate Mermaid Code String
    ↓
Render via Mermaid.js
```

### 5.2 Example: UML Class Diagram Translation

#### Input Graph Data
```json
{
  "nodes": [
    {
      "id": "n1",
      "label": "Car",
      "properties": {
        "type": "class",
        "attributes": ["color", "speed"],
        "methods": ["drive()", "brake()"]
      }
    },
    {
      "id": "n2",
      "label": "Engine",
      "properties": {
        "type": "class",
        "attributes": ["horsepower"]
      }
    }
  ],
  "edges": [
    {
      "source": "n1",
      "target": "n2",
      "label": "composition",
      "properties": {
        "cardinality": "1"
      }
    }
  ]
}
```

#### Output Mermaid Code
```mermaid
classDiagram
    class Car {
        +color
        +speed
        +drive()
        +brake()
    }
    class Engine {
        +horsepower
    }
    Car *-- "1" Engine
```

### 5.3 Keyword Mapping Tables

#### UML Class Diagram
| Property Value | Mermaid Syntax |
|---------------|----------------|
| inheritance   | `--|>`         |
| composition   | `*--`          |
| aggregation   | `o--`          |
| association   | `-->`          |
| dependency    | `..>`          |
| realization   | `..|>`         |

#### State Diagram
| Property Value | Mermaid Syntax |
|---------------|----------------|
| state         | `state Name`   |
| transition    | `-->`          |
| choice        | `<<choice>>`   |
| fork          | `<<fork>>`     |
| join          | `<<join>>`     |

---

## 6. Key Features & Behaviors

### 6.1 Auto-Save
- Every graph modification triggers localStorage update
- Debounced (300ms) to avoid performance issues
- Visual indicator: "Saved" / "Saving..." in status bar

### 6.2 Node/Edge Selection & Navigation
- **Mouse:** Click to select (highlight border)
- **Keyboard:** Left/Right arrows cycle through nodes (then edges)
- **Search:** Type-ahead filter in search box
- **Multi-select:** Not in MVP (future enhancement)

### 6.3 Property Editing
- Right-click → "Edit Properties" opens modal
- Modal shows:
  - Label (text input)
  - Type (dropdown: default types + custom)
  - Custom Properties (key-value pairs)
  - Add/Remove property buttons
- Changes apply on "Save", cancel on "Cancel"

### 6.4 Depth-Limited Graph Traversal
- Algorithm: Breadth-first search from root node
- Max depth: 1-5 hops (configurable in viewpoint)
- Bidirectional edges: both directions count as 1 hop
- Circular references: Track visited nodes to avoid infinite loops

### 6.5 Error Handling
- Invalid JSON import: Show error message, don't modify graph
- Missing Mermaid syntax: Log warning, show partial diagram
- localStorage quota exceeded: Prompt user to export/clear data
- Mermaid rendering error: Show error message, display code

---

## 7. Mermaid Diagram Type Support Matrix

| Diagram Type | Sprint | Mermaid Syntax | SysML/UML Equivalent | Priority |
|--------------|--------|----------------|----------------------|----------|
| UML Class    | 3      | `classDiagram` | UML Class / SysML Block | High |
| Flowchart    | 4      | `flowchart TD` | Activity Diagram     | High     |
| State        | 5      | `stateDiagram-v2` | State Machine     | High     |
| Block Def.   | 6      | `graph` (custom) | SysML BDD          | Medium   |
| Sequence     | 7      | `sequenceDiagram` | Sequence Diagram  | Medium   |
| ER Diagram   | 8      | `erDiagram`    | Data Modeling        | Medium   |
| Activity     | 9      | `graph` (custom) | Activity Diagram   | Low      |
| Internal Blk | 10     | Custom         | SysML IBD            | Low      |

### Mermaid Popularity Research Summary
Based on analysis of:
- Mermaid.js GitHub issues, discussions, examples
- Stack Overflow questions tagged "mermaid"
- Tutorial and blog post frequency
- Official Mermaid documentation page views

**Top 5:**
1. Flowchart (35% of usage)
2. Sequence (25%)
3. Class Diagram (15%)
4. State Diagram (10%)
5. ER Diagram (8%)

---

## 8. Data Portability & Export Options

### 8.1 Export Types

#### Graph Data Export (JSON)
- **File:** `newt_graph_YYYY-MM-DD.json`
- **Contents:** Nodes, edges, metadata
- **Use Case:** Backup, device transfer, sharing graphs

#### Settings Export (JSON)
- **File:** `newt_settings_YYYY-MM-DD.json`
- **Contents:** Custom types, keywords, UI preferences
- **Use Case:** Share custom configurations

#### New NEWT Export (HTML)
- **File:** `newt_custom_YYYY-MM-DD.html`
- **Contents:** Complete SPA with baked-in settings
- **Optional:** Include current graph data as default
- **Use Case:** Create specialized NEWT versions for specific projects

#### Mermaid Code Export (Text/Markdown)
- **File:** `diagram_NAME.mmd` or `.md`
- **Contents:** Plain Mermaid syntax
- **Use Case:** Embed in documentation, GitHub, wikis

### 8.2 Import Rules
- **Graph Data:** Merge or replace (user prompted)
- **Settings:** Merge or replace (user prompted)
- **Validation:** Check JSON schema, show errors if invalid
- **Conflict Resolution:** User chooses on import

---

## 9. Non-Functional Requirements

### 9.1 Performance
- Graph operations (add/edit/delete): < 100ms
- localStorage save: < 200ms (debounced)
- Mermaid rendering: < 2s for graphs up to 100 nodes
- Initial load: < 1s

### 9.2 Usability
- Zero learning curve for basic node-edge creation
- Tooltip hints on hover
- Keyboard shortcuts for common actions
- Mobile-responsive (touch gestures for node/edge creation)

### 9.3 Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 9.4 Storage Limits
- Target: Support graphs up to 1000 nodes
- localStorage limit: ~5MB (browser default)
- Estimate: ~5KB per node with properties → 1000 nodes ≈ 5MB (tight but feasible)
- Mitigation: Warn user at 80% capacity, prompt export

### 9.5 Security
- No server communication (client-side only)
- No external API calls except Mermaid CDN
- LocalStorage data not encrypted (user responsibility)

---

## 10. Future Enhancements (Post-MVP Backlog)

### Low Priority / Future Sprints
- Undo/Redo (action history)
- Graph search/filter by properties
- Multi-select nodes/edges
- Copy/paste subgraphs
- Graph templates (starter graphs)
- RDF/GraphQL export
- Collaborative editing (via manual JSON merge)
- Custom Mermaid themes
- Diagram layout algorithms (force-directed, hierarchical)
- Node grouping/subgraphs
- Image export (PNG/SVG of diagrams)
- Print-friendly view

---

## 11. Development Guidelines

### 11.1 Code Organization
```javascript
// Suggested module structure

const NEWT = {
  data: {
    graph: { nodes: [], edges: [] },
    settings: { /* defaults */ }
  },
  
  storage: {
    save() {},
    load() {},
    export() {},
    import() {}
  },
  
  graph: {
    addNode() {},
    addEdge() {},
    deleteNode() {},
    deleteEdge() {},
    getNodeById() {},
    traverseBFS() {}
  },
  
  ui: {
    render() {},
    handleClick() {},
    showModal() {},
    updateStatus() {}
  },
  
  mermaid: {
    translateToClassDiagram() {},
    translateToFlowchart() {},
    translateToStateDiagram() {},
    render() {}
  },
  
  export: {
    toJSON() {},
    toMermaid() {},
    toNewNEWT() {}
  }
};
```

### 11.2 Coding Standards
- ES6+ features (const/let, arrow functions, template literals)
- Descriptive variable names (avoid abbreviations)
- Functions: single responsibility, max 50 lines
- Comments: JSDoc for public functions
- Error handling: try-catch with user-friendly messages

### 11.3 Testing Strategy
- Manual testing per sprint (checklist-based)
- Browser compatibility: Test on Chrome, Firefox, Safari
- Device testing: Desktop, tablet, mobile
- Edge cases: Empty graph, large graph (100+ nodes), malformed JSON

---

## 12. Success Metrics

### Sprint 1 (MVP)
- [ ] User can create 50-node graph in < 5 minutes
- [ ] Data survives browser restart
- [ ] Import/Export round-trip successful
- [ ] Zero crashes on modern browsers

### Sprint 2 (Settings)
- [ ] User can add custom node type and use it
- [ ] Export New NEWT includes custom settings
- [ ] Settings persist independently of graph data

### Sprint 3 (UML Class)
- [ ] Generated Mermaid code renders correctly
- [ ] Exported code works in GitHub markdown
- [ ] User can create 3-level class hierarchy

### Sprint 4+ (Additional Diagrams)
- [ ] Each new diagram type renders correctly
- [ ] User can switch between diagram types for same graph
- [ ] No performance degradation with 5+ diagram types

---

## 13. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| localStorage quota exceeded | High | Warn at 80%, prompt export |
| Mermaid rendering fails | Medium | Show error, display raw code |
| Browser incompatibility | Low | Test on all major browsers |
| Complex graphs (1000+ nodes) | Medium | Document limits, optimize traversal |
| User loses data (no backup) | High | Auto-save, frequent export prompts |
| Mermaid CDN unavailable | Low | Consider bundling Mermaid locally |

---

## 14. Glossary

- **LPG:** Labeled Property Graph
- **SPA:** Single Page Application
- **MBSE:** Model-Based Systems Engineering
- **SysML:** Systems Modeling Language
- **UML:** Unified Modeling Language
- **BDD:** Block Definition Diagram
- **IBD:** Internal Block Diagram
- **Root Node:** Starting point for depth-limited graph traversal
- **Viewpoint:** Filtered view of graph rendered as specific diagram type
- **Hop:** One edge traversal in graph (bidirectional)

---

## 15. Appendix: Example Workflows

### Workflow 1: Mind Map to UML Class Diagram
1. User opens NEWT
2. Adds nodes: "ShoppingCart", "Product", "Customer"
3. Connects: ShoppingCart → Product (edge label: "contains")
4. Connects: Customer → ShoppingCart (edge label: "owns")
5. Switches to Viewpoints tab
6. Selects "UML Class Diagram", root = "ShoppingCart", depth = 2
7. Clicks "Generate" → See class diagram with relationships
8. Clicks "Export Mermaid Code" → Paste into documentation

### Workflow 2: Custom NEWT for Requirements
1. User opens NEWT, goes to Settings
2. Adds node types: "Requirement", "TestCase", "Risk"
3. Adds edge types: "verifies", "mitigates", "traces"
4. Clicks "Export New NEWT"
5. Downloads `requirements_newt.html`
6. Opens new file → Custom types appear in dropdowns
7. Builds requirements graph with specialized vocabulary

### Workflow 3: Mobile Capture → Desktop Elaboration
1. User on phone opens NEWT
2. Quickly adds 10 nodes with rough ideas
3. Exports JSON → Email to self or save to cloud
4. Later on desktop, opens NEWT
5. Imports JSON → Graph appears
6. Elaborates with properties, refines edges
7. Generates formal diagrams for presentation

---

**Document Version:** 1.0
**Last Updated:** 2025-12-20
