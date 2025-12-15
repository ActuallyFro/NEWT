# SysML Universal Graph Schema - COMPLETION

## Continuing from Section 4.1 (Node Schema JSON completion)

```json
    "fontFamily": {"type": "string"},
    
    "stereotype": {
      "type": "array",
      "items": {"type": "string"}
    },
    "tags": {
      "type": "array",
      "items": {"type": "string"}
    },
    "keywords": {
      "type": "array",
      "items": {"type": "string"}
    },
    "aliases": {
      "type": "array",
      "items": {"type": "string"}
    },
    "documentation": {"type": "string"},
    "notes": {
      "type": "array",
      "items": {"type": "string"}
    },
    
    "parent": {"type": "string"},
    "children": {
      "type": "array",
      "items": {"type": "string"}
    },
    "level": {"type": "integer", "minimum": 0},
    "namespace": {"type": "string"},
    
    "value": {"type": "number"},
    "unit": {"type": "string"},
    "min": {"type": "number"},
    "max": {"type": "number"}
  },
  "additionalProperties": true
}
```

### 4.2 Formal Edge Schema (JSON Schema Draft-07)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "SysML Universal Edge",
  "type": "object",
  "required": ["id", "sourceId", "targetId"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique edge identifier"
    },
    "sourceId": {
      "type": "string",
      "description": "Source node ID"
    },
    "targetId": {
      "type": "string",
      "description": "Target node ID"
    },
    "label": {
      "type": "string",
      "description": "Edge label"
    },
    "description": {
      "type": "string"
    },
    
    "_comment_sysmlv2_connections": "SysML v2 Connection Types",
    "connect": {"type": "boolean"},
    "flow": {"type": "boolean"},
    "succession": {"type": "boolean"},
    "allocation": {"type": "boolean"},
    
    "_comment_sysmlv2_structural": "SysML v2 Structural Relationships",
    "partOf": {"type": "boolean"},
    "composedOf": {"type": "boolean"},
    "references": {"type": "boolean"},
    "specializes": {"type": "boolean"},
    "redefines": {"type": "boolean"},
    "subsets": {"type": "boolean"},
    
    "_comment_sysmlv2_requirements": "SysML v2 Requirement Relationships",
    "satisfy": {"type": "boolean"},
    "assume": {"type": "boolean"},
    "require": {"type": "boolean"},
    
    "_comment_sysmlv2_behavioral": "SysML v2 Behavioral Relationships",
    "performs": {"type": "boolean"},
    "triggers": {"type": "boolean"},
    "invokes": {"type": "boolean"},
    
    "_comment_sysmlv2_views": "SysML v2 View Relationships",
    "exposes": {"type": "boolean"},
    "concerns": {"type": "boolean"},
    
    "_comment_sysmlv1_structural": "SysML v1 Structural Relationships",
    "composition": {"type": "boolean"},
    "aggregation": {"type": "boolean"},
    "association": {"type": "boolean"},
    "generalization": {"type": "boolean"},
    "dependency": {"type": "boolean"},
    
    "_comment_sysmlv1_requirements": "SysML v1 Requirement Relationships",
    "derive": {"type": "boolean"},
    "verify": {"type": "boolean"},
    "refine": {"type": "boolean"},
    "trace": {"type": "boolean"},
    "copy": {"type": "boolean"},
    
    "_comment_sysmlv1_behavioral": "SysML v1 Behavioral Flow",
    "controlFlow": {"type": "boolean"},
    "objectFlow": {"type": "boolean"},
    
    "_comment_sysmlv1_interaction": "SysML v1 Interaction",
    "message": {"type": "boolean"},
    "synchronousMessage": {"type": "boolean"},
    "asynchronousMessage": {"type": "boolean"},
    "returnMessage": {"type": "boolean"},
    "createMessage": {"type": "boolean"},
    "destroyMessage": {"type": "boolean"},
    
    "_comment_sysmlv1_statemachine": "SysML v1 State Machine",
    "transition": {"type": "boolean"},
    
    "_comment_sysmlv1_usecase": "SysML v1 Use Case",
    "include": {"type": "boolean"},
    "extend": {"type": "boolean"},
    
    "_comment_sysmlv1_parametric": "SysML v1 Parametric",
    "bindingConnector": {"type": "boolean"},
    
    "_comment_sysmlv1_allocation": "SysML v1 Allocation",
    "allocate": {"type": "boolean"},
    
    "_comment_mermaid_flowchart": "Mermaid Flowchart Edge Types",
    "solidArrow": {"type": "boolean"},
    "dottedArrow": {"type": "boolean"},
    "thickArrow": {"type": "boolean"},
    "solidLine": {"type": "boolean"},
    "dottedLine": {"type": "boolean"},
    "openArrow": {"type": "boolean"},
    "crossArrow": {"type": "boolean"},
    "bidirectional": {"type": "boolean"},
    
    "_comment_mermaid_class": "Mermaid Class Diagram Relationships",
    "inheritance": {"type": "boolean"},
    "realization": {"type": "boolean"},
    "link": {"type": "boolean"},
    
    "_comment_mermaid_state": "Mermaid State Diagram Transitions",
    "stateTransition": {"type": "boolean"},
    
    "_comment_mermaid_er": "Mermaid ER Diagram Relationships",
    "oneToOne": {"type": "boolean"},
    "oneToMany": {"type": "boolean"},
    "manyToMany": {"type": "boolean"},
    "zeroOrOne": {"type": "boolean"},
    "zeroOrMany": {"type": "boolean"},
    
    "_comment_mermaid_sequence": "Mermaid Sequence Diagram Messages",
    "syncCall": {"type": "boolean"},
    "asyncCall": {"type": "boolean"},
    "reply": {"type": "boolean"},
    "activation": {"type": "boolean"},
    
    "_comment_mermaid_gantt": "Mermaid Gantt Dependencies",
    "after": {"type": "boolean"},
    
    "_comment_universal_attributes": "Universal Edge Attributes",
    "lineStyle": {
      "type": "string",
      "enum": ["solid", "dotted", "dashed", "thick"]
    },
    "lineColor": {"type": "string"},
    "lineWidth": {"type": "number"},
    "arrowType": {
      "type": "string",
      "enum": ["arrow", "open", "cross", "diamond", "none"]
    },
    "arrowSize": {"type": "number"},
    
    "relationshipType": {"type": "string"},
    "stereotype": {
      "type": "array",
      "items": {"type": "string"}
    },
    "multiplicity": {"type": "string"},
    "role": {"type": "string"},
    "tags": {
      "type": "array",
      "items": {"type": "string"}
    },
    "documentation": {"type": "string"},
    
    "isDirected": {"type": "boolean"},
    "sourceMultiplicity": {"type": "string"},
    "targetMultiplicity": {"type": "string"},
    "sourceRole": {"type": "string"},
    "targetRole": {"type": "string"},
    
    "guard": {"type": "string"},
    "weight": {"type": "number"},
    "probability": {
      "type": "number",
      "minimum": 0,
      "maximum": 1
    },
    
    "constraints": {
      "type": "array",
      "items": {"type": "string"}
    }
  },
  "additionalProperties": true
}
```

### 4.3 Complete Graph Model Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "SysML Universal Graph Model",
  "type": "object",
  "required": ["nodes", "edges"],
  "properties": {
    "metadata": {
      "type": "object",
      "properties": {
        "modelName": {"type": "string"},
        "modelVersion": {"type": "string"},
        "author": {"type": "string"},
        "created": {"type": "string", "format": "date-time"},
        "modified": {"type": "string", "format": "date-time"},
        "description": {"type": "string"},
        "sysmlVersion": {
          "type": "string",
          "enum": ["v1", "v2", "mixed"]
        },
        "namespace": {"type": "string"}
      }
    },
    "nodes": {
      "type": "array",
      "items": {"$ref": "#/definitions/node"}
    },
    "edges": {
      "type": "array",
      "items": {"$ref": "#/definitions/edge"}
    }
  },
  "definitions": {
    "node": {
      "type": "object",
      "required": ["id", "label"],
      "properties": {
        "id": {"type": "string"},
        "label": {"type": "string"}
      }
    },
    "edge": {
      "type": "object",
      "required": ["id", "sourceId", "targetId"],
      "properties": {
        "id": {"type": "string"},
        "sourceId": {"type": "string"},
        "targetId": {"type": "string"}
      }
    }
  }
}
```

