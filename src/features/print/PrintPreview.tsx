import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CalendarCategory, CalendarConfig, CalendarItem } from '../../types/domain';
import { buildPrintDataset } from '../../utils/print';

export function PrintPreview({ calendar, items, categories }: { calendar: CalendarConfig; items: CalendarItem[]; categories: CalendarCategory[] }) {
  const data = buildPrintDataset(calendar, items);

  const exportPdf = async () => {
    const root = document.getElementById('print-root');
    if (!root) return;
    const canvas = await html2canvas(root, { scale: 2, backgroundColor: '#ffffff' });
    const img = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const width = 190;
    const height = (canvas.height * width) / canvas.width;
    let y = 10;
    if (height <= 277) {
      pdf.addImage(img, 'PNG', 10, y, width, height);
    } else {
      let remaining = height;
      let position = 0;
      while (remaining > 0) {
        pdf.addImage(img, 'PNG', 10, y - position, width, height);
        remaining -= 277;
        position += 277;
        if (remaining > 0) pdf.addPage();
      }
    }
    pdf.save(`${calendar.name}.pdf`);
  };

  return (
    <section className="border-t bg-slate-100 p-4">
      <div className="mb-2 flex justify-end"><button onClick={() => void exportPdf()} className="rounded bg-brand-600 px-3 py-1.5 text-white">Exportar PDF</button></div>
      <div id="print-root" className="space-y-3 bg-white p-6">
        {data.map((block) => (
          <article key={block.month} className="break-inside-avoid rounded border p-3">
            <h4 className="mb-2 font-semibold">{block.month}</h4>
            {block.items.map((i) => {
              const c = categories.find((x) => x.id === i.categoryId);
              return <p key={i.id} className="mb-1 whitespace-pre-wrap text-sm" style={{ color: c?.color ?? '#0f172a' }}><strong>{i.title}</strong>: {i.description}</p>;
            })}
          </article>
        ))}
      </div>
    </section>
  );
}
