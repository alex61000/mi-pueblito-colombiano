import { MenuItem } from '@/src/types';
import MenuCard from './MenuCard';

interface Props {
  title: string;
  items: MenuItem[];
}

export default function MenuSection({ title, items }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-warm-brown">{title}</h2>
        <div className="flex-1 h-px bg-col-yellow/40" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
