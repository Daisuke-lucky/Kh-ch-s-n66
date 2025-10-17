import { Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Contact() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Liên Hệ Với Chúng Tôi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="p-3 bg-primary rounded-lg h-fit">
                <Mail className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Email</h3>
                <a href="mailto:info@tintuc.com" className="text-muted-foreground hover:text-primary transition-colors">
                  info@tintuc.com
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="p-3 bg-primary rounded-lg h-fit">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Điện Thoại</h3>
                <a href="tel:+84123456789" className="text-muted-foreground hover:text-primary transition-colors">
                  +84 (123) 456-789
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="p-3 bg-primary rounded-lg h-fit">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Địa Chỉ</h3>
                <p className="text-muted-foreground">Hà Nội, Việt Nam</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Tên của bạn"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              placeholder="Email của bạn"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <textarea
              placeholder="Tin nhắn của bạn"
              rows={4}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="w-full">Gửi Tin Nhắn</Button>
          </form>
        </div>
      </div>
    </section>
  )
}
