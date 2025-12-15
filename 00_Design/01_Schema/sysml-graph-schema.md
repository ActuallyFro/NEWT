# SysML Universal Graph Schema


## 2. Edge Schema

### 2.1 Core Edge Properties

```yaml
id: string                   # Unique edge identifier
sourceId: string             # Source node ID
targetId: string             # Target node ID
label: string                # Edge label (optional)
description: string          # Optional detailed description
```

### 2.2 SysML v2 Edge Tags

#### Connection Types
```yaml
connect: boolean             # Generic connection
flow: boolean                # Flow connection
succession: boolean          # Succession (ordering)
allocation: boolean          # Allocation relationship
```

#### Structural Relationships
```yaml
partOf: boolean              # Part-whole relationship
composedOf: boolean          # Composition
references: boolean          # Reference relationship
specializes: boolean         # Specialization (inheritance)
redefines: boolean           # Redefinition
subsets: boolean             # Subsetting
```

#### Requirement Relationships
```yaml
satisfy: boolean             # Satisfies requirement
assume: boolean              # Assumption
require: boolean             # Requires
```

#### Behavioral Relationships
```yaml
performs: boolean            # Performs action
triggers: boolean            # Triggers event/transition
invokes: boolean             # Invokes behavior
```

#### View Relationships
```yaml
exposes: boolean             # Exposes via view
concerns: boolean            # Concerns stakeholder
```

### 2.3 SysML v1 Edge Tags

#### Structural Relationships (v1)
```yaml
composition: boolean         # Composition (filled diamond)
aggregation: boolean         # Aggregation (hollow diamond)
association: boolean         # Association
generalization: boolean      # Generalization/inheritance
dependency: boolean          # Dependency
```

#### Requirement Relationships (v1)
```yaml
derive: boolean              # Derive
satisfy: boolean             # Satisfy
verify: boolean              # Verify
refine: boolean              # Refine
trace: boolean               # Trace
copy: boolean                # Copy
```

#### Behavioral Flow
```yaml
controlFlow: boolean         # Control flow (activity)
objectFlow: boolean          # Object flow (activity)
```

#### Interaction
```yaml
message: boolean             # Message (sequence diagram)
synchronousMessage: boolean  # Synchronous call
asynchronousMessage: boolean # Asynchronous call
returnMessage: boolean       # Return message
createMessage: boolean       # Create message
destroyMessage: boolean      # Destroy message
```

#### State Machine
```yaml
transition: boolean          # State transition
```

#### Use Case
```yaml
include: boolean             # Include relationship
extend: boolean              # Extend relationship
```

#### Parametric
```yaml
bindingConnector: boolean    # Binding connector
```

#### Allocation
```yaml
allocate: boolean            # Allocate relationship
```

### 2.4 Mermaid.js Edge Tags

#### Flowchart Edge Types
```yaml
solidArrow: boolean          # Solid line with arrow -->
dottedArrow: boolean         # Dotted line with arrow -.->
thickArrow: boolean          # Thick line with arrow ==>
solidLine: boolean           # Solid line without arrow ---
dottedLine: boolean          # Dotted line without arrow -.-
openArrow: boolean           # Open arrow --o
crossArrow: boolean          # Cross arrow --x
bidirectional: boolean       # Bidirectional <-->
```

#### Class Diagram Relationships
```yaml
inheritance: boolean         # Inheritance <|--
composition: boolean         # Composition *--
aggregation: boolean         # Aggregation o--
association: boolean         # Association --
dependency: boolean          # Dependency <..
realization: boolean         # Realization <|..
link: boolean                # Link --
```

#### State Diagram Transitions
```yaml
stateTransition: boolean     # State transition -->
```

#### ER Diagram Relationships
```yaml
oneToOne: boolean            # One to one ||--||
oneToMany: boolean           # One to many ||--o{
manyToMany: boolean          # Many to many }o--o{
zeroOrOne: boolean           # Zero or one ||--o|
zeroOrMany: boolean          # Zero or many ||--o{
```

#### Sequence Diagram Messages
```yaml
syncCall: boolean            # Synchronous call ->>
asyncCall: boolean           # Asynchronous call --)
reply: boolean               # Reply message -->>
activation: boolean          # Activation/deactivation
```

#### Gantt Dependencies
```yaml
after: boolean               # Starts after another task
```

### 2.5 Universal Edge Attributes

```yaml
# Visual Properties
lineStyle: string            # solid, dotted, dashed, thick
lineColor: string            # Line color
lineWidth: number            # Line width
arrowType: string            # arrow, open, cross, diamond, none
arrowSize: number            # Arrow size

# Semantic Properties
relationshipType: string     # Relationship type name
stereotype: string[]         # Stereotypes
multiplicity: string         # Cardinality (e.g., "1..*", "0..1")
role: string                 # Role name
tags: string[]               # Custom tags
documentation: string        # Documentation

# Directional Properties
isDirected: boolean          # True if directional, false if bidirectional
sourceMultiplicity: string   # Source end multiplicity
targetMultiplicity: string   # Target end multiplicity
sourceRole: string           # Source role name
targetRole: string           # Target role name

# Behavioral Properties
guard: string                # Guard condition (for transitions)
weight: number               # Weight/priority
probability: number          # Probability (0-1)

# Constraints
constraints: string[]        # Constraint expressions
```

