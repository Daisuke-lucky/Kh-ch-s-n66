import { ArrowRight } from "lucide-react"

interface GridArticle {
  id: number
  title: string
  excerpt: string
  category: string
  date: string
  image: string
  featured?: boolean
}

const articles: GridArticle[] = [
  {
    id: 1,
    title: "Khám phá những điều kỳ diệu của du lịch bền vững",
    excerpt: "Tìm hiểu cách du lịch có trách nhiệm có thể bảo vệ môi trường và cộng đồng địa phương.",
    category: "Du lịch",
    date: "3 giờ trước",
    image: "/sustainable-nature-travel.png",
    featured: true,
  },
  {
    id: 2,
    title: "Sức khỏe tinh thần: Hướng dẫn toàn diện cho cuộc sống cân bằng",
    excerpt: "Các chuyên gia chia sẻ những mẹo thực tế để cải thiện sức khỏe tinh thần hàng ngày.",
    category: "Sức khỏe",
    date: "5 giờ trước",
    image: "/mental-health-wellness.png",
  },
  {
    id: 3,
    title: "Nước sạch: Cuộc chiến toàn cầu vì tài nguyên quý giá",
    excerpt: "Khủng hoảng nước ngọt đang ảnh hưởng đến hàng tỷ người trên toàn thế giới.",
    category: "Môi trường",
    date: "6 giờ trước",
    image: "/clean-water-environment.jpg",
  },
  {
    id: 4,
    title: "Cách mạng năng lượng tái tạo đang thay đổi ngành công nghiệp",
    excerpt: "Các quốc gia hàng đầu đầu tư mạnh vào năng lượng sạch và bền vững.",
    category: "Năng lượng",
    date: "8 giờ trước",
    image: "/renewable-energy-solar-wind.jpg",
  },
  {
    id: 5,
    title: "Giáo dục kỹ thuật số: Chuẩn bị cho tương lai",
    excerpt: "Các trường học đang thích ứng với công nghệ để chuẩn bị học sinh cho thế giới số.",
    category: "Giáo dục",
    date: "10 giờ trước",
    image: "/digital-education-technology.jpg",
  },
  {
    id: 6,
    title: "Xu hướng thời trang bền vững chiếm lĩnh ngành công nghiệp",
    excerpt: "Các nhà thiết kế hàng đầu ưu tiên tính bền vững trong bộ sưu tập mới của họ.",
    category: "Thời trang",
    date: "12 giờ trước",
    image: "/sustainable-fashion.png",
  },
]

export default function ArticleGrid() {
  const featuredArticle = articles.find((a) => a.featured)
  const regularArticles = articles.filter((a) => !a.featured)

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8 text-foreground">Tin tức mới</h2>

        {/* Featured Large Article */}
        {featuredArticle && (
          <article className="mb-12 group cursor-pointer overflow-hidden rounded-lg bg-card hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative overflow-hidden h-64 md:h-full min-h-96">
                <img
                  src={featuredArticle.image || "/placeholder.svg"}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                    {featuredArticle.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{featuredArticle.date}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-card-foreground mb-4 group-hover:text-accent transition-colors">
                  {featuredArticle.title}
                </h3>
                <p className="text-card-foreground/80 mb-6 line-clamp-3">{featuredArticle.excerpt}</p>
                <div className="flex items-center text-accent font-semibold">
                  Đọc thêm
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularArticles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer overflow-hidden rounded-lg bg-card hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 md:p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wide">{article.category}</span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors flex-grow">
                  {article.title}
                </h3>
                <p className="text-sm text-card-foreground/70 mb-4 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center text-accent font-semibold text-sm">
                  Đọc thêm
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
