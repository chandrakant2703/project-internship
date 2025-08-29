// Load blogs from JSON
fetch('blogs.json')
  .then(res => res.json())
  .then(data => {
    const blogList = document.getElementById('blog-list');
    const search = document.getElementById('search');
    const category = document.getElementById('category');

    // Populate category dropdown
    const categories = [...new Set(data.map(blog => blog.category))];
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      category.appendChild(option);
    });

    function renderBlogs(blogs) {
      blogList.innerHTML = '';
      if (blogs.length === 0) {
        blogList.innerHTML = "<p>No blogs found.</p>";
        return;
      }
      blogs.forEach(blog => {
        const card = document.createElement('div');
        card.classList.add('blog-card');
        card.innerHTML = `
          <img src="${blog.thumbnail}" alt="${blog.title}">
          <div class="blog-content">
            <h2>${blog.title}</h2>
            <p>${blog.shortDescription}</p>
            <button onclick="readMore(${blog.id})">Read More</button>
          </div>
        `;
        blogList.appendChild(card);
      });
    }

    // Initial render
    renderBlogs(data);

    // Filter function
    function applyFilters() {
      let filtered = data;

      // Search filter
      const searchValue = search.value.toLowerCase();
      if (searchValue) {
        filtered = filtered.filter(blog =>
          blog.title.toLowerCase().includes(searchValue) ||
          blog.shortDescription.toLowerCase().includes(searchValue)
        );
      }

      // Category filter
      const selectedCategory = category.value;
      if (selectedCategory !== "all") {
        filtered = filtered.filter(blog => blog.category === selectedCategory);
      }

      renderBlogs(filtered);
    }

    // Event listeners
    search.addEventListener('input', applyFilters);
    category.addEventListener('change', applyFilters);

    // Expose function globally
    window.readMore = function(id) {
      window.location.href = `blog.html?id=${id}`;
    };
  });
