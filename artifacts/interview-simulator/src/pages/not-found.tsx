import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="grain grid min-h-[100dvh] place-items-center bg-[#f5efe5] px-6 text-[#16263f]">
      <div className="max-w-md text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#e6f2ef] text-[#187568]"><Compass size={30} /></div>
        <div className="mono-font mt-7 text-xs font-bold uppercase tracking-[.18em] text-[#187568]">Wrong turn</div>
        <h1 className="display-font mt-3 text-5xl font-bold tracking-[-.05em]">This room does not exist.</h1>
        <p className="mt-4 text-sm leading-6 text-[#687477]">The page you are looking for may have moved. Your practice space is still right where you left it.</p>
        <Link href="/dashboard" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#16263f] px-4 py-3 text-sm font-bold text-[#fff8ed]" data-testid="link-not-found-home"><ArrowLeft size={16} />Back to overview</Link>
      </div>
    </div>
  );
}
