# rnNewsDemo
<img width="586" height="617" alt="image" src="https://github.com/user-attachments/assets/a59ab36d-7a49-4670-b9f5-334905868744" />
<img width="586" height="617" alt="image" src="https://github.com/user-attachments/assets/d740013d-8733-4ade-b060-577fc856e865" />


一个基于 **React Native** 和 **TypeScript** 开发的高颜值、高性能新闻资讯类移动端示例项目。

## 🌟 项目亮点

### 1. 沉浸式交互体验 (Mine Page)
- **Parallax 头部效果**：支持背景图下拉放大 (Zoom-in) 与上划视差滚动。
- **渐变粘性导航栏**：导航栏透明度随滚动距离自动插值过渡，并具有高级感蓝色渐变效果。
- **高性能列表**：基于原生 `Animated.FlatList` 实现，确保在复杂交互下依然保持丝滑帧率。

### 2. 现代化 UI/UX 设计
- **宫格功能菜单**：响应式布局的功能入口，支持动态 Mock 数据渲染。
- **精致的内容展示**：包括作品/收藏/赞过等分类标签切换逻辑。
- **发现兴趣 Banner**：设计精美的推广位展示。

### 3. 企业级技术架构
- **最新技术栈**：采用 React Native 0.84.1 + TypeScript 构建。
- **深度路由集成**：使用 React Navigation 7 实现稳健的底部 Tab 与 Stack 导航，并支持沉浸式状态栏自动切换。
- **资源高度定制**：整合了 `react-native-linear-gradient` 等高性能第三方库。

## 🛠️ 技术栈

- **核心框架**: React Native 19.x (0.84.1)
- **编程语言**: TypeScript 5.x
- **路由导航**: React Navigation 7.x (Stack/Bottom Tabs)
- **样式处理**: StyleSheet + Linear Gradient
- **图片预读**: Fast Image (C++ Optimized)
- **网络请求**: Axios

## 📦 核心第三方库说明

本项目集成了一系列高性能第三方库，以提供流畅的交互与丰富的功能：

| 库名 | 建议版本 | 描述与用途 |
| :--- | :--- | :--- |
| `@react-navigation/*` | `^7.1.33` | **路由导航**: 核心路由框架，支持多层级 Stack 与 Bottom Tabs。 |
| `@d11/react-native-fast-image` | `^8.13.0` | **高性能图片**: 基于 C++ 的图片缓存方案，大幅提升列表滚动时的加载性能。 |
| `react-native-linear-gradient` | `^2.8.3` | **色彩渐变**: 用于实现导航栏、Banner 等组件的高级感渐变背景。 |
| `react-native-safe-area-context` | `^5.7.0` | **安全区域**: 自动处理 iOS 刘海屏、Android 状态栏/导航栏的间距适配。 |
| `react-native-screens` | `^4.24.0` | **视图优化**: 将 React 视图映射为 Native 原生视图，优化内存占用与页面切换动画。 |
| `react-native-pager-view` | `^8.0.0` | **页面滑动**: 提供原生级流畅的水平滑动交互（常见于发现页、引导页）。 |
| `react-native-tab-view` | `^4.2.2` | **标签页视图**: 用于实现“我的”页面功能区中的纵向/横向自定义 Tab 切换。 |
| `react-native-swiper` | `^1.6.0` | **轮播图**: 首页 Banner 或 引导页的核心组件。 |
| `react-native-webview` | `^13.16.1` | **网页容器**: 用于承载 H5 新闻详情页或第三方活动页面。 |
| `axios` | `^1.13.6` | **网络请求**: 基于 Promise 的 HTTP 客户端，用于 API 数据异步拉取。 |

## 📂 目录结构

```text
rnNewsDemo/
├── src/
│   ├── assets/       # 全局静态资源 (图片、图标)
│   ├── commons/      # 公共组件、工具类、Hooks
│   ├── pages/        # 业务页面列表
│   │   ├── home/     # 首页新闻资讯
│   │   ├── mine/     # “我的”个人中心 (核心交互演示)
│   │   ├── web/      # 内嵌 WebView 容器
│   │   └── ...
│   └── navigation/   # 导航配置中心
├── App.tsx           # 应用入口
└── package.json      # 依赖管理与脚本配置
```

## 🚀 快速开始

### 步骤 1: 启动 Metro

```bash
yarn start
```

### 步骤 2: 编译并运行

**Android:**
```bash
yarn android
```

**iOS:**
```bash
# 首次运行需安装 Pods
cd ios && pod install && cd ..
# 启动应用
yarn ios
```

## 📝 开发指南

- **代码规范**: 项目已配置 ESLint 与 Prettier。
- **响应式适配**: 统一使用 `useSafeAreaInsets` 处理异形屏适配。
- **性能建议**: 复杂动画推荐开启 `useNativeDriver: true`。

---
*Created with ❤️ by Antigravity Team.*
