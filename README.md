# Videoset Subset Creator

A web application for creating and managing subsets of video camera sets using glob pattern filtering. Built with React, TypeScript, Material-UI frontend and Flask backend.

## Features

- **Dual Glob Filtering**: Filter both videosets and cameras using glob patterns
- **Persistent Subsets**: Create, save, edit, rename, and delete subsets
- **Real-time Filtering**: Instant feedback when filtering cameras and videosets
- **Backend Integration**: Flask backend with vset_utils integration
- **JSON Storage**: Subsets are saved to JSON files for persistence

## Architecture

- **Frontend**: React + TypeScript + Material-UI + Vite
- **Backend**: Flask + Python
- **Data**: Integration with vset_utils library (with fallback to mock data)
- **Storage**: JSON files for subset persistence

## Setup and Installation

### Prerequisites

- Node.js (v16 or higher)
- Python 3.8 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd videoset_subset_creator
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Optional: Install vset_utils**
   If you have access to the vset_utils library, install it:
   ```bash
   pip install vset_utils
   ```
   Otherwise, the application will use mock data.

## Running the Application

### Development Mode

1. **Start the Flask backend** (in one terminal):
   ```bash
   ./start_backend.sh
   # Or manually:
   python3 backend.py
   ```
   The backend will start on `http://localhost:5000`

2. **Start the React frontend** (in another terminal):
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## API Endpoints

The Flask backend provides the following REST API endpoints:

- `GET /api/videosets` - Get all available videosets and cameras
- `GET /api/subsets` - Get all saved subsets
- `POST /api/subsets` - Create a new subset
- `PUT /api/subsets/<name>` - Update an existing subset
- `DELETE /api/subsets/<name>` - Delete a subset
- `PUT /api/subsets/<old_name>/rename` - Rename a subset
- `GET /api/health` - Health check endpoint

## Usage

1. **Filtering**: Use the glob pattern inputs in the top bar to filter videosets and cameras
   - Videoset Filter: `set*`, `*run`, `test_*`
   - Camera Filter: `cam*`, `north_*`, `*_1`

2. **Creating Subsets**:
   - Select "Create New Subset" from the dropdown
   - Give it a name and start adding cameras

3. **Managing Subsets**:
   - Select an existing subset from the dropdown
   - Add/remove cameras using the buttons
   - Use the sidebar to rename, save, or delete subsets

## File Structure

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
