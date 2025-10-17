import { Zap, Globe, Users } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: "Cập Nhật Nhanh",
      description: "Nhận thông tin tin tức mới nhất trong vòng vài phút",
    },
    {
      icon: Globe,
      title: "Phạm Vi Toàn Cầu",
      description: "Tin tức từ hơn 150 quốc gia trên toàn thế giới",
    },
    {
      icon: Users,
      title: "Cộng Đồng",
      description: "Tham gia thảo luận với hàng triệu độc giả khác",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Dịch Vụ Của Chúng Tôi</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div key={index} className="flex flex-col items-start gap-4">
                <div className="p-3 bg-primary rounded-lg">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
