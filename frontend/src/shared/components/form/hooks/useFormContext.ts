import { createContext, useContext } from 'react';

interface FormContextType {
  formData: Record<string, any>
  setFieldValue: (name: string, value: any) => void
  setFieldValueCheckbox: (name: string, value: any, checked: boolean) => void
  errors: Record<string, string>
  fieldVisibility: Record<string, boolean>
}

export const FormContext = createContext<FormContextType | undefined>(undefined);

export const useFormContext = () => {
  const context = useContext(FormContext)
  if (!context) throw new Error('useFormContext deve ser usado dentro de um FormComponent')
  return context
};