### 2.6 Example Edge Instance

```json
{
  "id": "edge-engine-vehicle",
  "sourceId": "engine-001",
  "targetId": "vehicle-001",
  "label": "powers",
  
  // SysML v2 tags
  "partOf": true,
  "flow": true,
  
  // SysML v1 tags
  "composition": true,
  
  // Mermaid tags
  "solidArrow": true,
  "inheritance": false,
  
  // Attributes
  "lineStyle": "solid",
  "multiplicity": "1",
  "relationshipType": "composition",
  "stereotype": ["mechanical-link"],
  "lineColor": "#333333"
}
```

## 4. JSON Schema Appendix

### 4.1 Formal Node Schema (JSON Schema Draft-07)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "SysML Universal Node",
  "type": "object",
  "required": ["id", "label"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique node identifier"
    },
    "label": {
      "type": "string",
      "description": "Human-readable label"
    },
    "description": {
      "type": "string"
    },
    
    "_comment_sysmlv2_structural": "SysML v2 Structural Tags",
    "isDefinition": {"type": "boolean"},
    "isUsage": {"type": "boolean"},
    "part": {"type": "boolean"},
    "partDef": {"type": "boolean"},
    "attribute": {"type": "boolean"},
    "attributeDef": {"type": "boolean"},
    "item": {"type": "boolean"},
    "itemDef": {"type": "boolean"},
    "port": {"type": "boolean"},
    "portDef": {"type": "boolean"},
    "occurrence": {"type": "boolean"},
    "occurrenceDef": {"type": "boolean"},
    
    "_comment_sysmlv2_behavioral": "SysML v2 Behavioral Tags",
    "action": {"type": "boolean"},
    "actionDef": {"type": "boolean"},
    "state": {"type": "boolean"},
    "stateDef": {"type": "boolean"},
    "perform": {"type": "boolean"},
    "calc": {"type": "boolean"},
    "calcDef": {"type": "boolean"},
    
    "_comment_sysmlv2_requirements": "SysML v2 Requirements Tags",
    "requirement": {"type": "boolean"},
    "requirementDef": {"type": "boolean"},
    "constraint": {"type": "boolean"},
    "constraintDef": {"type": "boolean"},
    "assume": {"type": "boolean"},
    "require": {"type": "boolean"},
    
    "_comment_sysmlv2_connections": "SysML v2 Connection Tags",
    "connection": {"type": "boolean"},
    "connectionDef": {"type": "boolean"},
    "interface": {"type": "boolean"},
    "interfaceDef": {"type": "boolean"},
    "binding": {"type": "boolean"},
    "flow": {"type": "boolean"},
    
    "_comment_sysmlv2_views": "SysML v2 View Tags",
    "view": {"type": "boolean"},
    "viewDef": {"type": "boolean"},
    "viewpoint": {"type": "boolean"},
    "package": {"type": "boolean"},
    "useCase": {"type": "boolean"},
    "useCaseDef": {"type": "boolean"},
    
    "_comment_sysmlv2_modifiers": "SysML v2 Modifiers",
    "abstract": {"type": "boolean"},
    "variation": {"type": "boolean"},
    "readonly": {"type": "boolean"},
    "ref": {"type": "boolean"},
    "individual": {"type": "boolean"},
    "in": {"type": "boolean"},
    "out": {"type": "boolean"},
    "inout": {"type": "boolean"},
    
    "_comment_sysmlv1_structure": "SysML v1 Structure Tags",
    "block": {"type": "boolean"},
    "valueType": {"type": "boolean"},
    "constraintBlock": {"type": "boolean"},
    "associationBlock": {"type": "boolean"},
    "partProperty": {"type": "boolean"},
    "referenceProperty": {"type": "boolean"},
    "proxyPort": {"type": "boolean"},
    "flowSpecification": {"type": "boolean"},
    
    "_comment_sysmlv1_behavior": "SysML v1 Behavior Tags",
    "activity": {"type": "boolean"},
    "activityAction": {"type": "boolean"},
    "controlFlow": {"type": "boolean"},
    "objectFlow": {"type": "boolean"},
    "decisionNode": {"type": "boolean"},
    "forkNode": {"type": "boolean"},
    "joinNode": {"type": "boolean"},
    "swimlane": {"type": "boolean"},
    
    "_comment_sysmlv1_interaction": "SysML v1 Interaction Tags",
    "lifeline": {"type": "boolean"},
    "message": {"type": "boolean"},
    "interaction": {"type": "boolean"},
    "executionSpecification": {"type": "boolean"},
    
    "_comment_sysmlv1_statemachine": "SysML v1 State Machine Tags",
    "stateMachine": {"type": "boolean"},
    "stateNode": {"type": "boolean"},
    "transition": {"type": "boolean"},
    "event": {"type": "boolean"},
    "guard": {"type": "boolean"},
    "entryAction": {"type": "boolean"},
    "exitAction": {"type": "boolean"},
    
    "_comment_sysmlv1_requirements": "SysML v1 Requirements Tags",
    "requirementV1": {"type": "boolean"},
    "derive": {"type": "boolean"},
    "verify": {"type": "boolean"},
    "refine": {"type": "boolean"},
    "trace": {"type": "boolean"},
    "copy": {"type": "boolean"},
    
    "_comment_sysmlv1_usecase": "SysML v1 Use Case Tags",
    "useCaseV1": {"type": "boolean"},
    "actor": {"type": "boolean"},
    "include": {"type": "boolean"},
    "extend": {"type": "boolean"},
    
    "_comment_sysmlv1_parametric": "SysML v1 Parametric Tags",
    "constraintProperty": {"type": "boolean"},
    "bindingConnector": {"type": "boolean"},
    
    "_comment_mermaid_flowchart": "Mermaid Flowchart Shape Tags",
    "flowchartNode": {"type": "boolean"},
    "rectangleShape": {"type": "boolean"},
    "roundedShape": {"type": "boolean"},
    "stadiumShape": {"type": "boolean"},
    "subroutineShape": {"type": "boolean"},
    "databaseShape": {"type": "boolean"},
    "circleShape": {"type": "boolean"},
    "diamondShape": {"type": "boolean"},
    "hexagonShape": {"type": "boolean"},
    "parallelogramShape": {"type": "boolean"},
    "trapezoidShape": {"type": "boolean"},
    
    "_comment_mermaid_class": "Mermaid Class Diagram Tags",
    "class": {"type": "boolean"},
    "classInterface": {"type": "boolean"},
    "classAttribute": {"type": "boolean"},
    "classMethod": {"type": "boolean"},
    "classAbstract": {"type": "boolean"},
    "inheritance": {"type": "boolean"},
    "composition": {"type": "boolean"},
    "aggregation": {"type": "boolean"},
    
    "_comment_mermaid_state": "Mermaid State Diagram Tags",
    "compositeState": {"type": "boolean"},
    "choiceState": {"type": "boolean"},
    "forkState": {"type": "boolean"},
    "joinState": {"type": "boolean"},
    "historyState": {"type": "boolean"},
    
    "_comment_mermaid_er": "Mermaid ER Diagram Tags",
    "entity": {"type": "boolean"},
    "entityAttribute": {"type": "boolean"},
    
    "_comment_mermaid_sequence": "Mermaid Sequence Diagram Tags",
    "participant": {"type": "boolean"},
    "actorSequence": {"type": "boolean"},
    "boundary": {"type": "boolean"},
    "control": {"type": "boolean"},
    "database": {"type": "boolean"},
    "collections": {"type": "boolean"},
    "queue": {"type": "boolean"},
    
    "_comment_mermaid_gantt": "Mermaid Gantt Chart Tags",
    "ganttTask": {"type": "boolean"},
    "ganttSection": {"type": "boolean"},
    "ganttMilestone": {"type": "boolean"},
    "ganttActive": {"type": "boolean"},
    "ganttDone": {"type": "boolean"},
    "ganttCrit": {"type": "boolean"},
    
    "_comment_mermaid_journey": "Mermaid Journey Diagram Tags",
    "journeyActor": {"type": "boolean"},
    "journeyTask": {"type": "boolean"},
    "journeySection": {"type": "boolean"},
    
    "_comment_mermaid_specialized": "Mermaid Specialized Diagram Tags",
    "pieSegment": {"type": "boolean"},
    "timelineEvent": {"type": "boolean"},
    "timelinePeriod": {"type": "boolean"},
    "gitCommit": {"type": "boolean"},
    "gitBranch": {"type": "boolean"},
    "mindmapNode": {"type": "boolean"},
    "quadrantPoint": {"type": "boolean"},
    "sankeyNode": {"type": "boolean"},
    "c4System": {"type": "boolean"},
    "c4Person": {"type": "boolean"},
    "c4Container": {"type": "boolean"},
    
    "_comment_universal_attributes": "Universal Attributes",
    "color": {"type": "string"},
    "strokeColor": {"type": "string"},
    "fillColor": {"type": "string"},
    "strokeWidth": {"type": "number"},
    "shape": {"type": "string"},
    "icon": {"type": "string"},
    "fontSize": {"type": "number"},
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
// Shows: car â†’ [engine, wheels, seats]
// Hides: engine â†’ [pistons, crankshaft, spark_plugs]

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
        <>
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

### 8.1 SysML v2 â†’ SysML v1 â†’ Mermaid Mapping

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