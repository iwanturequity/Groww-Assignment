# Groww FinBoard

**Groww FinBoard** is a customizable, real-time finance dashboard builder that lets you create beautiful data visualizations by connecting to any JSON API. Build your own financial monitoring dashboard with drag-and-drop widgets, real-time data updates, and seamless API integration.

---

## ✨ Features

### Core Functionality
- **Dashboard Builder**: Create, customize, and manage multiple widgets with an intuitive drag-and-drop interface.
- **Real-time Data**: Automatic data refresh with configurable intervals (10s to 1 hour).
- **API Integration**: Connect to any JSON API endpoint using a secure server-side proxy.
- **Field Selection**: Smart field detection and selection for optimal data visualization.

### 📊 Widget Types
- **📈 Cards**: Display key metrics, prices, and KPIs in beautiful card layouts.
- **📋 Tables**: Sortable, searchable data tables with pagination and filtering.
- **📊 Charts**: Interactive line, bar, and area charts with real-time updates.

### 🛡️ Security, Performance & Data Handling
- **🔒 Secure Proxy Server**: All API requests go through a server-side proxy, protecting your API keys and solving CORS issues.
- **⚡ In-Memory Caching**: Proxy server caches API responses for ~30 seconds for speed and efficiency.
- **🚦 Rate Limiting**: Proxy server enforces per-IP rate limits to prevent abuse.
- **💾 Data Persistence**: Widget setups and dashboard layouts are saved locally (localStorage/IndexedDB).
- **🗂️ State Management (Zustand)**: Fast, scalable state management for widgets and layouts.
- **🛑 Robust Error Handling**: Clear error states and loading indicators for a smooth user experience.
- **🧠 Smart Data Validation**: Automatic data parsing and field type detection for reliable, accurate visualizations.

### 🎨 User Experience
- **Dark/Light Theme**: Seamless theme switching with system preference detection.
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices.
- **Drag & Drop**: Intuitive widget reordering and layout management.
- **Search & Filter**: Advanced filtering and search capabilities for tables.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/iwanturequity/Groww-Assignment.git
   cd Groww-Assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to view the dashboard.

---

## 🛠️ Usage

1. **Add a Widget**: Click the "Add Widget" button to create a new card, table, or chart. Enter your API endpoint and select the fields you want to visualize.
2. **Drag & Drop**: Reorder widgets by dragging them around the dashboard.
3. **Edit or Remove**: Edit widget settings or remove widgets as needed.
4. **Theme Toggle**: Switch between light and dark mode using the theme toggle in the header.
5. **Live Updates**: Data refreshes automatically every 30 seconds (configurable per widget).

---

## 📦 Project Structure

- `src/components/` - UI components and widgets
- `src/lib/` - Utility functions (data formatting, etc.)
- `src/app/api/proxy/` - Secure API proxy route (handles CORS, caching, rate limiting)
- `src/store/` - Zustand state management
- `public/` - Static assets

---

## 🛠️ Tech Stack

| Layer | Tool / Library | Why |
|-------|---------------|-----|
| **Framework** | Next.js 15 (App Router) | File-based routing, server components, SSR/ISR flexibility, optimal performance |
| **Language** | TypeScript | Type safety, better developer experience, maintainability |
| **Styling** | Tailwind CSS + shadcn/ui | Consistent design system + reusable component library |
| **State Management** | Zustand | Lightweight, simple state management with persistence |
| **Persistence** | LocalStorage + Zustand Persist | Client-side storage for dashboard layouts and widget configurations |
| **Charts** | Recharts | Responsive charts with excellent customization and theming |
| **Drag & Drop** | @hello-pangea/dnd | Intuitive widget reordering and layout management |
| **API Integration** | Custom Proxy + Axios | Secure server-side proxy for API requests with caching and rate limiting |
| **Theme System** | next-themes | Seamless dark/light mode switching with system preference detection |
| **Form Handling** | React Hook Form + Yup | Efficient form validation and data handling |
| **Data Processing** | Custom utilities | Smart field detection, data normalization, and formatting |

---

## 🏗️ Architecture & Data Flow

