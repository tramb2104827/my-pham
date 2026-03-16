type RatingBreakdownProps = {
  average: number;
  total: number;
  distribution: Record<number, number>;
};

export function RatingBreakdown({
  average,
  total,
  distribution,
}: RatingBreakdownProps) {
  return (
    <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
      <div className="text-center">
        <p className="text-sm text-cocoa/60">Đánh giá trung bình</p>
        <p className="font-display text-5xl text-cocoa">{average?.toFixed(1)}</p>
        <p className="text-sm text-cocoa/60">{total} lượt đánh giá</p>
      </div>
      <div className="mt-6 space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = distribution[star] ?? 0;
          const percent = total ? (count / total) * 100 : 0;
          return (
            <div key={star} className="flex items-center gap-3 text-sm text-cocoa">
              <span className="w-6">{star}★</span>
              <div className="h-2 flex-1 rounded-full bg-blush-100">
                <div
                  className="h-2 rounded-full bg-blush-400"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="w-10 text-right text-xs">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

