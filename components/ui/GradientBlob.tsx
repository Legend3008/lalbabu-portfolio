'use client';

import { cn } from '@/lib/utils';

interface GradientBlobProps {
  className?: string;
}

export default function GradientBlob({ className }: GradientBlobProps) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      {/* Blob 1 */}
      <div
        className="absolute w-[500px] h-[500px] bg-blue-500/20 top-0 left-1/4 rounded-full blur-[128px]"
        style={{
          animation: 'blobFloat 15s ease-in-out infinite',
        }}
      />

      {/* Blob 2 */}
      <div
        className="absolute w-[400px] h-[400px] bg-purple-500/20 top-1/3 right-1/4 rounded-full blur-[128px]"
        style={{
          animation: 'blobFloat 20s ease-in-out infinite',
          animationDelay: '-5s',
        }}
      />

      {/* Blob 3 */}
      <div
        className="absolute w-[350px] h-[350px] bg-cyan-500/15 bottom-0 left-1/3 rounded-full blur-[128px]"
        style={{
          animation: 'blobFloat 25s ease-in-out infinite',
          animationDelay: '-10s',
        }}
      />

      <style jsx>{`
        @keyframes blobFloat {
          0% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
