"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AppModal } from "@/components/ui/app/AppModal";
import { AppInput } from "@/components/ui/app/AppInput";
import { AppSelect } from "@/components/ui/app/AppSelect";
import { AppButton } from "@/components/ui/app/AppButton";
import { TransactionCategoryType, type CreateCategoryCommand } from "@/types";

interface CategoryFormData {
  description: string;
  finality: TransactionCategoryType;
}

interface CategoryFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateCategoryCommand) => Promise<boolean>;
}

const finalityOptions = [
  { value: TransactionCategoryType.Expense, label: "Despesa" },
  { value: TransactionCategoryType.Income, label: "Receita" },
  { value: TransactionCategoryType.Both, label: "Ambas" },
];

/**
 * Modal form for creating a new category with finality selection.
 */
export function CategoryFormModal({ open, onClose, onSubmit }: CategoryFormModalProps) {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>({
    defaultValues: { description: "", finality: TransactionCategoryType.Both },
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onFormSubmit = async (data: CategoryFormData) => {
    setSubmitting(true);
    const success = await onSubmit({
      description: data.description,
      finality: Number(data.finality) as TransactionCategoryType,
    });
    setSubmitting(false);
    if (success) {
      toast.success("Categoria criada com sucesso.");
      handleClose();
    } else {
      toast.error("Não foi possível criar a categoria.");
    }
  };

  return (
    <AppModal
      open={open}
      onClose={handleClose}
      title="Nova Categoria"
      description="Defina a descrição e a finalidade desta categoria."
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-4">
        <AppInput
          label="Descrição"
          placeholder="Ex.: Alimentação, Salário..."
          maxLength={400}
          error={errors.description?.message}
          {...register("description", {
            required: "Descrição é obrigatória.",
            maxLength: { value: 400, message: "Máximo de 400 caracteres." },
          })}
        />
        <AppSelect
          label="Finalidade"
          options={finalityOptions}
          error={errors.finality?.message}
          {...register("finality", { required: "Finalidade é obrigatória." })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <AppButton variant="outline" type="button" onClick={handleClose}>
            Cancelar
          </AppButton>
          <AppButton type="submit" loading={submitting}>
            Criar categoria
          </AppButton>
        </div>
      </form>
    </AppModal>
  );
}