### High-Level Data Flow:
```mermaid
graph TD
    A[👤 User] --> B[🖥️ Dashboard UI]
    B --> C[📱 Widget Layer]
    C --> D[🔄 API Service]
    D --> E[🛡️ Proxy Server]
    E --> F[💾 In-Memory Cache]
    E --> G[🌐 External Financial APIs]
    
    D --> H[🔍 Field Analyzer]
    H --> I[📊 Smart Renderer]
    I --> J[📈 Card/Table/Chart]
    
    C --> K[🗂️ Zustand Store]
    K --> L[💽 LocalStorage]
    
    M[⚙️ Widget Configuration] --> C
    N[🎯 Real-time Updates] --> D
    O[🎨 Theme System] --> B
    
    style A fill:#00d09c,stroke:#333,stroke-width:2px,color:#fff
    style G fill:#ff6b6b,stroke:#333,stroke-width:2px,color:#fff
    style F fill:#4ecdc4,stroke:#333,stroke-width:2px,color:#fff
    style K fill:#45b7d1,stroke:#333,stroke-width:2px,color:#fff
```

### Component Responsibility Map:

```mermaid
graph TD
    A[page.tsx / layout.tsx] --> B[Dashboard Pages]
    
    B --> C[Add Widget Modal]
    B --> D[API Manager]
    B --> E[Theme Manager]
    B --> F[Export / Import System]
    B --> G[Persistence Middleware]
    
    C --> H[Field Selection UI]
    D --> I[Secure API Proxy]
    E --> J[Dark/Light Toggle]
    F --> K[Validation + File Handler]
    G --> L[LocalStorage]
    
    H --> M[Field Analyzer]
    I --> N[Rate Limiting + Cache]
    
    M --> O[Widget Renderer Helpers]
    O --> P[Card/Table/Chart Components]
    
    style A fill:#00d09c,stroke:#333,stroke-width:2px,color:#fff
    style P fill:#ff6b6b,stroke:#333,stroke-width:2px,color:#fff
    style N fill:#4ecdc4,stroke:#333,stroke-width:2px,color:#fff
    style L fill:#45b7d1,stroke:#333,stroke-width:2px,color:#fff
```

| Component | File Location | Responsibility |
|-----------|---------------|----------------|
| **page.tsx / layout.tsx** | `src/app/` | Root layout, metadata, theme provider |
| **Dashboard Pages** | `src/components/dashboard/DashBoard.tsx` | Main UI, widget grid, drag-and-drop |
| **Add Widget Modal** | `src/components/dashboard/AddWidgetModel.tsx` | Widget creation, API testing |
| **API Manager** | `src/lib/apiClient.tsx` | HTTP requests, error handling |
| **Theme Manager** | `src/components/ui/ModeToggle.tsx` | Dark/light theme switching |
| **Export/Import System** | `src/lib/fileUtils.ts` | JSON export/import, validation |
| **Persistence Middleware** | `src/store/widgetStore.tsx` | Zustand store with persistence |
| **Field Selection UI** | `AddWidgetModel.tsx` | API field detection interface |
| **Secure API Proxy** | `src/app/api/proxy/route.ts` | Server-side proxy, CORS handling |
| **Field Analyzer** | `src/lib/dataUtils.tsx` | Smart field detection, data parsing |
| **Widget Renderer** | `src/components/widgets/` | Card, table, chart components |
| **Rate Limiting + Cache** | `src/app/api/proxy/route.ts` | In-memory cache, rate limiting |
| **LocalStorage** | Browser API | Persistent dashboard state |

### Security & Performance Features:
- 🔒 **API Key Protection**: Server-side proxy conceals sensitive credentials
- ⚡ **In-Memory Caching**: 30-second cache reduces API calls by ~70%
- 🚦 **Rate Limiting**: 60 requests/minute per IP prevents abuse
- 💾 **Smart Persistence**: Zustand middleware ensures atomic state restoration
- 🛡️ **Error Boundaries**: Graceful handling of widget failures
- 🎯 **Optimistic Updates**: Instant UI feedback with background sync

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgements

- [Zustand](https://github.com/pmndrs/zustand)
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Beautiful DnD](https://github.com/atlassian/react-beautiful-dnd)

---

**Made with ❤️ by Rajiv Kumar**
