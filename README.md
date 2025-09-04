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
- [React Beautiful DnD](https://github.com/atlassian/react-beautiful-dnd)

---

**Made with ❤️ by Rajiv Kumar**
