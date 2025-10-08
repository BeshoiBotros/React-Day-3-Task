import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Note {
  id: string;
  text: string;
  done: boolean;
}

interface NotesState {
  items: Note[];
}

const initialState: NotesState = { items: [] };

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote(state, action: PayloadAction<{ text: string }>) {
      const id = Date.now().toString();
      state.items.push({ id, text: action.payload.text, done: false });
    },
    toggleDone(state, action: PayloadAction<{ id: string }>) {
      const n = state.items.find((i) => i.id === action.payload.id);
      if (n) n.done = !n.done;
    },
    removeNote(state, action: PayloadAction<{ id: string }>) {
      state.items = state.items.filter((i) => i.id !== action.payload.id);
    },
    setNotes(state, action: PayloadAction<Note[]>) {
      state.items = action.payload;
    },
  },
});

export const { addNote, toggleDone, removeNote, setNotes } = notesSlice.actions;
export default notesSlice.reducer;
