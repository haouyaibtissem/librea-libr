function getLibraryReviews() {
    let reviews = localStorage.getItem("library-reviews");

    if (reviews === null) {
        return [];
    }

    return JSON.parse(reviews);
}
function saveLibraryReview(name, rating, comment) {
    let reviews = getLibraryReviews();

    let newReview = {
        name: name,
        rating: Number(rating),
        comment: comment,
        date: new Date().toLocaleDateString()
    };

    reviews.push(newReview);

    localStorage.setItem("library-reviews", JSON.stringify(reviews));
}
function libraryReviewForm() {
    return `
        <section class="library-review">
            <h2>Share Your Experience</h2>
            <p>Tell us what you think about our library.</p>

            <form id="reviewForm">

                <div class="field">
                    <label>Your name</label>
                    <input type="text" name="reviewName" required>
                </div>

                <div class="field">
                    <label>Your rating</label>
                    <select name="reviewRating" required>
                        <option value="">Choose a rating</option>
                        <option value="1">1 star</option>
                        <option value="2">2 stars</option>
                        <option value="3">3 stars</option>
                        <option value="4">4 stars</option>
                        <option value="5">5 stars</option>
                    </select>
                </div>

                <div class="field">
                    <label>Your comment</label>
                    <textarea name="reviewComment" required></textarea>
                </div>

                <button class="btn primary">Submit Review</button>

            </form>
        </section>
    `;
}
function renderAdminReviews() {
    let reviews = getLibraryReviews();
    let reviewsHTML = "";

    for (let i = 0; i < reviews.length; i++) {
        let stars = "";

        for (let j = 1; j <= 5; j++) {
            if (j <= reviews[i].rating) {
                stars += "★";
            } else {
                stars += "☆";
            }
        }

        reviewsHTML += `
            <div class="review-item">
                <h3>${escapeReviewText(reviews[i].name)}</h3>
                <p class="review-stars">${stars}</p>
                <p>${escapeReviewText(reviews[i].comment)}</p>
                <small>${escapeReviewText(reviews[i].date)}</small>
            </div>
        `;
    }

    if (reviews.length === 0) {
        reviewsHTML = "<p>No reviews yet.</p>";
    }

    return `
        <section class="panel admin-review-box">
            <h2>Library Reviews</h2>
            ${reviewsHTML}
        </section>
    `;
}

function escapeReviewText(text) {
    return String(text).replace(/[&<>"']/g, function(letter) {
        if (letter === "&") return "&amp;";
        if (letter === "<") return "&lt;";
        if (letter === ">") return "&gt;";
        if (letter === '"') return "&quot;";
        if (letter === "'") return "&#39;";
    });
}

