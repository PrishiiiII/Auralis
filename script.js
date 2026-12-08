
// =====================================
// AURALIS — SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://omxdfxwxkwpjynbgwapc.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_qjhgJ4X4N-Bt2Wu94QrQ8w_RT3iYHHG";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const storyForm = document.getElementById("storyForm");
const formMessage = document.getElementById("formMessage");
const archive = document.getElementById("archiveMessages");

// =====================================
// LOAD PUBLIC STORIES
// =====================================

async function loadArchive() {
    archive.textContent = "Opening the archive...";

    const { data, error } = await db
        .from("archive_messages")
        .select("id, title, category, content, created_at")
        .eq("status", "published")
        .order("created_at", { ascending: false });

    if (error) {
        archive.textContent =
            "The archive couldn't load. Please try again.";
        console.error(error);
        return;
    }

    archive.replaceChildren();

    if (!data.length) {
        archive.textContent =
            "The archive is waiting for its first stories. ✿";
        return;
    }

    data.forEach(story => {
        const card = document.createElement("article");
        card.className = "collection-card";

        const category = document.createElement("span");
        category.textContent = story.category;

        const title = document.createElement("h3");
        title.textContent = story.title;

        const content = document.createElement("p");
        content.textContent = story.content;

        const identity = document.createElement("small");
        identity.textContent = "Written anonymously ✿";

        card.append(category, title, content, identity);
        archive.appendChild(card);
    });
}

// =====================================
// SUBMIT AN ANONYMOUS STORY
// =====================================

storyForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const category = document.getElementById("category").value;
    const content = document.getElementById("story").value.trim();

    if (!title || !category || !content) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    const submitButton =
        storyForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    formMessage.textContent = "Sending your words to AURALIS...";

    const { error } = await db
        .from("archive_messages")
        .insert([{
            title: title,
            category: category,
            content: content,
            status: "pending"
        }]);

    submitButton.disabled = false;

    if (error) {
        formMessage.textContent =
            "Something went wrong. Please try again.";
        console.error(error);
        return;
    }

    formMessage.textContent =
        "Your words have reached AURALIS. They'll appear after review. ✿";

    storyForm.reset();
});

// Load published stories when the page opens
loadArchive();


// =====================================
// AURALIS FLOATING FLOWER CURSOR
// =====================================

if (window.matchMedia("(pointer: fine)").matches) {
    const flower = document.createElement("div");
    flower.className = "flower-cursor";
    flower.textContent = "✿";
    document.body.appendChild(flower);

    document.addEventListener("pointermove", function(event) {
        flower.style.left = event.clientX + "px";
        flower.style.top = event.clientY + "px";

        if (Math.random() > 0.88) {
            const sparkle = document.createElement("span");
            sparkle.className = "flower-sparkle";
            sparkle.textContent = Math.random() > 0.5 ? "✿" : "❀";

            sparkle.style.left = event.clientX + "px";
            sparkle.style.top = event.clientY + "px";

            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 700);
        }
    });
}
