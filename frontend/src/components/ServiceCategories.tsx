
const categories = [
  {
    image: '/images/categories/home-services.png',
    title: 'Home Services',
    description: 'Repairs and maintenance',
  },
  {
    image: '/images/categories/cleaning.png',
    title: 'Cleaning',
    description: 'Keep your space spotless',
  },
  {
    image: '/images/categories/technology.png',
    title: 'Technology',
    description: 'Tech support and repairs',
  },
  {
    image: '/images/categories/beauty-wellness.png',
    title: 'Beauty & Wellness',
    description: 'Personal care services',
  },
  {
    image: '/images/categories/education.png',
    title: 'Education',
    description: 'Tutoring and learning',
  },
  {
    image: '/images/categories/event-services.png',
    title: 'Event Services',
    description: 'Make events memorable',
  },
]

function ServiceCategories() {
  return (
    <section className="categories-section" id="categories">
      <div className="categories-heading">
        <span>EXPLORE OUR SERVICES</span>
        <h2>Find the Right Service for You</h2>
        <p>
          Explore trusted professionals across a range of
          services designed for your everyday needs.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.title}>
            <div className="category-image">
              <img src={category.image} alt={category.title} />
            </div>

            <div className="category-content">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <span className="category-arrow">Explore Services ↗</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServiceCategories
