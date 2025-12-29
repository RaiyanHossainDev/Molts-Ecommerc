import { createSlice } from '@reduxjs/toolkit'

export const buySlice = createSlice({
  name: 'user',
  initialState: {
    value: JSON.parse(localStorage.getItem('toBuy'))?JSON.parse(localStorage.getItem('toBuy')) : null ,
  },
  reducers: {
    buyData: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { buyData } = buySlice.actions

export default buySlice.reducer