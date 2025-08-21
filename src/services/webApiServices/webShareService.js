export const webShare = async ({ title, text, url, errorCallback = true }) => {
  if (navigator.share) {
    navigator
      .share({
        title,
        text,
        url,
      })
      .then(() => console.log("Shared successfully"))
      .catch(() => errorCallback());

  } else {
    errorCallback && errorCallback();
  }
};