---

## 5. Usage Guidelines

### 5.1 Tag Selection Strategy

**For a Pure SysML v2 Model:**
- Use `isDefinition`/`isUsage` pattern consistently
- Leverage `part`, `attribute`, `action`, `state`, etc.
- Use v2 relationship tags: `partOf`, `specializes`, `satisfy`

**For a Pure SysML v1 Model:**
- Use `block`, `activity`, `requirement`, `useCase`
- Use v1 relationship tags: `composition`, `aggregation`, `derive`, `verify`

**For a Mixed/Generic Model:**
- Tag nodes with BOTH v1 and v2 equivalents where applicable
- Example: Engine node has both `part: true` and `block: true`
- Let the renderer/parser filter based on target diagram type

**For Mermaid-First Models:**
- Tag with Mermaid shape/diagram types first
- Add SysML tags as semantic metadata
- Example: `flowchartNode: true, rectangleShape: true, part: true`

### 5.2 Common Patterns

#### Pattern 1: Structural Component (Vehicle Engine)
```json
{
  "id": "engine",
  "label": "Engine",
  "part": true,           // SysML v2
  "partDef": false,
  "block": true,          // SysML v1
  "flowchartNode": true,  // Mermaid
  "rectangleShape": true,
  "class": true,          // Can also be class diagram
  "parent": "vehicle"
}
```

