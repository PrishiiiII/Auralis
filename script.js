
const storyForm = document.getElementById("storyForm");
const formMessage = document.getElementById("formMessage");

storyForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const story = {
    author: document.getElementById("author").value.trim(),
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value,
    content: document.getElementById("story").value.trim(),
    date: new Date().toLocaleDateString()
  };

  if (!story.author || !story.title || !story.category || !story.content) {
    formMessage.textContent = "Please complete all the fields.";
    return;
  }

  try {
    const savedStories = JSON.parse(
      localStorage.getItem("auralisStories") || "[]"
    );

    savedStories.push(story);

    localStorage.setItem(
      "auralisStories",
      JSON.stringify(savedStories)
    );

    formMessage.textContent =
      "Your piece has been saved in this browser. Thank you for adding to AURALIS! ✿";

    storyForm.reset();

  } catch (error) {
    formMessage.textContent =
      "Unable to save your piece in this browser. Please try again.";
  }
});
