# OpenUI Full Integration Reference (`@lyco-team/lilyco-ui/openui`)

- **Upstream Source**: `https://github.com/thesysdev/openui` (MIT License)
- **Local Cloned Reference**: `/home/lilyco/work/openui`
- **Packages Integrated**: `@openuidev/react-ui` (`^0.20.3`) + `@openuidev/react-lang` (`^1.3.0`)

## Quick Import

```tsx
import "@lyco-team/lilyco-ui/openui.css";
import {
  ThemeProvider,
  Renderer,
  lilycoOpenUILibrary,
  // Direct React components (75+):
  BarChart,
  EditableTable,
  Card,
  Tabs,
  Steps,
  Callout,
  DotMatrixLoader,
  OpenUIChat,
} from "@lyco-team/lilyco-ui/openui";
```

## Full Exported Component Categories

1. **Layout & Navigation**: `Stack`, `Tabs`, `TabItem`, `Accordion`, `AccordionItem`, `Steps`, `StepsItem`, `Carousel`, `Separator`, `Modal`, `SectionBlock`
2. **Charts (13 types)**: `BarChartCondensed` (`BarChart`), `LineChartCondensed` (`LineChart`), `AreaChartCondensed` (`AreaChart`), `HorizontalBarChart`, `PieChart`, `RadarChart`, `RadialChart`, `ScatterChart`, `SingleStackedBarChart`, `Series`, `ScatterSeries`, `Slice`, `Point`
3. **Tables & Data Display**: `Table`, `Col`, `EditableTable`, `EntityList`, `ListBlock`, `ListItem`, `Tag`, `TagBlock`, `Icon`, `IconTag`, `IconText`, `MetricIndicatorInline`, `MetricIndicatorWithStrikethrough`, `BoldText`, `Text`
4. **Card Blocks (5 commercial card systems)**: `Card`, `CardHeader`, `SnippetCardBlock`, `OverviewCardBlock`, `ContextCardBlock`, `CompositeCardBlock`, `VisualCardBlock`, `ImageBlock`, `ImageGallery`, `ImageText`, `ImageTextLarge`
5. **Forms & Selection**: `Form`, `FormControl`, `Label`, `Input`, `TextArea`, `Select`, `DatePicker`, `Calendar`, `Slider`, `CheckBoxGroup`, `RadioGroup`, `SwitchGroup`, `ToggleGroup`, `Chips`, `OptionCards`, `Button`, `Buttons`, `IconButton`
6. **Content, Markdown & Feedback**: `Callout`, `TextCallout`, `TextContent`, `TextBlock`, `InlineHeader`, `CodeBlock`, `MarkDownRenderer`, `InlineMarkdownRenderer`, `Citation`, `Sources`, `SourceFaviconImage`, `TooltipWrapper`, `DotMatrixLoader`, `Skeleton`
7. **AI / Agentic UI & Runtime**: `OpenUIChat`, `AgentInterface`, `ModelSwitcher`, `ToolCall`, `ToolResult`, `FollowUpBlock`, `ThemeProvider`, `Renderer`, `openuiLibrary`, `openuiChatLibrary`, `lilycoOpenUILibrary`, `lilycoOpenUIChatLibrary`
8. **Lilyco Luxury & Motion Extensions**: `PassCard`, `IrisHero`, `Viewfinder`, `ActionButton`, `Matrix`