#### Pattern 2: Requirement
```json
{
  "id": "req-001",
  "label": "Max Speed >= 200 km/h",
  "requirement": true,        // SysML v2
  "requirementDef": false,
  "requirementV1": true,      // SysML v1
  "flowchartNode": true,
  "stadiumShape": true,       // Rounded for requirements
  "stereotype": ["functional"],
  "value": 200,
  "unit": "km/h"
}
```

#### Pattern 3: State in State Machine
```json
{
  "id": "state-running",
  "label": "Running",
  "state": true,              // SysML v2
  "stateNode": true,          // SysML v1 & Mermaid
  "compositeState": false,
  "parent": "engine-states"
}
```

#### Pattern 4: Composition Relationship
```json
{
  "id": "edge-vehicle-engine",
  "sourceId": "vehicle",
  "targetId": "engine",
  "label": "contains",
  "partOf": true,             // SysML v2
  "composedOf": true,
  "composition": true,        // SysML v1 & Mermaid
  "solidArrow": true,
  "multiplicity": "1",
  "isDirected": true
}
```

#### Pattern 5: Requirement Satisfaction
```json
{
  "id": "edge-engine-req",
  "sourceId": "engine",
  "targetId": "req-001",
  "label": "satisfies",
  "satisfy": true,            // SysML v2 & v1
  "dottedArrow": true,
  "relationshipType": "satisfy",
  "stereotype": ["trace"]
}
```

### 5.3 Filtering & View Generation

**Simplified Bi-directional View:**
```javascript
// Filter: Show all nodes and edges without direction
nodes: all nodes
edges: filter(edges, e => !e.isDirected || e.bidirectional)
       .map(e => ({...e, bidirectional: true}))
```

**SysML v2 Block Definition Diagram:**
```javascript
// Filter: Show only structural definitions with composition
nodes: filter(nodes, n => n.partDef || n.attributeDef || n.portDef)
edges: filter(edges, e => e.composedOf || e.specializes)
```

**SysML v1 Internal Block Diagram:**
```javascript
// Filter: Show parts and connections for a specific parent
nodes: filter(nodes, n => n.parent === selectedBlockId && n.partProperty)
edges: filter(edges, e => e.connect || e.flow)
```

**Mermaid Flowchart:**
```javascript
// Filter: Show all nodes as flowchart shapes
nodes: all nodes with flowchartNode tag
edges: edges mapped to Mermaid syntax (-->, -.-, ==>, etc.)
```

