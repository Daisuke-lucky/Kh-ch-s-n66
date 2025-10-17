import { ArrowRight } from "lucide-react"

interface Article {
  id: number
  title: string
  category: string
  date: string
  image: string
}

const featuredArticles: Article[] = [
  {
    id: 1,
    title: "Công nghệ AI mới nhất thay đổi cách chúng ta làm việc",
    category: "Công nghệ",
    date: "Hôm nay",
    image: "/artificial-intelligence-technology.png",
  },
  {
    id: 2,
    title: "Thị trường chứng khoán đạt mức cao kỷ lục",
    category: "Kinh tế",
    date: "Hôm qua",
    image: "/stock-market-trading.jpg",
  },
  {
    id: 3,
    title: "Đội tuyển quốc gia giành chiến thắng lịch sử",
    category: "Thể thao",
    date: "2 ngày trước",
    image: "/sports-victory-celebration.jpg",
  },
]

export default function FeaturedArticles() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8 text-foreground">Bài viết nổi bật</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer overflow-hidden rounded-lg bg-card hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden h-48 md:h-56">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wide">{article.category}</span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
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
