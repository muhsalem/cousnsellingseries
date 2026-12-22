import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { BookCover } from "@/components/BookCover";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Book } from "@/data/books";
import { orderableFormats } from "@/data/store";

export function BookDialog({ book, onClose, onOrder }: { book: Book | null; onClose: () => void; onOrder?: (b: Book) => void }) {
  return (
    <Dialog open={!!book} onOpenChange={(o) => !o && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto bg-background sm:max-w-2xl">
        {book && (
          <>
            <DialogHeader className="text-right sm:text-right">
              <p className="eyebrow">الكتاب {book.number.toLocaleString("ar-EG")}</p>
              <DialogTitle className="font-display text-2xl text-primary">{book.title}</DialogTitle>
              <DialogDescription className="text-sage">{book.tagline}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 sm:grid-cols-[150px_1fr]">
              <div className="mx-auto w-32 sm:w-full"><BookCover book={book} /></div>
              <div>
                <p>{book.description}</p>
                {book.id === "lifespan" && (
                  <p className="mt-4 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">
                    «{book.title}» كتاب في المكتبة وبرنامج إرشادي في المنصة التعليمية يحمل العنوان نفسه. كلاهما قيد الإعداد.
                  </p>
                )}
                <h4 className="mt-5 font-bold text-primary">المحاور</h4>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {book.topics.map((t) => (
                    <li key={t} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{t}</li>
                  ))}
                </ul>
                <h4 className="mt-5 font-bold text-primary">الفائدة العملية</h4>
                <p className="mt-1 text-sm text-muted-foreground">{book.benefit}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {onOrder && orderableFormats(book.id).length > 0 && <Button onClick={() => onOrder(book)}>اطلب الكتاب</Button>}
                  <Button asChild onClick={onClose}>
                    <Link to="/academy" hash={`program-${book.id}`}>{book.id === "lifespan" ? "انتقل إلى البرنامج في المنصة التعليمية" : "احجز برنامج الكتاب"}</Link>
                  </Button>
                  <Button asChild variant="outline" onClick={onClose}>
                    <Link to="/library" hash="interest">سجّل اهتمامك بالكتاب</Link>
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