**Requirements Traceability:**
```javascript
// Filter: Show requirements and their relationships
nodes: filter(nodes, n => n.requirement || n.requirementV1)
edges: filter(edges, e => e.satisfy || e.derive || e.verify || e.refine)
```

### 5.4 Depth-Limited View (Root Node Selection)

**Example: Car Model with Engine Focus**
```javascript
// Root = "car", Depth = 1
// Shows: car → [engine, wheels, seats]
// Hides: engine → [pistons, crankshaft, spark_plugs]

function getSubgraph(rootId, maxDepth) {
  let visibleNodes = new Set([rootId]);
  let currentLevel = [rootId];
  
  for (let depth = 0; depth < maxDepth; depth++) {
    let nextLevel = [];
    currentLevel.forEach(nodeId => {
      let children = nodes.filter(n => n.parent === nodeId);
      children.forEach(child => {
        visibleNodes.add(child.id);
        nextLevel.push(child.id);
      });
    });
    currentLevel = nextLevel;
  }
  
  let subgraphNodes = nodes.filter(n => visibleNodes.has(n.id));
  let subgraphEdges = edges.filter(e => 
    visibleNodes.has(e.sourceId) && visibleNodes.has(e.targetId)
  );
  
  return {nodes: subgraphNodes, edges: subgraphEdges};
}
```

---

## 6. Mermaid Rendering Examples

### 6.1 Flowchart from Schema

**Schema Data:**
```json
{
  "nodes": [
    {"id": "A", "label": "Start", "flowchartNode": true, "stadiumShape": true},
    {"id": "B", "label": "Process", "flowchartNode": true, "rectangleShape": true},
    {"id": "C", "label": "Decision", "flowchartNode": true, "diamondShape": true},
    {"id": "D", "label": "End", "flowchartNode": true, "stadiumShape": true}
  ],
  "edges": [
    {"sourceId": "A", "targetId": "B", "solidArrow": true},
    {"sourceId": "B", "targetId": "C", "solidArrow": true},
    {"sourceId": "C", "targetId": "D", "label": "Yes", "solidArrow": true},
    {"sourceId": "C", "targetId": "B", "label": "No", "dottedArrow": true}
  ]
}
```

**Generated Mermaid:**
```mermaid
flowchart TD
    A([Start])
    B[Process]
    C{Decision}
    D([End])
    A --> B
    B --> C
    C -->|Yes| D
    C -.->|No| B
```

### 6.2 Class Diagram from Schema

**Schema Data:**
```json
{
  "nodes": [
    {"id": "Vehicle", "label": "Vehicle", "class": true, "classAbstract": true},
    {"id": "Car", "label": "Car", "class": true},
    {"id": "Engine", "label": "Engine", "class": true}
  ],
  "edges": [
    {"sourceId": "Car", "targetId": "Vehicle", "inheritance": true},
    {"sourceId": "Car", "targetId": "Engine", "composition": true}
  ]
}
```

**Generated Mermaid:**
```mermaid
classDiagram
    class Vehicle {
        <<abstract>>
    }
    class Car
    class Engine
    
    Vehicle <|-- Car
    Car *-- Engine
```

### 6.3 State Diagram from Schema

**Schema Data:**
```json
{
  "nodes": [
    {"id": "Idle", "label": "Idle", "stateNode": true},
    {"id": "Running", "label": "Running", "stateNode": true},
    {"id": "Stopped", "label": "Stopped", "stateNode": true}
  ],
  "edges": [
    {"sourceId": "Idle", "targetId": "Running", "transition": true, "label": "start"},
    {"sourceId": "Running", "targetId": "Stopped", "transition": true, "label": "stop"},
    {"sourceId": "Stopped", "targetId": "Idle", "transition": true, "label": "reset"}
  ]
}
```

**Generated Mermaid:**
```mermaid
stateDiagram-v2
    Idle --> Running : start
    Running --> Stopped : stop
    Stopped --> Idle : reset
```

---

## 7. Implementation Notes

### 7.1 Parser Priorities for Web Tool

