interface LoadingSpinnerProps { size?: 'sm' | 'md' | 'lg'; }

export default function LoadingSpinner({ size = 'md' }: LoadingSpinnerProps) {
  const sizeClass = { sm: 'w-4 h-4 border-2', md: 'w-7 h-7 border-2', lg: 'w-10 h-10 border-[3px]' }[size];
  return <div className={`${sizeClass} rounded-full border-slate-200 border-t-slate-700 animate-spin`} role="status" aria-label="Loading" />;
}
