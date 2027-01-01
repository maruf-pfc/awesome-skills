---
name: higgsfield-editorial-motion-graphics
description: >-
  Setup and prompt guide for Higgsfield's Editorial Motion Graphics hosted MCP skill.
  Generates faceless explainer videos with cutout illustrations, diagrams, labels,
  English voiceover, and subtitles via https://mcp.higgsfield.ai/mcp.
---

# Higgsfield Editorial Motion Graphics (MCP Connector Guide)

> **Note:** Editorial Motion Graphics is a **hosted skill** run through the Higgsfield MCP server, not an offline local FFmpeg script. It requires a Higgsfield account.

## Setup

1. Open **Claude Desktop** or **claude.ai** → **Customize → Connectors**.
2. Add a custom connector named **Higgsfield**.
3. Paste the MCP Connector URL:
   ```
   https://mcp.higgsfield.ai/mcp
   ```
4. Sign in with your Higgsfield account to authorize the connector.
5. Reference skill page: <https://higgsfield.ai/skills/editorial-motion-graphics>

## Recommended Prompt Structure

```text
Create a 30-second vertical explainer about [TOPIC] in an editorial motion
graphics style. Use these source facts: [FACTS]. Build a clear hook, three
visual beats, cutout illustrations, labeled diagrams, English voiceover, and
readable subtitles. Show me the script and scene plan before generation.
```

## Example Topics

- How chameleons change color (cutout illustrations + color diagrams + labels)
- How the Mona Lisa became the world's most famous painting (layered cutouts + documentary pacing)
- Electric-car vs gasoline-car emissions (comparative charts + labels)
- Why climbers need supplemental oxygen on Mount Everest (altitude diagrams + cutouts)
- The Pareto principle (80/20 charts + examples)

## When to Use Instead of Local Video Skills

- **Use Higgsfield Editorial Motion Graphics** when you start from an *idea + facts* with no filmed footage and want AI-generated editorial motion visuals, voiceover, and subtitles.
- **Use `ffmpeg-skill` / `video-use` / `edit-video` / `claude-shorts`** when you already have raw footage and want fast, private local editing.
- **Use `hyperframes` / `remotion-best-practices` / `video-studio-faceless-explainer`** when you want free, local, code-rendered explainers without a hosted subscription.
