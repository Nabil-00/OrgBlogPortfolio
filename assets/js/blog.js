document.addEventListener('DOMContentLoaded', function() {
  const postsContainer = document.getElementById('posts-container');
  const postContent = document.getElementById('post-content');

  if (postsContainer) {
    fetch('http://localhost:5000/posts')
      .then(response => response.json())
      .then(posts => {
        let postsHTML = '';
        posts.forEach(post => {
          postsHTML += `
            <div class="col-lg-6">
              <article class="d-flex flex-column">
                <div class="post-img">
                  <img src="${post.image}" alt="" class="img-fluid">
                </div>
                <h2 class="title">
                  <a href="blog-single.html?id=${post.id}">${post.title}</a>
                </h2>
                <div class="meta-top">
                  <ul>
                    <li class="d-flex align-items-center"><i class="bi bi-person"></i> <a href="#">${post.author}</a></li>
                    <li class="d-flex align-items-center"><i class="bi bi-clock"></i> <a href="#"><time datetime="${post.date}">${new Date(post.date).toLocaleDateString()}</time></a></li>
                  </ul>
                </div>
                <div class="content">
                  <p>
                    ${post.content.substring(0, 200)}...
                  </p>
                </div>
                <div class="read-more mt-auto align-self-end">
                  <a href="blog-single.html?id=${post.id}">Read More <i class="bi bi-arrow-right"></i></a>
                </div>
              </article>
            </div>
          `;
        });
        postsContainer.innerHTML = postsHTML;
      })
      .catch(error => console.error('Error fetching posts:', error));
  }

  if (postContent) {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (postId) {
      fetch(`http://localhost:5000/posts/${postId}`)
        .then(response => response.json())
        .then(post => {
          const postHTML = `
            <div class="col-lg-8">
              <article class="article">
                <div class="post-img">
                  <img src="${post.image}" alt="" class="img-fluid">
                </div>
                <h2 class="title">${post.title}</h2>
                <div class="meta-top">
                  <ul>
                    <li class="d-flex align-items-center"><i class="bi bi-person"></i> <a href="#">${post.author}</a></li>
                    <li class="d-flex align-items-center"><i class="bi bi-clock"></i> <a href="#"><time datetime="${post.date}">${new Date(post.date).toLocaleDateString()}</time></a></li>
                  </ul>
                </div>
                <div class="content">
                  <p>${post.content}</p>
                </div>
              </article>
            </div>
          `;
          postContent.innerHTML = postHTML;
        })
        .catch(error => console.error('Error fetching post:', error));
    }
  }
});
