(() => {
  const removeZeroFolderCount = () => {
    document.querySelectorAll(".page-listing > p").forEach((paragraph) => {
      if (paragraph.textContent?.trim() === "0 items under this folder.") {
        paragraph.remove()
      }
    })
  }

  removeZeroFolderCount()

  new MutationObserver(removeZeroFolderCount).observe(document.body, {
    childList: true,
    subtree: true,
  })
})()
