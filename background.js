chrome.webRequest.onBeforeRequest.addListener(
  function (details) {
    const url = details.url;

    // Check if it's a Shorts URL
    if (url.includes("youtube.com/shorts/")) {
      const videoId = url.split("/shorts/")[1].split("?")[0];

      const newUrl = "https://www.youtube.com/watch?v=" + videoId;

      return { redirectUrl: newUrl };
    }
  },
  { urls: ["*://www.youtube.com/shorts/*"] },
  ["blocking"]
);
