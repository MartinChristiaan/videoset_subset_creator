# Videoset Subset creator

# Core Principles

1. **Interactive Filtering**: Fast client-side glob filtering keeps user feedback instant.
2. **Subset as a First-Class Entity**: Subsets are persistent, editable, and named.
3. **Dual View**:
    - **Main area** → browsing and selecting cameras.
    - **Sidebar** → managing the active subset.

---

## Data Model

### Videosets API (mocked for now)

```json
{
  "videosets": {
    "set1": ["cam1", "cam2", "cam3"],
    "set2": ["north_1", "north_2"],
    "set3": ["alpha", "beta", "gamma"]
  }
}

```

### Subset API (mocked for now)

```json
# GET /subsets
{
  "subsets": {
    "morning_run": {
      "set1": ["cam1", "cam2"],
      "set3": ["alpha"]
    },
    "night_check": {
      "set2": ["north_1"]
    }
  }
}

# POST /subsets
{
  "name": "new_subset",
  "cameras": {
    "set1": ["cam2"],
    "set2": ["north_2"]
  }
}

```

---

## UI Layout

### 1. **Top Bar**

- Input box for glob pattern (`north*`, `cam?`, etc).
- Matches update live as user types.
- Dropdown: select which subset is being edited (or create new).

---

### 2. **Main Panel (Videosets & Cameras)**

Each videoset renders as a **card**:

- **Header**: Videoset name.
- **Body**: List of cameras matching current glob filter.
    - Each camera row:
        - Label: `camera_name`
        - Button:
            - ➕ Add (if not in subset)
            - ❌ Remove (if already in subset)
- **Footer**:
    - “Add all filtered” button → bulk add.

---

### 3. **Sidebar (Subset Builder)**

- Shows the **active subset** grouped by videoset.
- For each videoset in subset:
    - Sub-card with videoset name.
    - Camera chips with ❌ remove buttons.
- Actions:
    - 📝 Rename subset.
    - 💾 Save subset.
    - 🗑 Delete subset.

---

## Interaction Flows

1. **Create Subset**
    - User enters a name → starts with an empty subset.
    - Filters cameras, adds selections.
    - Saves subset → persisted via API.
2. **Edit Subset**
    - User picks an existing subset.
    - Glob filter applies to videosets as usual.
    - Add/remove cameras → live update in sidebar.
    - Save overwrites.
3. **Delete Subset**
    - Button in sidebar → confirmation modal → deletes via API.