1. **Load Schema Data:** Parse JSON/YAML into node/edge arrays
2. **Apply Filters:** Based on user selections (diagram type, tags, depth)
3. **Resolve Hierarchy:** Build parent-child relationships
4. **Map to Mermaid:** Convert filtered graph to Mermaid syntax
5. **Render:** Pass to Mermaid.js library

### 7.2 Validation Recommendations

- Ensure `sourceId` and `targetId` reference valid node `id` values
- Check for circular parent-child relationships
- Validate multiplicity syntax (e.g., `1`, `0..1`, `1..*`, `*`)
- Confirm color values are valid (hex, RGB, named colors)

### 7.3 Extensibility

The schema supports `additionalProperties: true`, allowing:
- Custom domain-specific tags
- Tool-specific metadata
- Future SysML v2.x extensions
- User-defined attributes

**Example Custom Extension:**
```json
{
  "id": "custom-node",
  "label": "Custom Component",
  "part": true,
  "customDomain_criticality": "high",
  "customDomain_verified": true,
  "customDomain_testId": "TEST-001"
}
```

---

## 8. Quick Reference Tables

### 8.1 SysML v2 → SysML v1 → Mermaid Mapping

| **SysML v2** | **SysML v1** | **Mermaid Type** | **Use Case** |
|--------------|--------------|------------------|--------------|
| `part` / `partDef` | `block` | `flowchart` / `class` | Structural components |
| `attribute` | `valueType` | `class` attribute | Properties |
| `action` / `actionDef` | `activity` / `activityAction` | `flowchart` node | Behaviors |
| `state` / `stateDef` | `stateNode` | `stateDiagram` | State machines |
| `requirement` | `requirementV1` | `flowchart` (stadium) | Requirements |
| `port` | `port` / `proxyPort` | `flowchart` node | Interaction points |
| `connection` | `connector` | `flowchart` edge | Connections |
| `flow` | `objectFlow` | `flowchart` edge | Flows |
| `satisfy` | `satisfy` | dotted arrow | Requirement links |

### 8.2 Edge Relationship Quick Guide

| **Relationship** | **Symbol (Mermaid)** | **SysML v2 Tag** | **SysML v1 Tag** |
|------------------|----------------------|------------------|------------------|
| Composition | `*--` | `composedOf` | `composition` |
| Aggregation | `o--` | N/A | `aggregation` |
| Association | `--` | `references` | `association` |
| Inheritance | `<\|--` | `specializes` | `generalization` |
| Dependency | `<..` | N/A | `dependency` |
| Satisfies | `-.->` | `satisfy` | `satisfy` |
| Flow | `-->` | `flow` | `objectFlow` |
| Control | `-->` | `succession` | `controlFlow` |

---

## 9. Version History & Future Extensions

### 9.1 Current Version (1.0)
- Complete SysML v1 diagram coverage (9 diagrams)
- Complete SysML v2 keyword catalog (KerML + SysML)
- Complete Mermaid.js diagram type support (17+ types)
- SchrÃ¶dinger multi-type node/edge support
- JSON Schema validation structures

### 9.2 Future Considerations
- **SysML v2.1+:** Add new keywords as spec evolves
- **Mermaid Updates:** Track new diagram types (architecture, kanban, etc.)
- **Stereotypes Library:** Predefined stereotype catalogs for common domains
- **Validation Rules:** Constraint definitions for type-specific validations
- **Import/Export:** Mappings to XMI, JSON-LD, GraphML
- **Rendering Hints:** Layout algorithms, styling themes

---

## 10. Conclusion

This schema provides a **universal, flattened representation** of SysML v1, SysML v2, and Mermaid.js modeling constructs as tagged graph nodes and edges. It enables:

✅ **Multi-paradigm modeling** - Same data, multiple views  
✅ **Flexible rendering** - Filter by tags to generate specific diagrams  
✅ **Tool interoperability** - Standard JSON/YAML interchange format
✅ **Incremental adoption** - Start simple, add complexity as needed
✅ **Future-proof** - Extensible for new modeling languages

The schema serves as the **foundation** for building web-based modeling tools that can parse, filter, transform, and render complex system models using Mermaid.js as the visualization engine.

---

**END OF SCHEMA SPECIFICATION**
