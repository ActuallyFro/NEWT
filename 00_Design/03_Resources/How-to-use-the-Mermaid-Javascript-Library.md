# How to use the Mermaid Javascript Library

Source: https://www.freecodecamp.org/news/use-mermaid-javascript-library-to-create-flowcharts/

## Table of Contents
- [What is Mermaid?](#what-is-mermaid)
- [Getting Started with Mermaid](#getting-started-with-mermaid)
- [How to Start Your Flowchart in Mermaid](#how-to-start-your-flowchart-in-mermaid)
- [Nodes and Shapes in Mermaid](#nodes-and-shapes-in-mermaid)
- [How to Add Styling with Mermaid](#how-to-add-styling-with-mermaid)
- [Conclusion](#conclusion)

---

## What is Mermaid?

Mermaid is a JavaScript library that translates written declarations of entities and relationships into diagrams. It’s like coding a diagram. The instructions are also Markdown-compliant.

Mermaid is not the only tool of this kind. There are other ones, like PlantUML, that have been around longer. But scripting with Mermaid has a very gentle learning curve, and it distinguishes itself from similar tools in many ways:

- Mermaid is made for the web. Node-compatible diagrams show as modified SVGs with inserted “foreign objects.”
- Resulting charts are visually appealing due to advanced algorithms.
- Strong use of Markdown for labeling and JavaScript object-like formatting for shape declaration.
- Actively maintained, leveraging robust JS graphics libraries like d3.js, cytoscape.js, and dagre-d3.
- Script-based advantages: version control, reusability, and automation benefits over drag-and-drop tools.

**Challenges with Mermaid:**
- WYSIWYG results are hard to predict and customize.
- Limited shapes and relationships.
- Scripts can become messy and hard to debug for large diagrams.
- Syntax varies by diagram type.
- Post-processing SVGs requires compatible tools.

Mermaid allows about 21 types of diagrams. This tutorial focuses on **flowcharts**.

---

## Getting Started with Mermaid

Mermaid can be used in several ways:

- Install as a package/plugin and integrate using the API, CLI, or plugins.
- Render Mermaid syntax in HTML or Markdown files.

**Example using a CDN:**

```html
<html>
  <body>
    Here is one mermaid diagram:
    <pre class="mermaid">
        graph TD
        A[Client] --> B[Load Balancer]
        B --> C[Server1]
        B --> D[Server2]
    </pre>

    And here is another:
    <pre class="mermaid">
        graph TD
        A[Client] -->|tcp_123| B
        B(Load Balancer)
        B -->|tcp_456| C[Server1]
        B -->|tcp_456| D[Server2]
    </pre>

    <script type="module">
      import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
      mermaid.initialize({ startOnLoad: true });
    </script>
  </body>
</html>
````

* **CSS collision note:** Mermaid uses fixed classes/IDs for SVGs. Watch for conflicts.
* Online editors: [Mermaid Live](https://mermaid.live/) and Mermaid Chart for quick diagram creation.

---

## How to Start Your Flowchart in Mermaid

**Flowchart declaration:**

```mermaid
flowchart
```

**Top-down (default) vs left-right:**

```mermaid
flowchart TD
flowchart LR
```

**Comments in Mermaid:**

```mermaid
flowchart
%% This is a comment!!!
```

**Configuration:**

* Directives (deprecated)
* YAML frontmatter
* JavaScript or JSON configuration

**Example: Directive method:**

```mermaid
%%{init: { 'flowchart': {theme:"base", themeVariables:{primarycolor:"#00ff00"} } }%% 
flowchart
    Hello --> World
```

**Example: YAML frontmatter method:**

```yaml
---
title: Hello Title
config:
  theme: base
  themeVariables:
    primaryColor: "#00ff00"
---
flowchart
    Hello --> World
```

---

## Nodes and Shapes in Mermaid

### Creating a Node

```mermaid
flowchart
    A
```

**Node with meaningful ID:**

```mermaid
flowchart
    flowChartProcess
```

### Declaring Shapes

**Version 10 syntax:**

```mermaid
flowchart LR
    flowChartProcess01[Process shape, version 10 syntax declaration, simplest labelling]
    flowChartProcess02["Process shape, version 10 syntax declaration, double-quoted labelling"]
```

**Version 11 syntax:**

```mermaid
flowchart LR
    flowChartProcess03@{ shape: rect, label: "Process shape, version 11 syntax declaration, simplest labelling"}
```

**Single shape declaration per node:**

```mermaid
flowchart
    A --> B
    A --> C
    D --> A[one time is enough]
    F --> D
    %%F --> A(uncommenting this will change the shape and the label too)
```

### Typical Shapes

**Terminator (start/end) shapes:**

```mermaid
flowchart TD
    startv10((start v10))
    stopv10(((stop v10)))
    startv11A@{shape: circle, label: Start v11}
    startv11B@{shape: start, label: Start (small circle) v11}
    stopv11@{shape: dbl-circ, label: Stop v11}
    stopv11B@{ shape: framed-circle, label: Stop (small circle) v11 }
```

**Terminal (oval) shape:**

```mermaid
flowchart TD
    terminalv10([Terminal point v10])
    terminalv11@{ shape: stadium, label: "Terminal point v11" }
```

**Input/Output (parallelogram):**

```mermaid
flowchart TD
    inputoutputv10[/Input / Output v10/]
    inputoutputv11@{ shape: in-out, label: "Input / Output v11"}
```

**Process (rectangle):**

```mermaid
flowchart TD
    processv10[Process v10]
    processv11@{ shape: rect, label: Process v11 }
```

**Decision (diamond):**

```mermaid
flowchart TD
    decisionv10{Decision v10}
    decisionv11@{ shape: diam, label: Decision v11 }
```

### Markdown in labels

```mermaid
flowchart TD
    flowChartProcess["`**flowChart Process**:
                        - typical shape declaration 
                        - *Markdown-style* labelling`"]
```

---

## Edges (Links)

**Simple arrow:**

```mermaid
flowchart TD
    A --> B
```

**Different types of edges:**

```mermaid
flowchart TD
    %% dotted line, triangle marker
    A -.-> B
    %% thick line, triangle marker
    C ==> D
    %% solid cross-edged
    E --x F
    %% solid circle-edged
    G --o H
    %% combining circle marker with dotted line
    I -.-o J
    %% hidden
    K ~~~ L
```

**Bidirectional edge:**

```mermaid
flowchart TD
    A <--> B
```

**Chaining relationships:**

```mermaid
flowchart TD
    A --> B --> C
    D --> F & J --> K
```

**Labeling edges:**

```mermaid
flowchart TD
    A --"This is a label **between the link operator**"--> B
    A --> |"This is a label **between special characters**"| B
```

**Example combining shapes and edges:**

```mermaid
flowchart TD
    A["Process A"] --> |"Process A is followed by Process B"|B["Process B"]
    C["Process C"] -.-> |"Process C relates to Process B"| B
    D["Process D"] --> |"Process D is followed by Process C"| C
```

---

## Subgraphs

```mermaid
flowchart LR
  subgraph TOP
    direction TB
    subgraph B1
        direction RL
        i1 -->f1
    end
    subgraph B2
        direction BT
        i2 -->f2
    end
  end
  A --> TOP --> B
  B1 --> B2
```

**Direction inheritance example:**

```mermaid
 flowchart LR
    subgraph subgraph1
        direction TB
        top1[top] --> bottom1[bottom]
    end
    subgraph subgraph2
        direction TB
        top2[top] --> bottom2[bottom]
    end
    outside --> subgraph1
    outside ---> top2
```

---

## How to Add Styling with Mermaid

### Style nodes:

```mermaid
flowchart TD
    A([this should be black with white letters]) --> B([this should be grey with white letters])
    style A fill: black, color: white
    style B fill:grey, color:#fff
```

### Using classes:

```mermaid
flowchart TD
    A[label A, no class] --> B[label B, class bar]:::bar
    B --> C[label C, class foo]:::foo
    C --> D[label D, class bar]:::bar
    C --> E[label E, class foo]:::foo
    classDef foo fill:green, color:#fff
    classDef bar fill:orange, color:#666
```

### Styling subgraphs:

```mermaid
 flowchart LR
    subgraph subgraph1
        direction TB
        top1[top] --> bottom1[bottom]
    end
    subgraph subgraph2
        direction TB
        top2[top] --> bottom2[bottom]
    end
    outside:::asNode --> subgraph1:::asNode
    outside ---> top2

    style subgraph2 fill:orange
    classDef asNode fill:grey, color:orange
```

### Styling edges:

```mermaid
flowchart TD
    A --> B
    B --> C
    B --> D
    D --> E
    D --> F

    linkStyle default stroke:red
    linkStyle 0 stroke-width:4px,stroke:green
    linkStyle 3 stroke:blue
    linkStyle 4 stroke:blue
```

### Styling using directives or frontMatter:

```yaml
---
config:
  layout: elk
  look: handDrawn
  theme: dark
---
flowchart TB
  A[Start] --> B{Decision}
  B -->|Yes| C[Continue]
  B -->|No| D[Stop]
```

**Using directive:**

```mermaid
%%{init:{'theme': 'base', 'flowchart':{'nodeSpacing': 200}}}%%
graph LR
A --> B
B --> C
B --> D
D --> E
D --> F
```

---

## Interactivity

```mermaid
flowchart LR
    A-->B
    B-->C
    C-->D
    click A callback "Tooltip for a callback"
    click B "https://www.github.com" "This is a tooltip for a link"
    click C call callback() "Tooltip for a callback"
```

---

## Conclusion

Mermaid provides a quick and easy way to create flowcharts with:

* Node and shape declarations
* Edge relationships with labels
* Subgraphs
* Styling via `style`, `classDef`, directives, and frontMatter
* Interactivity with clicks and callbacks

For deeper exploration:

* [Mermaid documentation](https://mermaid.js.org/)
* Experiment with advanced diagram types, themes, and JavaScript API.

Happy diagramming!
