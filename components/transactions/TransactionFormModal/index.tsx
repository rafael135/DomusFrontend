"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AppModal } from "@/components/ui/app/AppModal";
import { AppInput } from "@/components/ui/app/AppInput";
import { AppSelect } from "@/components/ui/app/AppSelect";
import { AppButton } from "@/components/ui/app/AppButton";
import {
  TransactionType,
  TransactionCategoryType,
  type CreateTransactionCommand,
  type UserDto,
  type CategoryDto,
} from "@/types";

interface TransactionFormData {
  description: string;
  value: number;
  type: TransactionType;
  categoryId: string;
  userId: string;
}

interface TransactionFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTransactionCommand) => Promise<boolean>;
  users: UserDto[];
  categories: CategoryDto[];
}

const transactionTypeOptions = [
  { value: TransactionType.Expense, label: "Despesa" },
  { value: TransactionType.Income, label: "Receita" },
];

/**
 * Modal form for creating transactions.
 * Business rules:
 * - Minors (age < 18) can only register expenses.
 * - Categories are filtered by finality and selected transaction type.
 */
export function TransactionFormModal({ open, onClose, onSubmit, users, categories }: TransactionFormModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [availableCategories, setAvailableCategories] = useState<CategoryDto[]>(categories);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TransactionFormData>({
    defaultValues: {
      description: "",
      value: 0,
      type: TransactionType.Expense,
      categoryId: "",
      userId: "",
    },
  });

  const selectedUserId = watch("userId");
  const selectedType = watch("type");

  useEffect(() => {
    if (!selectedUserId) return;
    const user = users.find((u) => u.id === selectedUserId);
    if (user && user.age < 18) {
      setValue("type", TransactionType.Expense);
    }
  }, [selectedUserId, users, setValue]);

  useEffect(() => {
    const type = Number(selectedType) as TransactionType;
    const filtered = categories.filter((cat) => {
      if (type === TransactionType.Income) {
        return cat.finality === TransactionCategoryType.Income || cat.finality === TransactionCategoryType.Both;
      }
      if (type === TransactionType.Expense) {
        return cat.finality === TransactionCategoryType.Expense || cat.finality === TransactionCategoryType.Both;
      }
      return true;
    });
    setAvailableCategories(filtered);
    setValue("categoryId", "");
  }, [selectedType, categories, setValue]);

  const selectedUser = users.find((u) => u.id === selectedUserId);
  const isMinor = selectedUser && selectedUser.age < 18;

  const handleClose = () => {
    reset();
    onClose();
  };

  const onFormSubmit = async (data: TransactionFormData) => {
    setSubmitting(true);
    const success = await onSubmit({
      description: data.description,
      value: Number(data.value),
      type: Number(data.type) as TransactionType,
      categoryId: data.categoryId,
      userId: data.userId,
    });
    setSubmitting(false);
    if (success) {
      toast.success("Transação registrada com sucesso.");
      handleClose();
    } else {
      toast.error("Não foi possível registrar a transação. Verifique os dados.");
    }
  };

  const userOptions = users.map((u) => ({
    value: u.id,
    label: `${u.name}${u.age < 18 ? " (menor de idade)" : ""}`,
  }));

  const categoryOptions = availableCategories.map((c) => ({
    value: c.id,
    label: c.description,
  }));

  return (
    <AppModal open={open} onClose={handleClose} title="Nova Transação" description="Registre uma receita ou despesa.">
      <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-4">
        <AppInput
          label="Descrição"
          placeholder="Ex.: Conta de luz de novembro"
          maxLength={400}
          error={errors.description?.message}
          {...register("description", {
            required: "Descrição é obrigatória.",
            maxLength: { value: 400, message: "Máximo de 400 caracteres." },
          })}
        />
        <AppInput
          label="Valor (R$)"
          type="number"
          min={0.01}
          step={0.01}
          placeholder="0,00"
          error={errors.value?.message}
          {...register("value", {
            required: "Valor é obrigatório.",
            min: { value: 0.01, message: "O valor deve ser positivo." },
            valueAsNumber: true,
          })}
        />
        <AppSelect
          label="Pessoa"
          placeholder="Selecione uma pessoa"
          options={userOptions}
          error={errors.userId?.message}
          {...register("userId", { required: "Selecione uma pessoa." })}
        />
        {isMinor && (
          <p className="rounded-md bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-700 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400">
            Menores de idade só podem registrar despesas.
          </p>
        )}
        <AppSelect
          label="Tipo"
          options={isMinor ? [{ value: TransactionType.Expense, label: "Despesa" }] : transactionTypeOptions}
          disabled={!!isMinor}
          error={errors.type?.message}
          {...register("type", { required: "Tipo é obrigatório." })}
        />
        <AppSelect
          label="Categoria"
          placeholder="Selecione uma categoria"
          options={categoryOptions}
          error={errors.categoryId?.message}
          {...register("categoryId", { required: "Selecione uma categoria." })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <AppButton variant="outline" type="button" onClick={handleClose}>
            Cancelar
          </AppButton>
          <AppButton type="submit" loading={submitting}>
            Registrar
          </AppButton>
        </div>
      </form>
    </AppModal>
  );
}
