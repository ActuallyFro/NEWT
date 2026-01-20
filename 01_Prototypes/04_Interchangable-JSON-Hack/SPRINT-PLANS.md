# Sprint Plans: Alamo Array App (AAA) <=> NEWT Integration

## Sprint 0: Analysis & Schema Definition
**Goal**: Establish an interchangeable "Superset" JSON schema that supports both the Matrix/Bubble view (AAA) and the Node/Edge Graph view (NEWT).

### 0.1 Assessment of AAA Data (`Contracting-Data_Example-Dataset.json`)
*   **Structure**:
    *   `entries`: Core data nodes (Bubbles).
    *   `xAxis`/`yAxis` (Root objects): Define the coordinate space (Categories/Classification).
    *   `entries[i].xAxis`/`yAxis`: Position data (property tags).
*   **Gap Analysis**:
    *   AAA lacks explicit `edges` (connections between bubbles).
    *   AAA lacks `layout` information for a graph (x/y coordinates in a force-directed or hierarchical graph are different from Plot X/Y).
    *   AAA relies on implicit grouping.

### 0.2 The "Superset" Schema Strategy
We will extend the AAA JSON schema without breaking it.
*   **Preserved Keys**: `entries`, `xAxis`, `yAxis`, `globalTags`, `axisStyles`, `theme`.
*   **New Keys (NEWT specific)**:
    *   `edges`: Array of connection objects.
        *   Format: `{ "id": "uuid", "source": "id_A", "target": "id_B", "label": "string", "type": "string" }`
    *   `entries[i].newt`: (Optional) internal specific object for NEWT if needed (e.g., manual graph layout coordinates).
    *   `newtSettings`: Global settings for the graph view.

### 0.3 Q&A / Requirements Gathering
*   **Q:** How do we handle "Unplotted" nodes created in NEWT?
    *   **A:** New nodes created in NEWT will be added to `entries`. Their `xAxis` and `yAxis` fields will be initialized as empty arrays `[]`.
*   **Q:** How does NEWT edit AAA properties?
    *   **A:** NEWT's "Node Settings" modal will dynamically read the global `xAxis` and `yAxis` definitions to populate dropdowns/sem-selects, allowing users to "Plot" the node from within NEWT.
*   **Q:** Do implicit AAA relationships (Shared X/Y) become Graph Edges?
    *   **A:** **NO.** They remain properties. Converting them to explicit edges would create a dense "hairball". "Views" in Sprint 3 can visualize these implicit links if desired, but they are not stored as persistent edges.

## Sprint 1: Core Graph Edit & JSON Interop (COMPLETED)
**Goal**: A functional Graph Editor that loads/saves the Superset JSON.
1.  **JSON Loader**: (DONE)
    *   Parse `entries` -> Mermaid Nodes.
    *   Parse `edges` (if present) -> Mermaid Links.
    *   Cache `xAxis`/`yAxis` (Root) for the modification UI.
2.  **Graph Actions**: (DONE)
    *   Add Node -> Creates valid `entry` object.
    *   Add Edge -> Updates `edges` array.
    *   Edit Node -> Updates `entry` fields (including AAA tags).
3.  **JSON Export**: (DONE)
    *   Reconstruct the JSON structure combining the original AAA "Header" data with the modified `entries` and new `edges`.

## Sprint 2: UI Refinement & Property Mapping
*Note: Basic Dynamic Tagging was implemented in Sprint 1 to support the basic editing workflow.*
1.  **Dynamic Tagging UI** (Done in Sprint 1):
    *   Read `xAxis` keys (Categories) and values (Subcategories).
    *   Read `yAxis` values.
    *   Generate UI controls in "Node Settings" to toggle these values for the selected node.
2.  **Color Sync**:
    *   Ensure NEWT respects `axisStyles` or `globalTags` to color nodes if applicable (or allow override). Currently simple override implemented.

## Sprint 3: Views & Filtering (Future)
2.  **Color Sync**:
    *   Ensure NEWT respects `axisStyles` or `globalTags` to color nodes if applicable (or allow override).

## Sprint 3: Views & Filtering (Future)
*   Implement filters based on the AAA X/Y properties.