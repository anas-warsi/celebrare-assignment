export const initialState = [];

export const favouriteReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FAVOURITE':
      // Prevent duplicates
      if (state.some(photo => photo.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    case 'REMOVE_FAVOURITE':
      return state.filter(photo => photo.id !== action.payload.id);
    case 'SET_FAVOURITES':
      return action.payload;
    default:
      return state;
  }
};
