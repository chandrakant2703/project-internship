// Get blog ID from URL
const params = new URLSearchParams(window.location.search);
const blogId = params.get("id");

// Fetch blogs
fetch('blogs.json')
  .then(res => res.json())
  .then(data => {
    const blog = data.find(b => b.id == blogId);
    const container = document.getElementById("blog-details");

    if (blog) {
      container.innerHTML = `
        <img src="${blog.thumbnail}" alt="${blog.title}">
        <h2>${blog.title}</h2>
        <p><em>Category: ${blog.category}</em></p>
        <p>${blog.content}</p>
      `;
    } else {
      container.innerHTML = "<p>Blog not found.</p>";
    }
  });
