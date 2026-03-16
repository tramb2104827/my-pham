"use client";

import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { api } from "../../lib/api";
import { PaymentMethodToggle } from "./PaymentToggle";

type PaymentForm = {
  amount: number;
  method: "momo" | "zalopay" | "cod" | "card";
};

export function PaymentSandbox() {
  const { register, handleSubmit, watch, setValue } = useForm<PaymentForm>({
    defaultValues: {
      amount: 500000,
      method: "momo",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: PaymentForm) =>
      api.sandboxPayment({
        amount: data.amount,
        currency: "VND",
        method: data.method,
      }),
  });

  return (
    <section className="rounded-3xl border border-blush-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-blush-400">
            Thanh toán thử nghiệm
          </p>
          <h2 className="font-display text-2xl text-cocoa">Kết nối MoMo/ZaloPay</h2>
        </div>
      </div>
      <form
        className="mt-4 space-y-4"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
      >
        <div>
          <label className="text-sm text-cocoa/70">Giá trị hóa đơn (VND)</label>
          <input
            type="number"
            {...register("amount", { min: 1000 })}
            className="mt-1 w-full rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3"
          />
        </div>
        <PaymentMethodToggle
          value={watch("method")}
          onChange={(method) => setValue("method", method as PaymentForm["method"])}
        />
        <button
          type="submit"
          className="w-full rounded-full bg-blush-500 py-3 text-white"
          disabled={mutation.isPending}
        >
          Tạo yêu cầu thanh toán
        </button>
      </form>
      {mutation.data && (
        <div className="mt-4 rounded-2xl bg-blush-50 p-4 text-sm text-cocoa">
          <p>Mã yêu cầu: {mutation.data.requestId}</p>
          <p>Trạng thái: {mutation.data.status}</p>
          {mutation.data.redirectUrl && (
            <a
              href={mutation.data.redirectUrl}
              className="text-blush-500"
              target="_blank"
              rel="noreferrer"
            >
              Mở trang sandbox
            </a>
          )}
        </div>
      )}
    </section>
  );
}

