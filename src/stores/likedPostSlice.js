const initialUserSlice = {
    likedPosts: [],
  };
  
  export const CreateLikedPostSlice = (set) => ({
    ...initialUserSlice,
    setLikedPosts: (payload) => {
      set((state) => ({
        ...state,
        likedPosts: payload,
      }));
    },
  });
  
  