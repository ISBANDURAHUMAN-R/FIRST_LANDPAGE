<p align="center">
  <img src="assets/banner.png" alt="FIRST_LANDPAGE Banner" width="100%">
</p>

# ◈ Moon Landing Page

[![CI](https://github.com/ISBANDURAHUMAN-R/CODSOFT_taskno_LANDPAGE/actions/workflows/ci.yml/badge.svg)](https://github.com/ISBANDURAHUMAN-R/CODSOFT_taskno_LANDPAGE/actions/workflows/ci.yml)

## ◆ About the Project
Moon Landing Page is a responsive promotional webpage developed using HTML and CSS as part of the CodSoft Web Development Internship. The project demonstrates core front-end styling principles including CSS Flexbox layouts, typography hierarchy, and asset composition.

## ❖ Key Features
- Central hero section with heading typography, descriptive body text, and call-to-action buttons.
- Responsive layout adapting smoothly to desktop, tablet, and mobile viewport sizes.
- Clean lunar aesthetic featuring custom CSS styling and imagery.

## ◆ System Architecture
```mermaid
graph TD
    subgraph DOMStructure ["&nbsp; HTML5 Document Object Model &nbsp;"]
        Head["&nbsp; Document Head &nbsp;<br/>&nbsp; Meta &amp; Viewport &nbsp;"]
        Body["&nbsp; Document Body Root &nbsp;"]
        Body --> Nav["&nbsp; Navigation Bar &nbsp;<br/>&nbsp; &amp; Brand &nbsp;"]
        Body --> Hero["&nbsp; Hero Section &nbsp;<br/>&nbsp; Container &nbsp;"]
        Hero --> Content["&nbsp; Headline &amp; &nbsp;<br/>&nbsp; Copy &nbsp;"]
        Hero --> CTA["&nbsp; Call-to-Action &nbsp;<br/>&nbsp; Buttons &nbsp;"]
        Hero --> Visual["&nbsp; Hero Visual &nbsp;<br/>&nbsp; (moon.jpg) &nbsp;"]
    end

    subgraph StylingPipeline ["&nbsp; CSS3 Layout Engine &nbsp;"]
        Reset["&nbsp; CSS Global Reset &nbsp;<br/>&nbsp; &amp; Typography &nbsp;"] --> FlexBox["&nbsp; CSS Flexbox &nbsp;<br/>&nbsp; Alignment &nbsp;"]
        FlexBox --> MediaQueries["&nbsp; Responsive Breakpoints &nbsp;<br/>&nbsp; Desktop • Mobile &nbsp;"]
        MediaQueries --> VisualStyles["&nbsp; Contrast &amp; &nbsp;<br/>&nbsp; Transitions &nbsp;"]
    end

    subgraph ClientExecution ["&nbsp; Browser Runtime &nbsp;"]
        DOMStructure --> RenderTree["&nbsp; Render Tree &nbsp;<br/>&nbsp; Construction &nbsp;"]
        StylingPipeline --> RenderTree
        RenderTree --> LayoutPass["&nbsp; Layout &amp; Paint &nbsp;<br/>&nbsp; Engine &nbsp;"]
        LayoutPass --> Viewport["&nbsp; Responsive &nbsp;<br/>&nbsp; Display &nbsp;"]
    end
```

## ⬢ Technologies Used
- HTML5
- CSS3

## § Requirements
- Modern web browser

## ▲ Installation & Execution
```bash
# Open index.html directly or serve locally
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

## ※ Developer
Developer: ISBANDU RAHUMAN R  
GitHub: https://github.com/ISBANDURAHUMAN-R
