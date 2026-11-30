## About the Project

<p align="center">

<a href="https://github.com/ISBANDURAHUMAN-R/CODSOFT_taskno_LANDPAGE/actions/workflows/ci.yml"><img src="https://github.com/ISBANDURAHUMAN-R/CODSOFT_taskno_LANDPAGE/actions/workflows/ci.yml/badge.svg" alt="CI"></a>   <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">   <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">   <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">

✴︎ About

*Provide a concise project description.*

▣ Project Structure

```text
*No explicit structure section.*
```

❖ Key Features

*List features here.*

➵ Quick Start

*Fast start instructions.*

⬢ Technologies Used

*List tech.*

➴ System Architecture

```mermaid
graph TD
    subgraph DOMStructure["HTML5 DOM"]
        Head["Document\nHead<br/>Me\nta &\nViewport"]
        Body["Document Body Root"]
        Body --> Nav["Navigation\nBar<br/>&\nBrand"]
        Body --> Hero["Hero\nSection<br/>Con\ntainer"]
        Hero --> Content["Headline &<br/>Copy"]
        Hero --> CTA["Call-to-Action<br/>Bu\n\nttons"]
        Hero --> Visual["Hero\nVisual<br/>(moo\nn.jpg)"]
    end

    subgraph StylingPipeline["CSS3 Layout"]
        Reset["CSS\nGlobal\nReset<br/>&\nT\nypography"] --> FlexBox["CSS\nFlexbox<br/>Alig\nnment"]
        FlexBox --> MediaQueries["Responsive\nRules<br/\n>Desktop /\nMobile"]
        MediaQueries --> VisualStyles["Contrast\n&<br/>Trans\nitions"]
    end

    subgraph ClientExecution["Browser Runtime"]
        DOMStructure --> RenderTree["Render\nTree<br/>Cons\ntruction"]
        StylingPipeline --> RenderTree
        RenderTree --> LayoutPass["Layout\n&\nPaint<br/>Engine"]
        LayoutPass --> Viewport["Responsive<br/>Displa\n\ny"]
    end
```

```mermaid
flowchart TD
    Load["Load\nindex.html<br/>\nin\nBrowser"] --> ParseHTML["Parse\nSemantic<br/>H\nTML5\nStructure"]
    ParseHTML --> LoadCSS["Apply\nstylemoon.css<\nbr/>&\nFlexbox Rules"]
    LoadCSS --> LoadMedia["Load\nmoon.jpg<br/>He\nro\nAsset"]
    LoadMedia --> Paint["Compute\nBreakpoints<\nbr/>&\nPaint Viewport"]
```

```mermaid
graph TD
    subgraph DOMStructure["HTML5 DOM"]
        Head["Document\nHead<br/>Meta &\nViewport"]
        Body["Document Body Root"]
        Body --> Nav["Navigation Bar<br/>&\nBrand"]
        Body --> Hero["Hero\nSection<br/>Container"]
        Hero --> Content["Headline &<br/>Copy"]
        Hero --> CTA["Call-to-Action<br/>Bu\nttons"]
        Hero --> Visual["Hero\nVisual<br/>(moon.jpg)"]
    end

    subgraph StylingPipeline["CSS3 Layout"]
        Reset["CSS Global\nReset<br/>&\nTypography"] --> FlexBox["CSS\nFlexbox<br/>Alignment"]
        FlexBox --> MediaQueries["Responsive\nRules<br/>Desktop /\nMobile"]
        MediaQueries --> VisualStyles["Contrast\n&<br/>Transitions"]
    end

    subgraph ClientExecution["Browser Runtime"]
        DOMStructure --> RenderTree["Render\nTree<br/>Construction"]
        StylingPipeline --> RenderTree
        RenderTree --> LayoutPass["Layout &\nPaint<br/>Engine"]
        LayoutPass --> Viewport["Responsive<br/>Displa\ny"]
    end
```

```mermaid
flowchart TD
    Load["Load\nindex.html<br/>in\nBrowser"] --> ParseHTML["Parse\nSemantic<br/>HTML5\nStructure"]
    ParseHTML --> LoadCSS["Apply\nstylemoon.css<br/>&\nFlexbox Rules"]
    LoadCSS --> LoadMedia["Load\nmoon.jpg<br/>Hero\nAsset"]
    LoadMedia --> Paint["Compute\nBreakpoints<br/>&\nPaint Viewport"]
```

⟡ Requirements

*Specify requirements.*

▲ Installation

*Installation steps.*

※ Developer

**Isbandu Rahuman R.**

## About The Project

Moon Landing Page is a responsive promotional webpage developed using HTML and CSS as part of the CodSoft Web Development Internship. The project demonstrates core front-end styling principles including CSS Flexbox layouts, typography hierarchy, and asset composition.

## System Architecture

```mermaid
graph TD
    subgraph DOMStructure["HTML5 DOM"]
        Head["Document Head<br/>Meta & Viewport"]
        Body["Document Body Root"]
        Body --> Nav["Navigation Bar<br/>& Brand"]
        Body --> Hero["Hero Section<br/>Container"]
        Hero --> Content["Headline &<br/>Copy"]
        Hero --> CTA["Call-to-Action<br/>Buttons"]
        Hero --> Visual["Hero Visual<br/>(moon.jpg)"]
    end

    subgraph StylingPipeline["CSS3 Layout"]
        Reset["CSS Global Reset<br/>& Typography"] --> FlexBox["CSS Flexbox<br/>Alignment"]
        FlexBox --> MediaQueries["Responsive Rules<br/>Desktop / Mobile"]
        MediaQueries --> VisualStyles["Contrast &<br/>Transitions"]
    end

    subgraph ClientExecution["Browser Runtime"]
        DOMStructure --> RenderTree["Render Tree<br/>Construction"]
        StylingPipeline --> RenderTree
        RenderTree --> LayoutPass["Layout & Paint<br/>Engine"]
        LayoutPass --> Viewport["Responsive<br/>Display"]
    end
```

## Workflow / Execution Flow

```mermaid
flowchart TD
    Load["Load index.html<br/>in Browser"] --> ParseHTML["Parse Semantic<br/>HTML5 Structure"]
    ParseHTML --> LoadCSS["Apply stylemoon.css<br/>& Flexbox Rules"]
    LoadCSS --> LoadMedia["Load moon.jpg<br/>Hero Asset"]
    LoadMedia --> Paint["Compute Breakpoints<br/>& Paint Viewport"]
```

## Usage

Open `http://localhost:8000` in your web browser and resize the viewport to inspect the responsive hero layout and navigation styling.

## Testing

No automated test suite is configured in this repository; layout and responsiveness are verified manually in the browser and via `.github/workflows/ci.yml`.

## Future Improvements

- Add subtle CSS keyframe animations and scroll-reveal transitions.
- Optimize `moon.jpg` with modern WebP/AVIF formats and lazy loading.
- Add interactive modal or newsletter subscription feedback.

## Contribution

Contributions are welcome. Fork the repository, create a feature branch, and open a pull request with your improvements.

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

## Developer / Credits

Developer: Isbandu Rahuman R.  
GitHub: [https://github.com/ISBANDURAHUMAN-R](https://github.com/ISBANDURAHUMAN-R)

