// Task 14: likeButton (Medium)
// The user can like and unlike the post.
//
// - The post starts with 10 likes.
// - A click on a not liked post adds 1, the class "liked" and the text "Liked".
// - A click on a liked post removes 1, removes the class and shows "Like".
//
// Expected result:
// Click: 11 likes, red button "Liked".
// Click again: 10 likes, button "Like".

// your code
const likeButton = document.querySelector("#like-btn");
const likesText = document.querySelector("#likes");

let likes = 10;

likeButton.addEventListener("click", () => {
  const isLiked = likeButton.classList.toggle("liked");

  likes = isLiked ? likes + 1 : likes - 1;
  likeButton.textContent = isLiked ? "Liked" : "Like";
  likesText.textContent = likes;
});





// const likeButton = document.querySelector("#like-btn");
// const likesText = document.querySelector("#likes");
// let likes = 10;

// likeButton.addEventListener("click", () => {
//   if (likeButton.classList.contains("liked")) {
//     likes--;
//     likeButton.classList.remove("liked");
//     likeButton.textContent = "Like";
//   } else {
//     likes++;
//     likeButton.classList.add("liked");
//     likeButton.textContent = "Liked";
//   }

//   likesText.textContent = likes;
// });
