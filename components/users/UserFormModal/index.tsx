"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AppModal } from "@/components/ui/app/AppModal";
import { AppInput } from "@/components/ui/app/AppInput";
import { AppButton } from "@/components/ui/app/AppButton";
import type { CreateUserCommand, UserDto } from "@/types";

interface UserFormData {
  name: string;
  age: number;
}

interface UserFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateUserCommand) => Promise<boolean>;
  editingUser?: UserDto | null;
}

/**
 * Modal form for creating and editing users.
 */
export function UserFormModal({ open, onClose, onSubmit, editingUser }: UserFormModalProps) {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormData>({
    values: editingUser
      ? { name: editingUser.name, age: editingUser.age }
      : { name: "", age: 0 },
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onFormSubmit = async (data: UserFormData) => {
    setSubmitting(true);
    const success = await onSubmit({ name: data.name, age: Number(data.age) });
    setSubmitting(false);
    if (success) {
      toast.success(editingUser ? "Pessoa atualizada com sucesso." : "Pessoa criada com sucesso.");
      handleClose();
    } else {
      toast.error("Não foi possível salvar. Verifique os dados e tente novamente.");
    }
  };

  return (
    <AppModal
      open={open}
      onClose={handleClose}
      title={editingUser ? "Editar Pessoa" : "Nova Pessoa"}
      description="Preencha as informações abaixo para cadastrar uma pessoa."
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-4">
        <AppInput
          label="Nome"
          placeholder="Nome completo"
          maxLength={200}
          error={errors.name?.message}
          {...register("name", {
            required: "Nome é obrigatório.",
            maxLength: { value: 200, message: "Máximo de 200 caracteres." },
          })}
        />
        <AppInput
          label="Idade"
          type="number"
          min={0}
          placeholder="Ex.: 32"
          error={errors.age?.message}
          {...register("age", {
            required: "Idade é obrigatória.",
            min: { value: 0, message: "Idade deve ser positiva." },
            valueAsNumber: true,
          })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <AppButton variant="outline" type="button" onClick={handleClose}>
            Cancelar
          </AppButton>
          <AppButton type="submit" loading={submitting}>
            {editingUser ? "Salvar alterações" : "Criar pessoa"}
          </AppButton>
        </div>
      </form>
    </AppModal>
  );
}
