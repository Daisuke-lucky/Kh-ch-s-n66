export default function Rooms() {
  const rooms = [
    { id: 1, title: "Phòng Tin Tức", description: "Cập nhật tin tức mới nhất hàng ngày" },
    { id: 2, title: "Phân Tích", description: "Phân tích sâu sắc về các sự kiện quan trọng" },
    { id: 3, title: "Quan Điểm", description: "Các bài viết quan điểm từ các chuyên gia" },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Các Chuyên Mục</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-background p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2 text-foreground">{room.title}</h3>
              <p className="text-muted-foreground">{room.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
