I am working enterprise architecture.  I need a SIMPLE webtool that leverages a mix of "easy to use" with "export to SysML v2 Textual Notation."

## User Story
Any user should be able to add nodes and links (i.e., edges) through this webtool with minimal training (i.e., a pop-up help modal), which will live render to the screen with Mermaid js. The "null case" is a simple graph (i.e., vertexes and edges) that renders links (i.e., Unidirectional connections). Upon further specification (e.g., tagging, type-selection, etc. for both edges and nodes) users will expand the possible "views" of the data. User inputs of a right-click menu that will (1) add a node (when clicked on empty space; specification of text, node color), (2) Node Settings (when clicked on a node) (i) top action is a "link to" section that adding links between nodes, and (ii) meta-data-specifiers (i.e., that allow users to "check box" deeper UAF/SysML Features -- or tagging), or (3) Edge Settings (i.e., allows other meta-data-specifiers like directionality, and UAF/SysML edge-based settings -- or tagging).

### Implementation

* The webtool will leverage Mermaid js to render the diagrams.
* The data is stored in-memory as json objects (i.e., nodes and edges with meta-data)
* Local storage (i.e., browser local storage) to save the data between sessions.
* Import/Export .json files for sharing diagrams between users.
* Export to SysML v2 Textual Notation (i.e., a button that converts the in-memory graph to SysML v2 Textual Notation) -- with "drop down" options for different SysML v2 constructs (which will be added over time -- but have default "overlays").
* Simple Edit Tab -- which implements the User Story
* Views Tab -- which allows users to select different "views" of the data (i.e., filtering nodes and edges based on meta-data tags -- aligned to preconfigured views in DoDAF/UAF/Mission Engineering/etc. -- which can have "filters" for which nodes to render).

## Data and Architecture Guidance

* Follow the NEWT requirements & specification document at `./00_Design/04_Design-Docs/NEWT-Design.md` as the architectural baseline for the SPA, data model, and sprint cadence.
* The JSON graph model should match the schema described in the same document: `nodes[]`, `edges[]`, and a `metadata`/`settings` object that tracks timestamps, versions, default types, and viewpoint filters.
* Nodes and edges inherit the universal schema defined in `./00_Design/01_Schema/Schema_v1.md` and `./00_Design/01_Schema/sysml-graph-schema.md`, so include display, semantic, structural, and behavioral attributes (e.g., tags, stereotypes, color, lineStyle, multiplicity, etc.).
* Viewing filters should be configured per the schema's approach so that the Views tab can enable DoDAF/UAF/Mission Engineering viewpoints by filtering based on tags/stereotypes.
* The default canvas interactions (right-click context menus for nodes/edges/empty canvas, modal property editors, keyboard navigation, persistence to `localStorage.newt_graph_data`, import/export buttons) should mirror the Sprint 1 acceptance criteria from the design document.

## Starting Point
* An example Mermaid js renderer that can be used as a starting point to render the graphs (i.e., `./00_Design/02_MMD-Renderer/Example.html`)
* Consider comparison of SysML v2 Features and Graph Schema (i.e., `./00_Design/01_Schema/sysml-graph-schema.md`)
* Understand and know the key/desired Schema (i.e., `./00_Design/01_Schema/Schema_v1.md`)

### Key Sprint milestones
* The simple graph "Simple Edit Tab"
* JSON import/export (to swap browsers/systems/other Web Tool)
* The "Views Tabs" will enable filtering/down-selection of the stored graph data
* SysML v2 Textual Notation export will be the focus of a much later sprint

## Output:
* Give me the .html, .js, and .css files (i.e., placed in ./, ./scripts as appropriate)

## Desirements
* I want Mission Engineering (ME) -- IAW DoD/DoW references (About ME [0], Mission Engineering Guide [1], ME Style Guide [2], DoDI 5000.88 - ENGINEERING OF DEFENSE SYSTEMS [3], and DoDI 5000.97 - DIGITAL ENGINEERING [4])
* This Means the Drawings will leverage DoDAF viewpoints and views -- But these TRANSLATE to UAF viewpoints and views.
* 

[0] https://ac.cto.mil/mission-engineering/
[1] https://ac.cto.mil/wp-content/uploads/2023/11/MEG_2_Oct2023.pdf
[2] https://ac.cto.mil/wp-content/uploads/2025/01/U-Mission-Architecture-Style-Guide-Final_07Jan2025.pdf
[3] https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500088p.PDF
[4] https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500097p.PDF
