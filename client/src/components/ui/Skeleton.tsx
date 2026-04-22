import { cn } from '../../lib/utils';

interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => (
  <div className={cn('skeleton', className)} />
);

export const ProjectCardSkeleton = () => (
  <div className="glass-card p-5 space-y-4">
    <div className="flex items-start justify-between">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <div className="flex items-center gap-3 pt-2">
      <Skeleton className="h-5 w-20" />
      <Skeleton className="h-5 w-24" />
    </div>
  </div>
);

export const TodoItemSkeleton = () => (
  <div className="glass-card p-4 flex items-center gap-4">
    <Skeleton className="h-5 w-5 rounded-md flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
    <Skeleton className="h-8 w-8 rounded-lg" />
  </div>
);
