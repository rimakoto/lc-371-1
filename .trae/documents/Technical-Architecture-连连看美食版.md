## 1. 架构设计

```mermaid
flowchart TD
    A["用户浏览器"] --> B["React 18 + Vite 前端应用"]
    B --> C["UI 组件层"]
    B --> D["业务逻辑层"]
    B --> E["工具函数层"]
    
    C --> C1["GameBoard 游戏网格组件"]
    C --> C2["Tile 食物图标组件"]
    C --> C3["PathLine 连线绘制组件"]
    C --> C4["Modal 完成弹窗组件"]
    C --> C5["Header 控制区组件"]
    
    D --> D1["useGameState 游戏状态 Hook"]
    D --> D2["配对检测逻辑"]
    D --> D3["消除动画控制"]
    
    E --> E1["pathFinder 路径寻找算法"]
    E --> E2["gridGenerator 网格生成工具"]
    E --> E3["shuffle 随机打乱工具"]
```

## 2. 技术选型说明

- **前端框架**：React@18 + Vite@5
- **样式方案**：Tailwind CSS@3（快速构建 + 自定义设计令牌）
- **语言**：TypeScript（类型安全）
- **状态管理**：React Hooks (useState, useEffect, useCallback)
- **连线绘制**：SVG + CSS 动画
- **图标方案**：Emoji 美食图标（无需额外资源）
- **后端**：无（纯前端游戏）

## 3. 目录结构

```
/
├── src/
│   ├── components/
│   │   ├── GameBoard.tsx      # 游戏网格主组件
│   │   ├── Tile.tsx           # 单个食物图标组件
│   │   ├── PathLine.tsx       # 连线路径绘制组件
│   │   ├── CompletionModal.tsx # 完成弹窗
│   │   └── Header.tsx         # 顶部控制区
│   ├── hooks/
│   │   └── useGameState.ts    # 游戏状态管理 Hook
│   ├── utils/
│   │   ├── pathFinder.ts      # 连连看路径寻找算法
│   │   └── gridGenerator.ts   # 网格生成与打乱工具
│   ├── types/
│   │   └── game.ts            # TypeScript 类型定义
│   ├── App.tsx                # 主应用入口
│   ├── main.tsx               # React 挂载点
│   └── index.css              # 全局样式 + Tailwind 配置
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 4. 核心数据模型

### 4.1 类型定义

```typescript
// 单个格子状态
interface Tile {
  id: string;          // 唯一标识
  type: number;        // 食物类型索引 (0-7)
  emoji: string;       // 对应的 Emoji
  row: number;         // 行位置
  col: number;         // 列位置
  matched: boolean;    // 是否已消除
  selected: boolean;   // 是否被选中
}

// 坐标点
interface Point {
  row: number;
  col: number;
}

// 路径寻找结果
interface PathResult {
  found: boolean;
  path: Point[];       // 路径经过的转折点（含起终点）
}

// 游戏状态
interface GameState {
  grid: (Tile | null)[][];  // 游戏网格（含外圈 padding）
  rows: number;             // 实际行数（不含外圈）
  cols: number;             // 实际列数（不含外圈）
  selected: Tile | null;    // 当前选中的格子
  remainingPairs: number;   // 剩余配对数
  isCompleted: boolean;     // 是否全部完成
  currentPath: Point[];     // 当前正在展示的连线路径
  message: string;          // 提示消息
}
```

## 5. 路径寻找算法设计

连连看规则：两点之间路径最多允许 **2 个转弯点**（即最多 3 条直线段）。

算法分层搜索：
1. **0 转弯（直连）**：检查两点是否在同行或同列且中间无障碍
2. **1 转弯**：检查通过一个拐点连接，拐点坐标为 (r1,c2) 或 (r2,c1)
3. **2 转弯**：枚举所有可能的第一行/列直连后，退化为 1 转弯问题

## 6. 视觉与交互规范

### 6.1 自定义 Tailwind 主题

```js
// tailwind.config.js 扩展
theme: {
  extend: {
    colors: {
      cream: '#FFF8E7',
      coral: '#FF8C69',
      mint: '#98D8C8',
      peach: '#FFD3B6',
    },
    fontFamily: {
      cute: ['"ZCOOL KuaiLe"', 'system-ui', 'sans-serif'],
    },
    animation: {
      'pulse-ring': 'pulse-ring 1s ease-in-out infinite',
      'path-draw': 'path-draw 0.5s ease-out forwards',
      'pop-in': 'pop-in 0.3s ease-out',
      'float-up': 'float-up 3s ease-in-out infinite',
    },
  }
}
```

### 6.2 组件通信

```
App.tsx
 └─ useGameState (提供 state + dispatch)
      ├─ Header (展示 remainingPairs, 暴露 restart)
      ├─ GameBoard (渲染 grid + PathLine)
      │    └─ Tile[] (onTileClick 回调)
      └─ CompletionModal (条件渲染 isCompleted)
```
