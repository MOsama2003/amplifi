const initialUserSlice = {
  posts: [],
};

export const CreatePostSlice = (set) => ({
  ...initialUserSlice,
  setPosts: (payload) => {
    set((state) => ({
      ...state,
      posts: payload,
    }));
  },
});
